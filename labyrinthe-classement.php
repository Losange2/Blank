<?php
declare(strict_types=1);

session_set_cookie_params([
    'httponly' => true,
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'samesite' => 'Strict',
]);
session_start();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

if (!in_array($_SERVER['REQUEST_METHOD'] ?? '', ['GET', 'POST'], true)) {
    header('Allow: GET, POST');
    reply(405, ['error' => 'Méthode non autorisée.']);
}

$mode = $_GET['mode'] ?? 'classic';
$criterion = $_GET['crit'] ?? 's';
$modes = ['classic', 'chaos', 'sprint'];
$criteria = ['s', 'd', 'k', 'c', 'w', 'sh'];
if ($_SERVER['REQUEST_METHOD'] === 'GET'
    && (!in_array($mode, $modes, true)
        || !in_array($criterion, $criteria, true))) {
    reply(400, ['error' => 'Classement demandé invalide.']);
}

$storageDirectory = __DIR__ . DIRECTORY_SEPARATOR . 'storage';
if (!is_dir($storageDirectory) && !mkdir($storageDirectory, 0700, true) && !is_dir($storageDirectory)) {
    reply(500, ['error' => 'Stockage du classement indisponible.']);
}

$storagePath = $storageDirectory . DIRECTORY_SEPARATOR . 'labyrinthe-scores.php';
$storagePrefix = "<?php http_response_code(404); exit; __halt_compiler();\n";
$storage = fopen($storagePath, 'c+b');
if ($storage === false || !flock($storage, LOCK_EX)) {
    if (is_resource($storage)) fclose($storage);
    reply(500, ['error' => 'Classement indisponible.']);
}

rewind($storage);
$storedFile = stream_get_contents($storage);
$marker = "__halt_compiler();\n";
$markerPosition = is_string($storedFile) ? strpos($storedFile, $marker) : false;
if ($markerPosition === false) {
    $scores = [];
} else {
    $json = substr($storedFile, $markerPosition + strlen($marker));
    $decoded = json_decode($json, true);
    $scores = is_array($decoded) ? array_values($decoded) : [];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $contentLength = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
    $body = file_get_contents('php://input', false, null, 0, 4097);
    if ($contentLength > 4096 || !is_string($body) || strlen($body) > 4096) {
        flock($storage, LOCK_UN);
        fclose($storage);
        reply(413, ['error' => 'Requête trop volumineuse.']);
    }

    $payload = json_decode($body, true);
    $csrf = $payload['csrf'] ?? null;
    if (!is_array($payload) || !is_string($csrf)
        || !hash_equals((string)($_SESSION['lab_leaderboard_csrf'] ?? ''), $csrf)) {
        flock($storage, LOCK_UN);
        fclose($storage);
        reply(403, ['error' => 'Jeton de session invalide.']);
    }

    $now = time();
    $previousSubmissions = $_SESSION['lab_score_submissions'] ?? [];
    if (!is_array($previousSubmissions)) $previousSubmissions = [];
    $recentSubmissions = array_values(array_filter(
        $previousSubmissions,
        static fn ($timestamp): bool => is_int($timestamp) && $timestamp > $now - 60
    ));
    if (count($recentSubmissions) >= 20) {
        $_SESSION['lab_score_submissions'] = $recentSubmissions;
        flock($storage, LOCK_UN);
        fclose($storage);
        reply(429, ['error' => 'Trop de scores envoyés. Réessaie dans une minute.']);
    }

    $pseudo = $payload['n'] ?? null;
    $scoreMode = $payload['m'] ?? null;
    if (!is_string($pseudo) || !is_string($scoreMode) || !in_array($scoreMode, $modes, true)) {
        flock($storage, LOCK_UN);
        fclose($storage);
        reply(400, ['error' => 'Pseudo ou mode invalide.']);
    }
    $pseudo = trim(preg_replace('/[\p{C}]/u', '', $pseudo) ?? '');
    preg_match_all('/./us', $pseudo, $characters);
    if ($pseudo === '' || count($characters[0]) > 14) {
        flock($storage, LOCK_UN);
        fclose($storage);
        reply(400, ['error' => 'Le pseudo doit contenir de 1 à 14 caractères.']);
    }

    $record = ['n' => $pseudo, 'm' => $scoreMode];
    foreach (['s', 'd', 'k', 'c', 'w', 'sh'] as $field) {
        $value = $payload[$field] ?? null;
        $minimum = $field === 's' ? -1000000 : 0;
        if (!is_int($value) || $value < $minimum || $value > 1000000) {
            flock($storage, LOCK_UN);
            fclose($storage);
            reply(400, ['error' => 'Statistiques de partie invalides.']);
        }
        $record[$field] = $value;
    }
    $time = $payload['t'] ?? null;
    $won = $payload['win'] ?? null;
    if ((!is_int($time) && !is_float($time)) || $time < 0 || $time > 3600 || !is_bool($won)) {
        flock($storage, LOCK_UN);
        fclose($storage);
        reply(400, ['error' => 'Temps ou résultat de partie invalide.']);
    }
    $record['t'] = round((float)$time, 1);
    $record['win'] = $won;
    $record['date'] = gmdate('c');
    $scores[] = $record;
    if (count($scores) > 5000) $scores = array_slice($scores, -5000);

    $recentSubmissions[] = $now;
    $_SESSION['lab_score_submissions'] = $recentSubmissions;
    $encoded = json_encode($scores, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    rewind($storage);
    $contents = $storagePrefix . (is_string($encoded) ? $encoded : '');
    if (!is_string($encoded) || !ftruncate($storage, 0)
        || fwrite($storage, $contents) !== strlen($contents)
        || !fflush($storage)) {
        flock($storage, LOCK_UN);
        fclose($storage);
        reply(500, ['error' => 'Enregistrement du score impossible.']);
    }

    flock($storage, LOCK_UN);
    fclose($storage);
    reply(201, ['stored' => true]);
}

$_SESSION['lab_leaderboard_csrf'] ??= bin2hex(random_bytes(32));
$scores = array_values(array_filter(
    $scores,
    static fn ($row): bool => is_array($row) && ($row['m'] ?? null) === $mode
));
if ($mode === 'sprint') {
    $scores = array_values(array_filter($scores, static fn ($row): bool => ($row['win'] ?? false) === true));
    usort($scores, static fn (array $a, array $b): int => ($a['t'] ?? 0) <=> ($b['t'] ?? 0));
} else {
    usort($scores, static fn (array $a, array $b): int => ($b[$criterion] ?? 0) <=> ($a[$criterion] ?? 0));
}
$scores = array_slice($scores, 0, 10);
flock($storage, LOCK_UN);
fclose($storage);
reply(200, ['scores' => $scores, 'csrf' => $_SESSION['lab_leaderboard_csrf']]);
