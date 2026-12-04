// Scène Phaser : labyrinthe, portes, monstres, tirs, rendu néon
class Main extends Phaser.Scene{
 create(){
  const M=this.M=MODES[mode];
  this.score=0;this.doors=0;this.left=M.time;this.el=0;
  this.t={inv:0,pinv:0,fast:0,slow:0,triple:0,bounce:0,pierce:0,weird:0,nogun:0,hue:0,flip:0,keys:0,sight:0,freeze:0,ghost:0};
  this.st={kills:0,walls:0,shots:0,combo:0};
  this.acc=null;this.epoch=0;this.last=[];this.bul=[];this.cd=0;this.over=false;this.face=[1,0];this.inv=0;
  this.combo=0;this.comboT=0;this.part=[];this.trail=[];this.paused=false;this.mmDirty=true;
  this.perm=[0,1,2,3];this.hueDeg=0;this.hueT=0;
  this.gen();
  this.cam=this.cameras.main;this.cam.setBounds(0,0,C*T,R*T);
  this.g=this.add.graphics();
  this.add.graphics().setScrollFactor(0).setDepth(4).fillStyle(0x000000,.6).fillRect(0,0,W,30);
  const st={fontFamily:'Arial',fontSize:'16px',color:'#fff'};
  this.hud=this.add.text(8,5,'',st).setScrollFactor(0).setDepth(5);
  this.fx=this.add.text(W-8,36+R*4+6,'',{...st,fontSize:'13px',color:'#ffd34d',align:'right'}).setOrigin(1,0).setScrollFactor(0).setDepth(5);
  this.toast=this.add.text(W/2,42,'',{fontFamily:'Arial',fontSize:'20px',color:'#fff',backgroundColor:'#000a',padding:{x:8,y:4}}).setOrigin(.5,0).setScrollFactor(0).setDepth(6).setVisible(false);
  this.toastT=0;
  this.hg=this.add.graphics().setScrollFactor(0).setDepth(5);this.mm=this.add.graphics().setScrollFactor(0).setDepth(4);
  this.ptxt=this.add.text(W/2,H/2,'PAUSE',{fontFamily:'Arial',fontSize:'48px',color:'#fff',backgroundColor:'#000a',padding:{x:16,y:8}}).setOrigin(.5).setScrollFactor(0).setDepth(9).setVisible(false);
  const tp=()=>{this.paused=!this.paused;this.ptxt.setVisible(this.paused);this.time.paused=this.paused};
  this.input.keyboard.on('keydown-P',tp);this.input.keyboard.on('keydown-ESC',tp);
  this.k=this.input.keyboard.addKeys('UP,DOWN,LEFT,RIGHT,Z,Q,S,D,W,A,SPACE');
  this.time.addEvent({delay:M.ep,loop:true,callback:()=>{this.epoch++;this.say('Les portes ont changé…');beep(200,.3,'sawtooth')}});
  this.say(M.goal?'Sprint : franchis '+M.goal+' portes !':M.n+' : franchis un max de portes !');
 }
 gen(){
  const g=this.m=Array.from({length:R},()=>Array(C).fill(1));
  const st=[[1,1]];g[1][1]=0;
  while(st.length){const[x,y]=st[st.length-1];
   const n=[[2,0],[-2,0],[0,2],[0,-2]].filter(([a,b])=>{const X=x+a,Y=y+b;return X>0&&Y>0&&X<C-1&&Y<R-1&&g[Y][X]==1});
   if(!n.length){st.pop();continue}
   const[a,b]=n[Math.floor(Math.random()*n.length)];g[y+b/2][x+a/2]=0;g[y+b][x+a]=0;st.push([x+a,y+b])}
  for(let y=1;y<R-1;y++)for(let x=1;x<C-1;x++)if(g[y][x]==1&&((x%2==0)!=(y%2==0))){const r=Math.random();g[y][x]=r<.08?0:r<.5?2:1}
  this.px=1.5*T;this.py=1.5*T;
  const fl=[];for(let y=1;y<R-1;y++)for(let x=1;x<C-1;x++)if(g[y][x]==0)fl.push([x,y]);
  Phaser.Utils.Array.Shuffle(fl);
  const far=fl.filter(p=>Math.hypot(p[0]-1,p[1]-1)>3);
  this.D=far.slice(0,NDOORS).map((p,i)=>({x:p[0],y:p[1],c:i%4==3?3:i%3,base:Math.floor(Math.random()*EFF.length),cd:0}));
  this.E=far.slice(NDOORS).filter(p=>Math.hypot(p[0]-1,p[1]-1)>8).slice(0,this.M.en).map((p,i)=>({x:(p[0]+.5)*T,y:(p[1]+.5)*T,dx:0,dy:0,t:0,dead:0,h:i%4==3}));
  this.exp=Array.from({length:R},()=>Array(C).fill(0));
 }
 tile(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);return(tx<0||ty<0||tx>=C||ty>=R)?1:this.m[ty][tx]}
 hit(x,y,r){r=r||10;return[[-r,-r],[r,-r],[-r,r],[r,r]].some(([a,b])=>this.tile(x+a,y+b)!=0)}
 vis(x,y){const k=this.t.sight>0?2.2:1,d=Math.hypot(x-this.px,y-this.py);return Math.max(0,Math.min(1,1-(d-70*k)/(90*k)))}
 addScore(n){if(this.t.pinv>0)n=-n;if(this.acc=='crown'&&n>0)n*=2;this.score+=n}
 addTime(n){if(this.M.goal)this.el=Math.max(0,this.el-n);else this.left+=n}
 say(s){this.toast.setText(s).setVisible(true);this.toastT=2.2}
 tp(){for(let i=0;i<300;i++){const x=1+Math.floor(Math.random()*(C-2)),y=1+Math.floor(Math.random()*(R-2));if(this.m[y][x]==0){this.px=(x+.5)*T;this.py=(y+.5)*T;this.trail=[];return}}}
 use(d){
  const e=EFF[(d.base+this.epoch)%EFF.length];
  d.cd=this.M.cd;d.base=Math.floor(Math.random()*EFF.length);this.doors++;
  this.combo=this.comboT>0?Math.min(5,this.combo+1):1;this.comboT=6;this.st.combo=Math.max(this.st.combo,this.combo);
  this.addScore(10*this.combo);this.spark(d.x*T+T/2,d.y*T+T/2,DC[d.c],14);
  this.last.push(d.c);if(this.last.length>3)this.last.shift();
  if(this.last.join()=='0,1,2'){this.addScore(500);this.t.fast=8;this.last=[];this.say('TRICOLORE ! +500 et turbo');[500,660,880].forEach((f,i)=>setTimeout(()=>beep(f,.2,'triangle',.08),i*120));return}
  if(e.neg&&this.acc=='shield'){this.acc=null;this.say('Bouclier ! « '+e.n+' » annulé');beep(700,.15,'triangle');return}
  e.f(this);this.say(e.n);beep(e.neg?180:620,.2,e.neg?'sawtooth':'triangle');
 }
 spark(x,y,c,n){for(let i=0;i<n;i++){const a=rnd(0,6.28),s=rnd(40,160);this.part.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.4,.8),c})}}
 shuffleKeys(){let p;do{p=Phaser.Utils.Array.Shuffle([0,1,2,3])}while(p.some((v,i)=>v===i));this.perm=p;this.t.keys=10}
 shoot(ang){
  this.st.shots++;
  const a=this.t.triple>0?[-.3,0,.3]:[0];
  a.forEach(o=>this.bul.push({x:this.px,y:this.py,vx:Math.cos(ang+o)*430,vy:Math.sin(ang+o)*430,b:this.t.bounce>0?3:0,p:this.t.pierce>0}));
  if(this.t.weird>0)beep(rnd(80,1400),rnd(.1,.35),['sine','square','sawtooth','triangle'][Math.floor(rnd(0,4))],.07);else beep(600,.06);
 }
 finish(dead){
  if(this.over)return;this.over=true;this.draw();
  const win=!!this.M.goal&&this.doors>=this.M.goal&&!dead;
  this.say(dead?'Un monstre t’a eu !':win?this.M.goal+' portes !':'Temps écoulé !');beep(dead?90:880,.6,dead?'sawtooth':'triangle',.1);
  window.endGame({m:mode,s:this.score,d:this.doors,k:this.st.kills,c:this.st.combo,w:this.st.walls,sh:this.st.shots,t:Math.round(this.el*10)/10,dead,win})}
 respawn(e){for(let i=0;i<300;i++){const x=1+Math.floor(Math.random()*(C-2)),y=1+Math.floor(Math.random()*(R-2));
  if(this.m[y][x]==0&&Math.hypot((x+.5)*T-this.px,(y+.5)*T-this.py)>350){e.x=(x+.5)*T;e.y=(y+.5)*T;return}}}
 updEnemies(dt){
  this.E.forEach(e=>{
   if(e.dead>0){e.dead-=dt;if(e.dead<=0)this.respawn(e);return}
   const d=Math.hypot(this.px-e.x,this.py-e.y);
   if(this.t.freeze<=0){let vx,vy,sp;
    if(d<(e.h?330:230)){vx=(this.px-e.x)/d;vy=(this.py-e.y)/d;sp=e.h?108:80}
    else{e.t-=dt;if(e.t<=0){const a=[[1,0],[-1,0],[0,1],[0,-1]][Math.floor(rnd(0,4))];e.dx=a[0];e.dy=a[1];e.t=rnd(1,2.5)}vx=e.dx;vy=e.dy;sp=e.h?70:55}
    const nx=e.x+vx*sp*dt,ny=e.y+vy*sp*dt;let moved=false;
    if(!this.hit(nx,e.y,11)){e.x=nx;moved=true}
    if(!this.hit(e.x,ny,11)){e.y=ny;moved=true}
    if(!moved)e.t=0}
   if(d<20&&this.inv<=0&&this.t.ghost<=0&&!this.over){
    this.inv=1.5;e.dead=5;
    if(this.acc=='shield'){this.acc=null;this.say('Bouclier brisé par un monstre !');beep(700,.2,'triangle')}
    else this.finish(true)
   }
  });
 }
 update(_,ms){
  if(this.over||this.paused)return;const dt=Math.min(ms/1000,.05);
  this.comboT-=dt;if(this.comboT<=0)this.combo=0;
  if(this.M.goal)this.el+=dt;else this.left-=dt;
  this.inv-=dt;for(const k in this.t)this.t[k]=Math.max(0,this.t[k]-dt);
  this.cd-=dt;this.toastT-=dt;if(this.toastT<=0)this.toast.setVisible(false);
  musicTempo=Math.round(112+Math.min(5,this.combo)*6+(!this.M.goal&&this.left<20?16:0));
  if(!this.M.goal&&this.left<=0){this.left=0;this.finish(false);return}
  if(this.M.goal&&(this.doors>=this.M.goal||this.el>300)){this.finish(false);return}
  const k=this.k;let dx=0,dy=0;
  const pr=[k.UP.isDown||k.Z.isDown||k.W.isDown,k.DOWN.isDown||k.S.isDown,k.LEFT.isDown||k.Q.isDown||k.A.isDown,k.RIGHT.isDown||k.D.isDown],V=[[0,-1],[0,1],[-1,0],[1,0]];
  pr.forEach((on,i)=>{if(on){const v=V[this.t.keys>0?this.perm[i]:i];dx+=v[0];dy+=v[1]}});
  if(this.t.inv>0){dx=-dx;dy=-dy}
  if(dx||dy){const l=Math.hypot(dx,dy);dx/=l;dy/=l;this.face=[dx,dy]}
  const sp=150*(this.t.fast>0?1.6:1)*(this.t.slow>0?.5:1);
  let nx=this.px+dx*sp*dt;if(!this.hit(nx,this.py))this.px=nx;
  let ny=this.py+dy*sp*dt;if(!this.hit(this.px,ny))this.py=ny;
  if(dx||dy){this.trail.push({x:this.px,y:this.py,l:.5});if(this.trail.length>14)this.trail.shift()}
  this.trail.forEach(q=>q.l-=dt);
  this.cam.centerOn(this.px,this.py);
  if(this.t.hue>0){this.hueT-=dt;if(this.hueT<=0){this.hueDeg=rnd(40,320);this.hueT=1.5}}
  fxApply(this);
  const p=this.input.activePointer;
  if(this.cd<=0&&this.t.nogun<=0&&(p.isDown||k.SPACE.isDown)){
   this.cd=.28;let ang=p.isDown?Math.atan2(p.worldY-this.py,p.worldX-this.px):Math.atan2(this.face[1],this.face[0]);if(p.isDown&&this.t.flip>0)ang+=Math.PI;this.shoot(ang)}
  this.updEnemies(dt);
  this.bul=this.bul.filter(b=>{
   let alive=true;
   const step=(ax,ay)=>{
    const tx=b.x+ax,ty=b.y+ay,t=this.tile(tx,ty);
    if(t==0){b.x=tx;b.y=ty;return}
    const cx=Math.floor(tx/T),cy=Math.floor(ty/T);
    if(t==2){this.m[cy][cx]=0;this.st.walls++;this.spark((cx+.5)*T,(cy+.5)*T,0xff4d6d,10);this.mmDirty=true;this.cam.shake(80,.003);beep(120,.15,'sawtooth',.06);if(!b.p)alive=false;b.x=tx;b.y=ty;return}
    if(b.b>0){b.b--;if(ax)b.vx*=-1;else b.vy*=-1;beep(900,.04)}
    else{alive=false;this.addTime(-1);this.say('Mur indestructible ! -1 s');beep(90,.2,'square',.07)}
   };
   step(b.vx*dt,0);if(alive)step(0,b.vy*dt);
   if(alive)this.E.forEach(e=>{if(alive&&e.dead<=0&&Math.hypot(e.x-b.x,e.y-b.y)<15){this.spark(e.x,e.y,e.h?0xff7a00:0x8a2be2,18);this.cam.shake(120,.006);e.dead=8;e.x=-999;e.y=-999;this.st.kills++;this.addScore(e.h?200:100);this.say(e.h?'Chasseur abattu ! +200':'Monstre touché ! +100');beep(1000,.12,'triangle',.07);if(!b.p)alive=false}});
   return alive;
  });
  const tx=Math.floor(this.px/T),ty=Math.floor(this.py/T);
  this.D.forEach(d=>{d.cd=Math.max(0,d.cd-dt);if(d.cd<=0&&d.x==tx&&d.y==ty)this.use(d)});
  for(let y=Math.max(0,ty-3);y<=Math.min(R-1,ty+3);y++)for(let x=Math.max(0,tx-3);x<=Math.min(C-1,tx+3);x++)if(!this.exp[y][x]&&this.vis((x+.5)*T,(y+.5)*T)>.3){this.exp[y][x]=1;this.mmDirty=true}
  this.part=this.part.filter(q=>{q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;return q.l>0});
  this.draw();
 }
 draw(){
  const g=this.g,now=this.time.now;g.clear();
  const sx=Math.floor(this.cam.scrollX/T),sy=Math.floor(this.cam.scrollY/T);
  for(let y=Math.max(0,sy);y<=Math.min(R-1,sy+Math.ceil(H/T)+1);y++)for(let x=Math.max(0,sx);x<=Math.min(C-1,sx+Math.ceil(W/T)+1);x++){
   let v=this.vis((x+.5)*T,(y+.5)*T);if(v<=0){if(!this.exp[y][x])continue;v=.18}
   const t=this.m[y][x],X=x*T,Y=y*T;
   if(t==0){g.fillStyle((x+y)%2?0x0c1a3c:0x0e1f47,v);g.fillRect(X,Y,T,T);g.fillStyle(0x3aa0ff,v*.2);g.fillRect(X+T/2-1,Y+T/2-1,2,2)}
   else if(t==1){g.fillStyle(0x0a2a66,v);g.fillRect(X,Y,T,T);g.lineStyle(2,0x3aa0ff,v*.9);g.strokeRect(X+1,Y+1,T-2,T-2);g.lineStyle(1,0x7cc4ff,v*.35);g.strokeRect(X+7,Y+7,T-14,T-14)}
   else{g.fillStyle(0x5a1428,v);g.fillRect(X,Y,T,T);g.lineStyle(2,0xff4d6d,v);g.strokeRect(X+1,Y+1,T-2,T-2);g.lineStyle(2,0xffd0cc,v);g.beginPath();g.moveTo(X+6,Y+8);g.lineTo(X+18,Y+19);g.lineTo(X+12,Y+30);g.moveTo(X+18,Y+19);g.lineTo(X+32,Y+14);g.strokePath()}
  }
  this.D.forEach(d=>{
   const X=d.x*T,Y=d.y*T,v=this.vis(X+T/2,Y+T/2);if(v<=0)return;const a=(d.cd>0?.25:1)*v,pl=.5+.5*Math.sin(now/300+d.x);
   g.fillStyle(DC[d.c],a*.14*(1+pl));g.fillCircle(X+T/2,Y+T/2,26);
   g.fillStyle(DC[d.c],a);g.fillRoundedRect(X+7,Y+4,T-14,T-8,6);
   g.lineStyle(2,0x000000,a*.5);g.strokeRoundedRect(X+11,Y+8,T-22,T-16,4);
   g.fillStyle(0x222222,a);g.fillCircle(X+T/2+5,Y+T/2,2.5);
  });
  this.E.forEach(e=>{if(e.dead>0)return;const v=this.vis(e.x,e.y);if(v<=0)return;
   const col=this.t.freeze>0?0x8ad8ff:e.h?0xff7a00:0x8a2be2,ea=Math.atan2(this.py-e.y,this.px-e.x),ox=Math.cos(ea)*1.8,oy=Math.sin(ea)*1.8;
   g.fillStyle(col,v*.2);g.fillCircle(e.x,e.y,20);
   g.fillStyle(col,v);g.fillCircle(e.x,e.y,e.h?13:12);
   g.fillStyle(0xffffff,v);g.fillCircle(e.x-4,e.y-3,3.8);g.fillCircle(e.x+4,e.y-3,3.8);
   g.fillStyle(0x000000,v);g.fillCircle(e.x-4+ox,e.y-3+oy,1.8);g.fillCircle(e.x+4+ox,e.y-3+oy,1.8)});
  this.part.forEach(q=>{g.fillStyle(q.c,Math.min(1,q.l*2));g.fillRect(q.x-2,q.y-2,4,4)});
  g.fillStyle(0xffd34d,1);this.bul.forEach(b=>{g.fillStyle(0xffd34d,.25);g.fillCircle(b.x,b.y,8);g.fillStyle(0xffd34d,1);g.fillCircle(b.x,b.y,4)});
  this.trail.forEach(q=>{if(q.l>0){g.fillStyle(0xffffff,q.l*.3);g.fillCircle(q.x,q.y,8*q.l+2)}});
  if(this.inv<=0||Math.floor(this.inv*10)%2){
   g.fillStyle(this.t.ghost>0?0x9fffe0:0xffffff,.13);g.fillCircle(this.px,this.py,24);
   g.fillStyle(this.t.inv>0?0xff00ff:0xffffff,this.t.ghost>0?.5:1);g.fillCircle(this.px,this.py,10);
   g.fillStyle(0xef4135,1);g.fillCircle(this.px+this.face[0]*5,this.py+this.face[1]*5,4)}
  if(this.acc=='shield'){g.lineStyle(3,0x4cd0ff,1);g.strokeCircle(this.px,this.py,15)}
  if(this.acc=='crown'){g.fillStyle(0xffd34d,1);g.fillTriangle(this.px-8,this.py-10,this.px,this.py-22,this.px+8,this.py-10)}
  const gl=this.M.goal;
  this.hud.setText(pseudo+'  '+this.M.ico+'  Score '+this.score+'  Portes '+this.doors+(gl?'/'+gl:'')+(this.combo>1?'  Combo ×'+this.combo:'')+'  ⏱ '+(gl?this.el.toFixed(1):Math.ceil(this.left))+'s');
  this.drawHud();
  const L=[['inv','Inversé'],['pinv','Pts inv.'],['fast','Turbo'],['slow','Lent'],['triple','Triple'],['bounce','Rebond'],['pierce','Perfore'],['weird','Sons'],['nogun','Sans tir'],['flip','Écran retourné'],['hue','Couleurs'],['keys','Touches'],['sight','Vision'],['freeze','Gel'],['ghost','Fantôme']];
  this.fx.setText(L.filter(([k])=>this.t[k]>0).map(([k,n])=>n+' '+Math.ceil(this.t[k])).join('\n'));
 }
 drawHud(){
  const s=4,ox=W-C*s-6,oy=36;
  if(this.mmDirty){this.mmDirty=false;const m=this.mm;m.clear();m.fillStyle(0x000000,.55);m.fillRect(ox-2,oy-2,C*s+4,R*s+4);
   for(let y=0;y<R;y++)for(let x=0;x<C;x++)if(this.exp[y][x]){const t=this.m[y][x];m.fillStyle(t==0?0x2c4f9a:t==1?0x0055a4:0x9c2b2b,t==0?.9:.5);m.fillRect(ox+x*s,oy+y*s,s,s)}}
  const h=this.hg;h.clear();h.fillStyle(0xffffff,1);h.fillCircle(ox+this.px/T*s,oy+this.py/T*s,3);
 }
}
