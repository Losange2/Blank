<?php
session_start();

$couleurs=["coeur","carreau","trefle","pique"];$valeurs=range(1,13);
$_SESSION['solde'] ??= 1000;
$_SESSION['inGame'] ??= false;
$_SESSION['csrf_token'] ??= bin2hex(random_bytes(32));
$soldeSynchronise = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $jetonRecu = $_POST['csrf_token'] ?? '';
    if (!is_string($jetonRecu) || !hash_equals($_SESSION['csrf_token'], $jetonRecu)) {
        http_response_code(400);
        exit('Requête invalide. Rechargez la page et réessayez.');
    }
    $soldeRecu = $_POST['wallet_sync'] ?? null;
    if (is_string($soldeRecu) && ctype_digit($soldeRecu) && strlen($soldeRecu) <= 9) {
        $_SESSION['solde'] = min(10000000, (int)$soldeRecu);
        $soldeSynchronise = true;
    }
}

function creerDeck(){
 global $couleurs,$valeurs;$deck=[];
 foreach($couleurs as $couleur) foreach($valeurs as $valeur)
  $deck[]=["nom"=>"$couleur-$valeur","couleur"=>$couleur,"valeur"=>$valeur];
 return $deck;
}

function nouvelleManche(){
 $deck=creerDeck();shuffle($deck);
 $_SESSION['visible']=$deck[0];$_SESSION['cachee']=$deck[1];
 $_SESSION['options']=creerOptions($_SESSION['visible'],$deck);
 $_SESSION['miseChoisie']=true;$_SESSION['roundTermine']=false;
}

if(isset($_POST['start'])){
 $_SESSION['inGame']=true;$_SESSION['miseChoisie']=false;
 unset($_SESSION['visible'],$_SESSION['cachee'],$_SESSION['indice'],$_SESSION['miseActuelle'],$_SESSION['roundTermine']);
}

if(isset($_POST['fin'])||isset($_POST['rejouer'])){
 if(isset($_POST['fin'])){
  $_SESSION['inGame']=false;
  unset($_SESSION['visible'],$_SESSION['cachee'],$_SESSION['indice'],$_SESSION['miseActuelle'],$_SESSION['miseChoisie'],$_SESSION['roundTermine']);
 }else{
  $_SESSION['miseChoisie']=false;
  unset($_SESSION['visible'],$_SESSION['cachee'],$_SESSION['indice'],$_SESSION['miseActuelle'],$_SESSION['roundTermine']);
 }
 unset($_SESSION['animationSolde'],$_SESSION['variationSolde']);
}

if((isset($_POST['selection_mise'])||isset($_POST['mise_custom']))&&$_SESSION['inGame']&&empty($_SESSION['miseChoisie'])){
 $misePersonnalisee = $_POST['mise_custom'] ?? null;
 $miseSelectionnee = $_POST['selection_mise'] ?? null;
 $mise = is_string($misePersonnalisee) && trim($misePersonnalisee) !== ''
  ? filter_var($misePersonnalisee, FILTER_VALIDATE_INT)
  : (is_string($miseSelectionnee) && ctype_digit($miseSelectionnee) ? (int)$miseSelectionnee : false);
 $mises=[];foreach([1,2.5,5,10]as$p){$v=max(1,(int)round($_SESSION['solde']*$p/100));if(!in_array($v,$mises,true))$mises[]=$v;}if($_SESSION['solde']>0)$mises[]=$_SESSION['solde'];
 if($mise!==false&&$mise>0&&$mise<=$_SESSION['solde']&&(in_array($mise,$mises,true)||isset($_POST['mise_custom']))){
  $_SESSION['solde']-=$mise;$_SESSION['miseActuelle']=$mise;$_SESSION['animationSolde']='debit';$_SESSION['variationSolde']='-'.$mise;$_SESSION['son']='mise';nouvelleManche();
 }
}

function creerOptions($visible,$deck){
 $restantes=array_values(array_filter($deck,fn($c)=>$c["nom"]!==$visible["nom"]));
 $total=count($restantes);$nombre=["superieure"=>0,"inferieure"=>0,"egalite_valeur"=>0,"egalite_signe"=>0,"egalite_couleur"=>0];
 foreach($restantes as$c){
  if($c["valeur"]>$visible["valeur"])$nombre["superieure"]++;
  if($c["valeur"]<$visible["valeur"])$nombre["inferieure"]++;
  if($c["valeur"]==$visible["valeur"])$nombre["egalite_valeur"]++;
  if($c["couleur"]==$visible["couleur"])$nombre["egalite_signe"]++;
  if($c["valeur"]==$visible["valeur"]&&couleurCarte($c["couleur"])==couleurCarte($visible["couleur"]))$nombre["egalite_couleur"]++;
 }
 $texte=["superieure"=>"Carte supérieure","inferieure"=>"Carte inférieure","egalite_valeur"=>"Même valeur","egalite_signe"=>"Même symbole","egalite_couleur"=>"Même valeur et couleur"];
 $options=[];
 foreach($texte as$key=>$libelle){
  $compte=$nombre[$key]??0;$prob=$total?round($compte/$total*100):0;
  $gain=$compte?round(.96*$total/$compte*100)/100:0;
  $options[$key]=["texte"=>$libelle,"chance"=>$prob,"gain"=>$gain];
 }
 return $options;
}

if(isset($_POST['choix'])&&$_SESSION['inGame']&&!empty($_SESSION['miseChoisie'])&&!$_SESSION['roundTermine']){
 $choix = $_POST['choix'];
 if (!is_string($choix) || !isset($_SESSION['options'][$choix])) {
  http_response_code(400);
  exit('Choix de carte invalide.');
 }
 $v=$_SESSION['visible'];$c=$_SESSION['cachee'];
 $gagne=["superieure"=>$c["valeur"]>$v["valeur"],"inferieure"=>$c["valeur"]<$v["valeur"],"egalite_valeur"=>$c["valeur"]==$v["valeur"],"egalite_signe"=>$c["couleur"]==$v["couleur"],"egalite_couleur"=>$c["valeur"]==$v["valeur"]&&couleurCarte($c["couleur"])==couleurCarte($v["couleur"])][$choix]??false;
 $_SESSION['choixJoue']=$choix;
 if($gagne){$gain=(int)round($_SESSION['miseActuelle']*$_SESSION['options'][$choix]['gain']);$_SESSION['solde']+=$gain;$_SESSION['animationSolde']='gain';$_SESSION['variationSolde']='+'.$gain;$_SESSION['son']='gain';$_SESSION['resultat']='Gagné !';}
 else{$_SESSION['animationSolde']='perte';$_SESSION['variationSolde']='-'.$_SESSION['miseActuelle'];$_SESSION['son']='perte';$_SESSION['resultat']='Perdu !';}
 $_SESSION['roundTermine']=true;
}

$sonARejouer=$_SESSION['son']??null;unset($_SESSION['son']);
$walletAction = $soldeSynchronise && (isset($_POST['start']) || isset($_POST['fin']) || isset($_POST['rejouer']) || isset($_POST['selection_mise']) || isset($_POST['mise_custom']) || isset($_POST['choix']));
function afficherCarte($carte){echo'<img src="images/cartes/'.htmlspecialchars($carte['nom']).'.jpg" alt="Carte '.htmlspecialchars($carte['nom']).'">';}
function couleurCarte($couleur){
 return in_array($couleur,["coeur","carreau"])?"rouge":"noire";
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="whitejan.css">
    <link rel="stylesheet" href="museum-wallet.css">
    <title>WhiteJan</title>
</head>
<body data-son="<?php echo htmlspecialchars($sonARejouer ?? '', ENT_QUOTES, 'UTF-8'); ?>" data-wallet-balance="<?= (int)$_SESSION['solde'] ?>" data-wallet-action="<?= $walletAction ? '1' : '0' ?>" data-wallet-csrf="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
<header>
    <h1>White<span class="title-span">Jan</span></h1>
    <a href="visite.html" class="bouton-labyrinthe">Retour au musée</a>
</header>

<main>
    <?php if (!$_SESSION['inGame']) : ?>
        <section class="menu-jeu">
            <p class="sous-titre">Prédisez la relation entre les deux cartes</p>
            <form method="post">
                <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
                <button class="bouton-principal" type="submit" name="start">Commencer la partie</button>
            </form>
            <p class="choix-info">Jeu de démonstration : le solde est fictif et n’a aucune valeur monétaire.</p>
        </section>
    <?php else : ?>
        <section class="table-jeu">
            <div class="barre-solde<?php echo isset($_SESSION['animationSolde']) ? ' solde-' . htmlspecialchars($_SESSION['animationSolde']) : ''; ?>">
                <strong>Solde : <?php echo $_SESSION['solde']; ?> €</strong>
                <?php if (!empty($_SESSION['variationSolde'])) : ?>
                    <span class="variation-solde"><?php echo htmlspecialchars($_SESSION['variationSolde']); ?> €</span>
                <?php endif; ?>
            </div>

            <?php if (empty($_SESSION['miseChoisie'])) : ?>
                <section class="selection-mise">
                    <h2>Choisissez votre mise</h2>
                    <p>La mise sera retirée du solde avant la révélation des cartes.</p>
                    <form method="post" class="form-jeu">
                        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
                        <fieldset>
                            <div class="mises">
                                <?php
                                    $pourcentagesMises = [1, 2.5, 5, 10];
                                    $misesProportionnelles = [];

                                    foreach ($pourcentagesMises as $pourcentage) {
                                        $miseProportionnelle = max(1, (int) round($_SESSION['solde'] * $pourcentage / 100));
                                        if (!in_array($miseProportionnelle, $misesProportionnelles, true)) {
                                            $misesProportionnelles[] = $miseProportionnelle;
                                        }
                                    }
                                ?>
                                <?php foreach ($misesProportionnelles as $index => $mise) : ?>
                                    <label>
                                        <input type="radio" name="selection_mise" value="<?php echo $mise; ?>" <?php echo $index === 0 ? 'checked' : ''; ?>>
                                        <?php echo $mise; ?> €
                                    </label>
                                <?php endforeach; ?>
                                <label class="mise-all-in">
                                    <input type="radio" name="selection_mise" value="<?php echo $_SESSION['solde']; ?>">
                                    All In · <?php echo $_SESSION['solde']; ?> €
                                </label>
                            </div>
                            <div class="mise-custom">
                                <label for="mise-custom">Autre mise</label>
                                <input id="mise-custom" type="number" name="mise_custom" min="1" max="<?php echo $_SESSION['solde']; ?>" step="1" placeholder="Montant">
                                <span>€</span>
                            </div>
                        </fieldset>
                        <div class="actions">
                            <button type="submit">Valider la mise</button>
                        </div>
                    </form>
                </section>
            <?php else : ?>
                <div class="mise-actuelle">Mise engagée : <strong><?php echo $_SESSION['miseActuelle']; ?> €</strong></div>

                <div class="cartes-jeu">
                    <article class="zone-carte">
                        <h2>Carte visible</h2>
                        <?php afficherCarte($_SESSION['visible']); ?>
                    </article>

                    <article class="zone-carte">
                        <h2>Carte cachée</h2>
                        <?php if ($_SESSION['roundTermine']) : ?>
                            <?php afficherCarte($_SESSION['cachee']); ?>
                        <?php else : ?>
                            <div class="dos-carte">?</div>
                        <?php endif; ?>
                    </article>
                </div>

                <?php if (!$_SESSION['roundTermine']) : ?>
                    <form method="post" class="choix-cartes">
                        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
                        <?php foreach ($_SESSION['options'] as $cle => $option) : ?>
                            <button type="submit" name="choix" value="<?= $cle ?>" <?= $option['chance'] === 0 ? 'disabled' : '' ?>>
                                <strong><?= htmlspecialchars($option['texte']) ?></strong>
                                <span><?= $option['chance'] ?> % · x<?= number_format($option['gain'], 2, ',', '.') ?></span>
                            </button>
                        <?php endforeach; ?>
                    </form>
                    <p class="choix-info">Un algorithme compte les cartes encore possibles et calcule les probabilités affichées pour vous aider à choisir. Ce jeu utilise uniquement un solde fictif, sans argent réel.</p>
                <?php else : ?>
                    <section class="resultat">
                        <h2><?= $_SESSION['resultat'] ?></h2>
                        <p>
                            <?php if ($_SESSION['resultat'] === 'Gagné !') : ?>
                                Gain : <strong><?= (int) round($_SESSION['miseActuelle'] * $_SESSION['options'][$_SESSION['choixJoue']]['gain']) ?> €</strong>
                            <?php else : ?>
                                Mise perdue : <strong><?= $_SESSION['miseActuelle'] ?> €</strong>
                            <?php endif; ?>
                        </p>
                        <p>Choix joué : <strong><?= htmlspecialchars($_SESSION['options'][$_SESSION['choixJoue']]['texte']) ?></strong></p>
                        <form method="post" class="actions">
                            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
                            <?php if ($_SESSION['solde'] > 0) : ?>
                                <button type="submit" name="rejouer">Manche suivante</button>
                            <?php endif; ?>
                            <button type="submit" name="fin">Quitter</button>
                        </form>
                    </section>
                <?php endif; ?>
            <?php endif; ?>
        </section>
    <?php endif; ?>
</main>

<script src="museum-wallet.js"></script>
<script>
const wallet = window.MuseumWallet;
const pageBalance = Number(document.body.dataset.walletBalance);
const csrfToken = document.body.dataset.walletCsrf;
const balanceLabel = document.querySelector('.barre-solde strong');
if (wallet && document.body.dataset.walletAction === '1') wallet.setBalance(pageBalance);
if (wallet && document.body.dataset.walletAction !== '1' && wallet.getBalance() !== pageBalance) {
    const body = new URLSearchParams({ csrf_token: csrfToken, wallet_sync: String(wallet.getBalance()) });
    fetch('whitejan.php', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
        .then(response => { if (response.ok) location.reload(); });
}
if (balanceLabel && wallet) balanceLabel.textContent = `Solde fictif : ${wallet.getBalance()} €`;
document.querySelectorAll('form[method="post"]').forEach(form => {
    let balanceInput = form.querySelector('[name="wallet_sync"]');
    if (!balanceInput) {
        balanceInput = document.createElement('input');
        balanceInput.type = 'hidden';
        balanceInput.name = 'wallet_sync';
        form.append(balanceInput);
    }
    form.addEventListener('submit', () => { if (wallet) balanceInput.value = String(wallet.getBalance()); });
});
const ac=new(window.AudioContext||window.webkitAudioContext)();
function note(f,d,t,v=.08,type='sine'){const o=ac.createOscillator(),g=ac.createGain();o.type=o.type==='sine'?type:'sine';o.frequency.setValueAtTime(f,d);g.gain.setValueAtTime(v,d);g.gain.exponentialRampToValueAtTime(.001,d+t);o.connect(g);g.connect(ac.destination);o.start(d);o.stop(d+t)}
async function play(){if(ac.state==='suspended')await ac.resume();const n=ac.currentTime,e=document.body.dataset.son;if(e==='mise')[[900,.07,'triangle'],[1350,.11,'triangle'],[1800,.13,'sine']].forEach((x,i)=>note(x[0],n+i*.07,x[1],.06,x[2]));if(e==='gain')[523,659,784,1047].forEach((f,i)=>note(f,n+i*.09,.24,.06,'triangle'));if(e==='perte'){note(260,n,.22,.08,'sawtooth');note(180,n+.18,.32,.07,'sawtooth')}}
window.addEventListener('load',play);
</script>

<footer></footer>
</body>
</html>
