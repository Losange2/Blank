// Effets spéciaux des portes (DOM, filtres CSS, sons)
const fxEls=[],fxTm=[];let mosq=null;
function fxAdd(parent,css,html){const d=document.createElement('div');d.style.cssText=css;if(html)d.innerHTML=html;parent.appendChild(d);fxEls.push(d);return d}
function fxLater(fn,ms){fxTm.push(setTimeout(fn,ms))}
function isDark(){const c=(getComputedStyle(document.body).backgroundColor.match(/\d+/g)||[255,255,255]).map(Number);return(c[0]+c[1]+c[2])/3<110}
function clearFx(){fxTm.forEach(t=>{clearTimeout(t);clearInterval(t)});fxTm.length=0;fxEls.forEach(e=>e.remove());fxEls.length=0;
 const g=$('game');if(g){g.style.transform='';g.style.filter=''}
 if(mosq){try{mosq.stop()}catch(e){}mosq=null}}
// Appliqué à chaque image : écran retourné et couleurs aléatoires
function fxApply(s){const g=$('game');if(!g)return;
 const tr=s.t.flip>0?'rotate(180deg)':'',fl=s.t.hue>0?'hue-rotate('+Math.round(s.hueDeg)+'deg) saturate(1.8)':'';
 if(s._tr!==tr){s._tr=tr;g.style.transform=tr}
 if(s._fl!==fl){s._fl=fl;g.style.filter=fl}}
function fxFlash(){const dark=isDark();
 const d=fxAdd(document.body,'position:fixed;inset:0;z-index:100;pointer-events:none;opacity:1;transition:opacity 3.5s ease-out;background:'+(dark?'#fff':'#000'));
 fxLater(()=>d.style.opacity='0',900);fxLater(()=>d.remove(),4700);
 if(dark)beep(4000,3.5,'sine',.06)}
function fxBsod(){
 const d=fxAdd(document.body,'position:fixed;inset:0;z-index:100;pointer-events:none;background:#0078d7;color:#fff;font-family:"Segoe UI",system-ui,sans-serif;padding:8vh 8vw;font-size:clamp(14px,2.2vw,24px)',
 '<div style="font-size:clamp(60px,14vw,160px)">:(</div><p>Ton labyrinthe a rencontré un problème et doit redémarrer. On collecte quelques infos, puis tu pourras reprendre.</p><p><b class="bsp">0</b> % terminé</p><p style="font-size:.7em;opacity:.85">Code d’arrêt : PORTE_MAUDITE</p>');
 let n=0;const iv=setInterval(()=>{n=Math.min(100,n+Math.ceil(Math.random()*12));const b=d.querySelector('.bsp');if(b)b.textContent=n},250);
 fxTm.push(iv);fxLater(()=>{clearInterval(iv);d.remove()},3500)}
function fxBucket(){
 const g=$('game'),h=Math.round(rnd(0,360)),side=Math.floor(Math.random()*4);
 const S=['left:0;top:0;width:100%;height:75%;border-radius:0 0 45% 55%/0 0 22% 28%','left:0;bottom:0;width:100%;height:75%;border-radius:45% 55% 0 0/22% 28% 0 0','left:0;top:0;width:75%;height:100%;border-radius:0 28% 22% 0/0 45% 55% 0','right:0;top:0;width:75%;height:100%;border-radius:28% 0 0 22%/45% 0 0 55%'][side];
 const d=fxAdd(g,'position:absolute;pointer-events:none;transition:opacity 2s;opacity:.96;'+S+';background:hsl('+h+',85%,52%)');
 fxLater(()=>d.style.opacity='0',6500);fxLater(()=>d.remove(),8700)}
function fxInk(){
 const g=$('game'),box=fxAdd(g,'position:absolute;inset:0;pointer-events:none;transition:opacity 2s;opacity:1');
 for(let i=0;i<14;i++){const big=i<6,sz=big?rnd(24,44):rnd(6,14);
  const b=document.createElement('div');
  b.style.cssText='position:absolute;background:#050505;border-radius:'+Math.round(rnd(40,60))+'% '+Math.round(rnd(40,60))+'% '+Math.round(rnd(40,60))+'% '+Math.round(rnd(40,60))+'%;width:'+sz+'%;aspect-ratio:1;left:'+rnd(-5,85)+'%;top:'+rnd(-5,80)+'%;transform:scale(.1);transition:transform .25s ease-out';
  box.appendChild(b);setTimeout(()=>{b.style.transform='scale(1)'},20)}
 fxLater(()=>box.style.opacity='0',6000);fxLater(()=>box.remove(),8200)}
function fxRick(){
 const d=fxAdd($('game'),'position:absolute;left:0;right:0;bottom:8%;text-align:center;color:#fff;background:linear-gradient(90deg,#ef4135cc,#0055a4cc);padding:12px;pointer-events:none;font-family:system-ui,sans-serif',
 '<div style="font-size:42px;letter-spacing:8px"><span style="display:inline-block;animation:dance .3s infinite alternate">🕺</span><span style="display:inline-block;animation:dance .3s .15s infinite alternate">🕺</span><span style="display:inline-block;animation:dance .3s infinite alternate">🕺</span></div><b style="font-size:20px">Never Gonna Give You Up</b><br>Tu t’es fait rickroll ! <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener" style="color:#ffd34d;pointer-events:auto">▶ Écouter la vraie version</a>');
 for(let i=0;i<12;i++){fxLater(()=>{beep(70,.18,'sine',.12);if(i%2)beep(1800,.04,'square',.02)},i*500)}
 fxLater(()=>d.remove(),6500)}
function fxMosquito(sec){try{if(!AC)return;if(mosq){try{mosq.stop()}catch(e){}}
 const o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),g=AC.createGain(),t=AC.currentTime;
 o.type='sawtooth';o.frequency.value=620;l.frequency.value=9;lg.gain.value=45;l.connect(lg);lg.connect(o.frequency);
 g.gain.setValueAtTime(.035,t);g.gain.setValueAtTime(.035,t+sec-1);g.gain.linearRampToValueAtTime(0,t+sec);o.connect(g);
 if(AC.createStereoPanner){const p=AC.createStereoPanner(),pl=AC.createOscillator(),pg=AC.createGain();pl.frequency.value=.4;pg.gain.value=.9;pl.connect(pg);pg.connect(p.pan);g.connect(p);p.connect(AC.destination);pl.start();pl.stop(t+sec)}
 else g.connect(AC.destination);
 o.start();l.start();o.stop(t+sec);l.stop(t+sec);mosq=o}catch(e){}}
