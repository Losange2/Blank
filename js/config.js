// Constantes, modes de jeu et effets des portes
const T=38,C=41,R=27,W=798,H=600,NDOORS=40,KEY='labyrinthe_scores_v2';
const rnd=(a,b)=>a+Math.random()*(b-a);
const MODES={
 classic:{n:'Classique',ico:'🚪',time:150,en:10,cd:6,ep:20000,d:'150 s, 10 monstres. Marque un max de points.'},
 chaos:{n:'Chaos',ico:'🌪️',time:90,en:18,cd:2,ep:7000,d:'90 s, 18 monstres, les portes changent sans arrêt !'},
 sprint:{n:'Sprint',ico:'⚡',time:0,en:8,cd:6,ep:20000,goal:20,d:'Franchis 20 portes le plus vite possible.'}
};
const EFF=[
 {n:'+150 points',f:s=>s.addScore(150)},
 {n:'-120 points',neg:1,f:s=>s.addScore(-120)},
 {n:'Commandes inversées !',neg:1,f:s=>s.t.inv=8},
 {n:'Points inversés (10 s)',neg:1,f:s=>s.t.pinv=10},
 {n:'Téléportation !',f:s=>s.tp()},
 {n:'Turbo (6 s)',f:s=>s.t.fast=6},
 {n:'Lenteur (5 s)',neg:1,f:s=>s.t.slow=5},
 {n:'+8 secondes',f:s=>s.addTime(8)},
 {n:'-6 secondes',neg:1,f:s=>s.addTime(-6)},
 {n:'Tir triple (10 s)',f:s=>s.t.triple=10},
 {n:'Tirs rebondissants (10 s)',f:s=>s.t.bounce=10},
 {n:'Tirs perforants (10 s)',f:s=>s.t.pierce=10},
 {n:'Accessoire obtenu !',f:s=>s.acc=Math.random()<.5?'shield':'crown'},
 {n:'Sons surprenants (12 s)',f:s=>s.t.weird=12},
 {n:'Mini‑bonus : +300 points',f:s=>s.addScore(300)},
 {n:'Tirs bloqués (4 s)',neg:1,f:s=>s.t.nogun=4},
 {n:'Couleurs aléatoires (10 s)',neg:1,f:s=>{s.t.hue=10;s.hueDeg=rnd(40,320);s.hueT=1.5}},
 {n:'Écran retourné (8 s)',neg:1,f:s=>s.t.flip=8},
 {n:'FLASHBANG !',neg:1,f:s=>fxFlash()},
 {n:'Écran bleu de la mort',neg:1,f:s=>fxBsod()},
 {n:'Seau de peinture !',neg:1,f:s=>fxBucket()},
 {n:'Touches mélangées (10 s)',neg:1,f:s=>s.shuffleKeys()},
 {n:'Rickroll !',neg:1,f:s=>fxRick()},
 {n:'Tache d’encre !',neg:1,f:s=>fxInk()},
 {n:'Bzzz… moustique (10 s)',neg:1,f:s=>fxMosquito(10)},
 {n:'Pile ou face : ±400',f:s=>s.addScore(Math.random()<.5?400:-400)},
 {n:'Vision de rapace (10 s)',f:s=>s.t.sight=10},
 {n:'Monstres gelés (6 s)',f:s=>s.t.freeze=6},
 {n:'Mode fantôme (5 s)',f:s=>s.t.ghost=5}
];
const DC=[0x4c93e8,0xffffff,0xff5a4d,0x8a8a8a];
const COLS=[['s','Score'],['d','Portes'],['k','Monstres'],['c','Combo max'],['w','Murs'],['sh','Tirs']];
