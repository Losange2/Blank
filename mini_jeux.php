<?php
session_start();
$_SESSION['solde'] ??= 1000;
$_SESSION['mini_jeux_joues'] ??= [];

if ($_SESSION['solde'] <= 0 && empty($_SESSION['session_mini_jeux'])) {
    $_SESSION['mini_jeux_joues'] = [];
    $_SESSION['session_mini_jeux'] = true;
}

$resultat = null;

if (isset($_POST['coin']) && !in_array('coin', $_SESSION['mini_jeux_joues'], true)) {
    $_SESSION['mini_jeux_joues'][] = 'coin';
    $face = $_POST['coin'] === 'pile' ? 'pile' : 'face';
    $tirage = random_int(0, 1) ? 'pile' : 'face';
    if ($face === $tirage) {
        $_SESSION['solde'] += 100;
        $resultat = ['gain', "Pile ou face : $tirage", 'Bravo ! Vous gagnez 100 €'];
    } else {
        $resultat = ['perte', "Pile ou face : $tirage", 'Vous perdez cette manche'];
    }
}

if (isset($_POST['dice']) && !in_array('dice', $_SESSION['mini_jeux_joues'], true)) {
    $_SESSION['mini_jeux_joues'][] = 'dice';
    $tirage = random_int(1, 6);
    $gain = $tirage >= 5 ? 150 : 50;
    $_SESSION['solde'] += $gain;
    $resultat = ['gain', "Dé : $tirage", "Vous gagnez $gain €"];
}

if (isset($_POST['chest']) && !in_array('chest', $_SESSION['mini_jeux_joues'], true)) {
    $_SESSION['mini_jeux_joues'][] = 'chest';
    $recompenses = [50, 100, 200, 300];
    $gain = $recompenses[random_int(0, count($recompenses) - 1)];
    $_SESSION['solde'] += $gain;
    $resultat = ['gain', 'Coffre ouvert', "Vous trouvez $gain €"];
}

if (isset($_POST['retour']) && $_SESSION['solde'] > 0) {
    $_SESSION['inGame'] = true;
    $_SESSION['miseChoisie'] = false;
    $_SESSION['session_mini_jeux'] = false;
    header('Location: whitejan.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="whitejan.css">
    <title>Mini-jeux - WhiteJan</title>
</head>
<body>
<header><h1>White<span class="title-span">Jan</span></h1></header>
<main>
    <section class="table-jeu mini-jeux">
        <div class="barre-solde"><strong>Solde : <?= $_SESSION['solde'] ?> €</strong></div>
        <h2 class="titre-mini-jeux">Atelier des mini-jeux</h2>

        <?php if ($resultat): ?>
            <div class="resultat-mini <?= $resultat[0] ?>">
                <strong><?= htmlspecialchars($resultat[1]) ?></strong>
                <span><?= htmlspecialchars($resultat[2]) ?></span>
            </div>
        <?php endif; ?>

        <div class="grille-mini-jeux">
            <article class="mini-jeu">
                <div class="icone-mini">◉</div>
                <h3>Pile ou face</h3>
                <p>Choisissez la bonne face pour gagner 100 €.</p>
                <form method="post" class="actions">
                    <button type="submit" name="coin" value="pile" <?= in_array('coin', $_SESSION['mini_jeux_joues'], true) ? 'disabled' : '' ?>>Pile</button>
                    <button type="submit" name="coin" value="face" <?= in_array('coin', $_SESSION['mini_jeux_joues'], true) ? 'disabled' : '' ?>>Face</button>
                </form>
            </article>

            <article class="mini-jeu">
                <div class="icone-mini">⚂</div>
                <h3>Dé chanceux</h3>
                <p>5 ou 6 rapporte 150 €. <br>Autrement : 50 €.</p>
                <form method="post" class="actions">
                    <button type="submit" name="dice" value="1" <?= in_array('dice', $_SESSION['mini_jeux_joues'], true) ? 'disabled' : '' ?>>Lancer le dé</button>
                </form>
            </article>

            <article class="mini-jeu">
                <div class="icone-mini">◆</div>
                <h3>Coffre mystère</h3>
                <p>Récompense aléatoire entre 50 € et 300 €.</p>
                <form method="post" class="actions">
                    <button type="submit" name="chest" value="1" <?= in_array('chest', $_SESSION['mini_jeux_joues'], true) ? 'disabled' : '' ?>>Ouvrir</button>
                </form>
            </article>
        </div>

        <form method="post" class="actions retour-jeu">
            <button type="submit" name="retour" <?= $_SESSION['solde'] <= 0 ? 'disabled' : '' ?>>Revenir au jeu</button>
        </form>
    </section>
</main>
<footer></footer>
</body>
</html>
