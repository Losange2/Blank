// Navigation entre les pages, modes et cycle de vie de la partie
let pseudo='',game=null,lastRes=null,mode='classic',lbMode='classic',lbCrit='s';
try{pseudo=localStorage.getItem('lab_pseudo')||''}catch(e){}
function stopGame(){if(game){game.destroy(true);game=null}stopMusic();if(typeof clearFx==='function')clearFx()}
function tabs(id,items,cur,fn){const o=$(id);o.textContent='';items.forEach(([k,l])=>{const b=document.createElement('button');b.textContent=l;if(k===cur)b.className='on';b.onclick=()=>fn(k);o.appendChild(b)})}
function drawBoard(){
 tabs('modetabs',Object.keys(MODES).map(k=>[k,MODES[k].ico+' '+MODES[k].n]),lbMode,k=>{lbMode=k;drawBoard()});
 $('crittabs').style.display=lbMode==='sprint'?'none':'flex';
 tabs('crittabs',COLS,lbCrit,k=>{lbCrit=k;drawBoard()});
 renderBoard(lbMode,lbCrit)}
function route(){
 let v=(location.hash||'#accueil').slice(1);
 if(!['accueil','regles','classement','jeu','resultat'].includes(v))v='accueil';
 if(v!=='jeu'){try{stopGame()}catch(e){console.error(e)}}
 if(v==='jeu'&&!pseudo){location.hash='#accueil';return}
 if(v==='resultat'&&!lastRes){location.hash='#accueil';return}
 document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
 document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.v===v));
 if(v==='classement')drawBoard();
 if(v==='resultat')showResult();
 if(v==='jeu'){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}
  stopGame();$('game').textContent='';
  setTimeout(()=>{game=new Phaser.Game({type:Phaser.AUTO,parent:'game',width:W,height:H,backgroundColor:'#000000',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:Main});startMusic()},50)}
}
function showResult(){
 const r=lastRes,M=MODES[r.m];
 $('restitle').textContent=r.dead?'Dévoré par un monstre !':(r.m==='sprint'&&r.win?'Sprint terminé !':'Temps écoulé !');
 $('resmode').textContent=M.ico+' Mode '+M.n+' — '+r.n;
 const o=$('res');o.textContent='';
 const L=r.m==='sprint'?[['Temps',r.t+' s'],['Portes',r.d],['Score',r.s]]:[['Score',r.s],['Portes',r.d]];
 const reward=r.reward||0;
 L.push(['Argent fictif gagné',reward+' €']);
 L.push(['Monstres',r.k],['Combo max','×'+r.c],['Murs détruits',r.w],['Tirs',r.sh]);
 L.forEach(([a,b])=>{const d=document.createElement('div');d.className='stat';d.textContent=a;const s=document.createElement('b');s.textContent=b;d.prepend(s);o.appendChild(d)});
 $('rec').textContent=r.rec?'🏆 Nouveau record personnel !':''}
window.endGame=function(r){
 r.n=pseudo;
 r.reward=window.MuseumWallet?.creditScore(r.s)||0;
 const prev=load().filter(x=>x.m===r.m&&(r.m!=='sprint'||x.win));
 r.rec=r.m==='sprint'?(r.win&&prev.every(x=>x.t>r.t)):(r.s>0&&prev.every(x=>x.s<r.s));
 lastRes=r;const record={n:r.n,m:r.m,s:r.s,d:r.d,k:r.k,c:r.c,w:r.w,sh:r.sh,t:r.t,win:r.win};const a=load();a.push(record);save(a.slice(-400));window.submitLeaderboardScore?.(record);
 setTimeout(()=>{location.hash='#resultat'},1500)};
function play(m){const v=$('pseudo').value.trim()||pseudo||'Anonyme';pseudo=v.slice(0,14);try{localStorage.setItem('lab_pseudo',pseudo)}catch(e){}mode=m;location.hash='#jeu'}
Object.keys(MODES).forEach(k=>{const b=document.createElement('button'),M=MODES[k];b.className='mode';b.dataset.mode=k;
 const i=document.createElement('span');i.className='i';i.textContent=M.ico;const t=document.createElement('b');t.textContent=M.n;
 b.append(i,t,document.createTextNode(M.d));b.onclick=()=>play(k);$('modes').appendChild(b)});
$('pseudo').value=pseudo;
$('pseudo').addEventListener('keydown',e=>{if(e.key==='Enter')play('classic')});
$('replay').onclick=()=>{location.hash='#jeu'};
$('mute').textContent=muted?'🔇':'🔊';$('mute').onclick=toggleMute;
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='m'&&e.target.tagName!=='INPUT')toggleMute()});
window.addEventListener('hashchange',route);route();
