// Scores, sons et bande son originale (synthétisée en direct : aucun droit d’auteur)
let AC=null,muted=false,MG=null,musT=null,musStep=0,musicTempo=118;
try{muted=localStorage.getItem('lab_mute')==='1'}catch(e){}
const $=id=>document.getElementById(id);
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function topRows(mode,crit){
 let a=load().filter(e=>e.m===mode);
 if(mode==='sprint')return a.filter(e=>e.win).sort((x,y)=>x.t-y.t).slice(0,10);
 return a.sort((x,y)=>(y[crit]||0)-(x[crit]||0)).slice(0,10)}
let boardRequest=0;
async function renderBoard(mode,crit){
 const request=++boardRequest;
 const head=$('head'),o=$('board');head.textContent='';o.textContent='';
 const cols=mode==='sprint'?[['t','Temps (s)'],['s','Score'],['k','Monstres'],['w','Murs'],['sh','Tirs']]:COLS;
 const hr=head.insertRow();['#','Pseudo'].concat(cols.map(c=>c[1])).forEach((t,i)=>{const th=document.createElement('th');th.textContent=t;if(i>1&&cols[i-2][0]===(mode==='sprint'?'t':crit))th.className='hl';hr.appendChild(th)});
 let rows=topRows(mode,crit),source='Classement local (mode hors ligne).';
 try{
  const query=new URLSearchParams({mode,crit});
  const response=await fetch('labyrinthe-classement.php?'+query,{credentials:'same-origin',cache:'no-store'});
  if(!response.ok)throw new Error('Classement serveur indisponible');
  const data=await response.json();
  if(!Array.isArray(data.scores))throw new Error('Réponse de classement invalide');
  rows=data.scores;source='Classement partagé sur le serveur.';
 }catch{source='Serveur indisponible : classement local affiché.'}
 if(request!==boardRequest)return;
 const boardStatus=$('board-status');if(boardStatus)boardStatus.textContent=source;
 if(!rows.length){const tr=o.insertRow(),td=tr.insertCell();td.colSpan=cols.length+2;td.textContent='Aucun score pour le moment';return}
 rows.forEach((e,i)=>{const tr=o.insertRow();tr.insertCell().textContent=i+1;tr.insertCell().textContent=e.n;
  cols.forEach(c=>{const td=tr.insertCell();td.textContent=e[c[0]]||0;if(c[0]===(mode==='sprint'?'t':crit))td.className='hl'})})}
window.submitLeaderboardScore=async function(record){
 try{
  const tokenResponse=await fetch('labyrinthe-classement.php',{credentials:'same-origin',cache:'no-store'});
  if(!tokenResponse.ok)return false;
  const data=await tokenResponse.json();
  if(typeof data.csrf!=='string')return false;
  const response=await fetch('labyrinthe-classement.php',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({...record,csrf:data.csrf})});
  return response.ok;
 }catch{return false}
};
function beep(f,d,t,v){try{if(!AC||muted)return;const o=AC.createOscillator(),g=AC.createGain();o.type=t||'square';o.frequency.value=f;g.gain.value=v||.05;g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
// Musique : Am - F - C - G, tempo qui s’accélère avec les combos et la fin du chrono
const CH=[[55,[220,261.63,329.63]],[43.65,[174.61,220,261.63]],[65.41,[261.63,329.63,392]],[49,[196,246.94,293.66]]];
function kick(t){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(MG);o.start(t);o.stop(t+.22)}
function tn(f,t,d,ty,v){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.02)}
function startMusic(){try{if(!AC||musT)return;MG=AC.createGain();MG.gain.value=muted?0:.35;MG.connect(AC.destination);let nx=AC.currentTime+.1;musStep=0;
 musT=setInterval(()=>{if(!MG)return;while(nx<AC.currentTime+.25){const s=musStep%64,st=s%16,[r,ch]=CH[s>>4];
  if(st%4==0)kick(nx);
  if(st%4==2)tn(7500,nx,.04,'square',.025);
  if(st%2==0)tn(st%4==0?r:r*2,nx,.22,'sawtooth',.11);
  if(st%2==1||st%4==0)tn(ch[(st>>1)%3]*(st>8?2:1),nx,.16,'triangle',.07);
  nx+=60/musicTempo/4;musStep++}},60)}catch(e){}}
function stopMusic(){clearInterval(musT);musT=null;if(MG){try{MG.disconnect()}catch(e){}MG=null}}
function toggleMute(){muted=!muted;try{localStorage.setItem('lab_mute',muted?'1':'0')}catch(e){}if(MG)MG.gain.value=muted?0:.35;$('mute').textContent=muted?'🔇':'🔊'}
