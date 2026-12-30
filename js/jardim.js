/* ---------- cor da Lua: jardins, feridas, bichinhos ---------- */
// Cada quadradinho do mapa tem um valor de cor (0 a 100). Jardins e plantações pintam em volta;
// minério esgotado deixa uma ferida sem cor; Borrachas apagam por onde passam.
const pinta=b=>lado()?pintaE(b):S.cap!==2?PINTA[b.t]:b.t==='gigante'?b.aceso?Math.min(S.venceu?R*2.1:S.grande?900:610,150+(S.t-(S.venceu||b.aceso))*(S.venceu?.152*R:60)+(S.venceu?.37*R:0)):0:{fogueira:185,capsula:215,estufa:210,jardim:200,plantacao:130,casinha:90}[b.t];
const PINTA={jardim:200,plantacao:130,casinha:85,estufa:150},vida=new Float32Array(N*N),meta=new Float32Array(N*N);
let vidaKey='',corSuja=1,corPct=0,cx=[0,0,N-1,N-1]; // cx: caixa das células que mudaram, para repintar só ela
const suja=k=>{const i=k%N,j=k/N|0;if(!corSuja){corSuja=1;cx=[i,j,i,j];return}if(i<cx[0])cx[0]=i;if(j<cx[1])cx[1]=j;if(i>cx[2])cx[2]=i;if(j>cx[3])cx[3]=j};
const vidaEm=(x,y)=>vida[((y-H0)/CELL|0)*N+((x-H0)/CELL|0)]||0;
const vidaC=mk(N,N),vidaG=vidaC.getContext('2d'),CT=N*20,corC=mk(CT,CT),corG=corC.getContext('2d');
const prado=(()=>{_s=41;const n=640,c=mk(n,n),q=c.getContext('2d');q.fillStyle='rgba(150,216,160,.82)';q.fillRect(0,0,n,n);q.lineCap='round';
 for(let i=0;i<1500;i++){const x=sr()*n,y=sr()*n,l=16+sr()*34,k=i%23;q.strokeStyle=k===0?'#f9bcd6':k===1?'#ffe99e':k===2?'#a9e2f2':['#8fd6a0','#abe2a2','#79c98f','#c6eaa8'][i%4];q.globalAlpha=k<3?.75:.6;q.lineWidth=2.4+sr()*2.6;for(const ox of[-n,0,n])for(const oy of[-n,0,n]){if(x+ox<-60||x+ox>n+60||y+oy<-60||y+oy>n+60)continue;q.beginPath();q.moveTo(x+ox,y+oy);q.lineTo(x+ox+l*.7,y+oy-l);q.stroke()}}return c})();
const zeraCor=()=>{vida.fill(0);vidaKey='';corSuja=1;cx=[0,0,N-1,N-1];corPct=0;bichos.length=0;atualizaMeta();vida.set(meta)};
function atualizaMeta(){const F=S.b.filter(b=>b.done&&pinta(b)).map(b=>[b.x,b.y,lado()?Math.round(pinta(b)/8)*8:pinta(b)]).concat(lado()?manchas():[]),k=F.map(f=>(f[0]|0)+':'+(f[2]|0)).join()+'|'+S.f.map(f=>f.x|0).join();if(k===vidaKey)return;vidaKey=k;
 for(const[i,x,y]of naLua){if(S.lago&&ondeL(x,y)===1){meta[i]=0;continue}let v=0;for(const[a,b,r]of F){const d=Math.hypot(a-x,b-y);if(d<r)v=Math.max(v,Math.min(1,(1-d/r)*2.1))}for(const f of S.f){const d=Math.hypot(f.x-x,f.y-y);if(d<95)v*=Math.max(0,(d-45)/50)}meta[i]=v*100}}
// marcos: conforme a Lua ganha cor, a vida volta
const MARCOS=[[2.5,'As borboletas voltaram para a Lua!'],[5,'Coelhinhos da Lua apareceram! Toque neles para fazer carinho'],[10,'De noite, os vaga-lumes dançam. A Lua está feliz!']];
const MARCOS2=[[7,'O gelo está derretendo. As borboletas acordaram!'],[20,'Pinguinzinhos vieram brincar! Toque neles para fazer carinho'],[42,'Os vaga-lumes voltaram. Que saudade do calor!']];
const MARCOS3=[4,13,28].map((v,i)=>[v,MARCOS2[i][1]]); // no Gelo Azul grande, cada fogueira cobre um pedaço menor do planeta
function cuida(dt){
 for(const b of S.b)if(b.t==='jardim'&&b.done&&b.nasc===undefined){b.nasc=S.t;const c=S.f.filter(f=>dist(f,b)<105);if(c.length){S.f=S.f.filter(f=>!c.includes(f));S.curas=(S.curas||0)+c.length;aviso('A ferida do chão sarou! A cor está voltando.','jardim')}[523,659,784,988,1175].forEach((f,i)=>nota(f,.5,'sine',.035,i*.11))}
 atualizaMeta();let soma=0;
 for(const e of S.e)if(e.t==='borracha'&&!e.zz)for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const k=((e.y-H0)/CELL+j|0)*N+((e.x-H0)/CELL+i|0);if(vida[k]>0){vida[k]=Math.max(0,vida[k]-38*dt);suja(k)}}
 for(const[i]of naLua){const d=meta[i]-vida[i];if(d){vida[i]+=clamp(d,-7*dt,(lado()?60:9)*dt);suja(i)}if(vida[i]>30)soma++}
 corPct=soma/naLua.length*100;S.cor=corPct;
 // minério perto de jardim rende até 40% a mais, mas também acaba
 for(const n of S.n){n.reg??=n.m*.4;if(n.reg>0&&n.a<n.m*.7&&comJardim(n)){const q=Math.min(n.reg,1.2*dt);n.a+=q;n.reg-=q}}
 S.marco??=0;const m=(lado()?MARCOS4:S.grande?MARCOS3:S.cap===2?MARCOS2:MARCOS)[S.marco];if(m&&corPct>=m[0]){S.marco++;sfx('done');aviso(m[1],['jardim',S.cap===2?'pinguim':'coelho','jardim'][S.marco-1])}
 if(S.marco>1&&bichos.length<Math.min(9,2+corPct/2)){const J=S.b.filter(b=>(b.t==='jardim'&&b.done)||(b.t==='gigante'&&b.aceso)||(b.t==='borrifador'&&b.done));if(J.length){const j=J[Math.random()*J.length|0];bichos.push({x:j.x+rnd(-50,50),y:j.y+(j.t==='gigante'?rnd(50,95):rnd(20,60)),v:Math.random()*2|0,esp:rnd(0,2),face:1,h:0})}}}
const fere=(n,delas)=>{if(lado())return;S.f.push({x:n.x,y:n.y});if(!S.avF&&!delas){S.avF=1;aviso('Esse minério acabou e o chão ficou ferido. Plante um Jardim ali para sarar.','jardim',()=>foco(n))}};
function pintaCor(){if(!corSuja)return;corSuja=0;const I=vidaG.createImageData(N,N);for(let i=0;i<N*N;i++){I.data[i*4]=150;I.data[i*4+1]=216;I.data[i*4+2]=160;I.data[i*4+3]=vida[i]*2.55}vidaG.putImageData(I,0,0);
 const q=CT/N,x=Math.max(0,cx[0]-1)*q,y=Math.max(0,cx[1]-1)*q,w=Math.min(N,cx[2]+2)*q-x,h=Math.min(N,cx[3]+2)*q-y;corG.save();corG.beginPath();corG.rect(x,y,w,h);corG.clip();corG.globalCompositeOperation='source-over';corG.clearRect(x,y,w,h);corG.imageSmoothingEnabled=true;corG.drawImage(vidaC,0,0,CT,CT);corG.globalCompositeOperation='source-in';const p=corG.createPattern(lado()?pradoE():prado,'repeat');p.setTransform(new DOMMatrix().scale(.62));corG.fillStyle=p;corG.fillRect(x,y,w,h);corG.restore()}
// matinho que brota onde há cor
const fazMato=r=>{_s=313;const m=[];for(let i=0;i<2600*(r/1250)**2;i++){const a=sr()*TAU,q=60+Math.sqrt(sr())*(r-120);m.push([Math.cos(a)*q,Math.sin(a)*q,sr()<.5?0:1+(sr()*6|0),25+sr()*55,.75+sr()*.5])}return m.sort((a,b)=>a[1]-b[1])};
let mato=fazMato(R);
function artesJardim(){
 SP.mato=spr(40,40,20,33,14,(p,f)=>{const k=f>>1,s=f%2?1.3:-1.3,caule=(x,h)=>p.line([[x,1],[x+s*.4,-h*.5],[x+s,-h]],'#3f9a58',2),flor=(x,y,c,n=5,r=3.4)=>{for(let i=0;i<n;i++)p.shape(p.oval(x+Math.cos(i*TAU/n)*r,y+Math.sin(i*TAU/n)*r,r*.82),c,1.1);p.dot(x,y,r*.62,'#ffe45c')};
  if(k===0)for(const[x,h]of[[-7,9],[-3,14],[2,12],[6,8]])p.line([[x*.6,1],[x*.8,-h*.5],[x+s,-h]],'#4fae66',2);
  if(k===1){caule(-5,12);caule(5,17);flor(-5+s,-13,'#ffffff');flor(5+s,-19,'#ffffff')}
  if(k===2){caule(0,17);caule(-8,11);p.shape([[-5+s,-17],[-6+s,-25],[-2+s,-22],[0+s,-27],[2+s,-22],[6+s,-25],[5+s,-17],[s,-14]],'#ff6fa5',1.6);p.shape([[-12+s,-10],[-13+s,-16],[-8+s,-18],[-4+s,-15],[-5+s,-10]],'#ffb347',1.4)}
  if(k===3){p.shape(p.poly([-3,1],[-2,-8],[3,-8],[4,1]),'#fffaf0',1.6);p.shape([[-10,-7],[-8,-14],[0,-18],[8,-14],[10,-7],[0,-5]],'#f2604c',2);p.dot(-4,-11,1.6,'#fff');p.dot(3,-13,1.9,'#fff');p.dot(5,-9,1.3,'#fff')}
  if(k===4){p.shape([[-13,1],[-15,-8],[-7,-15],[2,-16],[11,-12],[14,-3],[10,2]],'#5cb870',2);for(const[x,y]of[[-7,-7],[1,-10],[7,-5]])p.dot(x+s*.4,y,2.2,'#e4452c')}
  if(k===5){caule(-6,15);caule(3,11);caule(9,18);flor(-6+s,-17,'#c0a8ff');flor(3+s,-12,'#8fdcff',5,2.8);flor(9+s,-20,'#c0a8ff',5,3)}
  if(k===6){caule(0,20);flor(s,-23,'#ffd23c',8,5);p.dot(s,-23,3,'#8a5230');p.shape(p.oval(6,-8,5,2.4),'#5cb870',1.2)}});
 SP.jardim1=spr(70,60,35,50,2,(p,f)=>arteJardim(p,f,1,0));SP.jardim2=spr(90,80,45,68,6,(p,f)=>arteJardim(p,f%2,2,f>>1));SP.jardim3=spr(130,140,65,122,6,(p,f)=>arteJardim(p,f%2,3,f>>1));
 SP.ferida=spr(110,70,55,38,1,p=>{p.fill(p.oval(0,0,42,22),'#6d7186');p.fill(p.oval(3,4,30,14),'#4c5066');p.line(p.oval(0,0,42,22),INK,2.2,1);for(const q of[[-34,-2,-48,-14],[30,-10,46,-20],[24,14,40,24],[-22,15,-32,26]])p.line([[q[0],q[1]],[(q[0]+q[2])/2+3,(q[1]+q[3])/2-2],[q[2],q[3]]],INK,2);for(let i=0;i<9;i++)p.dot(-40+sr()*80,12+sr()*14,1.2+sr()*2,'#e9e7ee')});
 SP.coelho=spr(44,48,22,40,8,(p,f)=>{const c=f>3?'#ffd9e8':'#ffffff',h=f%4;const y=h===1?-3:0;p.shape(p.oval(-9,-6+y,3.6),'#fff',1.4);p.shape(p.oval(-1,-8+y,9.5,h===1?6.6:7.6),c,2);p.shape(p.oval(4,-27+y,2.8,8),c,1.8);p.shape(p.oval(10,-26+y,2.8,8),c,1.8);p.line(L(4,-24+y,4,-30+y),'#ff9fcb',1.8);p.line(L(10,-23+y,10,-29+y),'#ff9fcb',1.8);p.shape(p.oval(7,-15+y,7.6,6.8),c,2);p.dot(5,-16+y,1.5);p.dot(10.5,-16+y,1.5);p.dot(8,-13+y,1.2,'#ff6fa5');if(h===2)p.dot(3,-13+y,1.6,'#ffb0c8');p.line(L(-6,-1+y,-10,h===1?3:0),INK,2);p.line(L(4,-1+y,8,h===1?2:0),INK,2)});
 SP.borboleta=spr(26,24,13,12,6,(p,f)=>{const c=['#ff8fcb','#ffb347','#a98af5'][f>>1],w=f%2?.45:1;for(const s of[-1,1]){p.shape(p.oval(s*5.5*w,-3,5.4*w,5),c,1.3);p.shape(p.oval(s*4.4*w,4,3.8*w,3.6),mix(c,.35),1.2)}p.line(L(0,-5,0,6),INK,2)});
 IM.coelho=recorte(SP.coelho.f[0]);IM.flor=recorte(SP.mato.f[12])}
const bichos=[];
const chaoCor=(vis,boil)=>{pintaCor();{const k=CT/(N*CELL),hw=W/2/cam.z+4,hh=H/2/cam.z+4,x0=Math.max(H0,cam.x-hw),y0=Math.max(H0,cam.y-hh),x1=Math.min(-H0,cam.x+hw),y1=Math.min(-H0,cam.y+hh);if(corPct>0&&x1>x0&&y1>y0)g.drawImage(corC,(x0-H0)*k,(y0-H0)*k,(x1-x0)*k,(y1-y0)*k,x0,y0,x1-x0,y1-y0)}for(const f of S.f)if(vis(f.x,f.y))img(SP.ferida,0,f.x,f.y)};
function brota(vis,boil){const y0=cam.y-H/2/cam.z-20,y1=cam.y+H/2/cam.z+30;for(let i=0;i<mato.length;i++){const m=mato[i];if(m[1]<y0)continue;if(m[1]>y1)break;const v=vidaEm(m[0],m[1])-m[3];if(v<=0||!vis(m[0],m[1])||!ex[((m[1]-H0)/CELL|0)*N+((m[0]-H0)/CELL|0)])continue;img(SP.mato,m[2]*2+((boil>>1)+i)%2,m[0],m[1],m[4]*Math.min(1,v/12))}}
function pintaJardim(o,boil){const v=o.id%3,f=((boil>>1)+o.id)%2,s=o.nasc===undefined?0:S.t-o.nasc;g.fillStyle='#2a2f4a33';g.beginPath();g.ellipse(o.x+8,o.y+3,s>30?34:18,s>30?11:6,0,0,TAU);g.fill();
 if(!o.done){g.globalAlpha=.3+o.p*.6;img(SP.jardim1,f,o.x,o.y,.5+o.p*.5);g.globalAlpha=1;return vida0(o)}
 const pop=x=>Math.min(1,.6+x*.5);if(s<10)img(SP.jardim1,f,o.x,o.y);else if(s<30)img(SP.jardim2,v*2+f,o.x,o.y,pop(s-10));else{const tras=q=>Math.abs(q.x-o.x)<44&&q.y<o.y-2&&q.y>o.y-104;if((tick+o.id)%10===0||o.tr===undefined)o.tr=S.u.some(tras)||S.n.some(tras)||S.p.some(tras)||S.e.some(tras)?1:0;g.globalAlpha=o.tr?.5:1;img(SP.jardim3,v*2+f,o.x,o.y,.88*pop(s-30));g.globalAlpha=1}if(o.hp<B.jardim.hp)vida0(o,1)}
const vida0=(o,h)=>h?barra(o.x,o.y+14,40,o.hp/B.jardim.hp,'#2f9e4f'):barra(o.x,o.y+14,40,o.p,'#ff8a24');
let tBicho=0;
function animaBichos(now,vis){const dt=Math.min(.05,(now-tBicho)/1000);tBicho=now;
 for(const b of bichos){if(!paused||!on)b.esp-=dt;if(b.esp<=0&&b.tx===undefined){for(let k=0;k<8;k++){const x=b.x+rnd(-70,70),y=b.y+rnd(-50,50);if(vidaEm(x,y)>35&&!(S.g3&&gigs().some(q=>Math.hypot(q.x-x,q.y+4-y)<78))){b.tx=x;b.ty=y;break}}b.esp=rnd(.4,1)}
  if(b.tx!==undefined){const d=Math.hypot(b.tx-b.x,b.ty-b.y);b.fase=(b.fase||0)+dt*7;if(d<4){b.tx=undefined;b.esp=rnd(.8,3.5);b.fase=0}else{b.x+=(b.tx-b.x)/d*46*dt;b.y+=(b.ty-b.y)/d*46*dt;b.face=b.tx>b.x?1:-1}}
  if(!vis(b.x,b.y))continue;const h=b.tx!==undefined?Math.abs(Math.sin(b.fase))*11:b.fel>0?Math.abs(Math.sin(b.fel*9))*14:0;if(b.fel>0)b.fel-=dt;
  g.fillStyle='#2a2f4a40';g.beginPath();g.ellipse(b.x,b.y+1,10-h*.25,3.6,0,0,TAU);g.fill();g.save();g.translate(b.x,b.y-h);g.scale(b.face,1);g.drawImage((S.cap===2?SP.pinguim:SP.coelho).f[b.v*4+(h>3?1:(now/900+b.v|0)%5?0:2)],-22,-40,44,48);g.restore()}
 if(S.marco>0)for(const o of S.b)if((o.t==='jardim'&&o.done||o.t==='gigante'&&o.aceso)&&vis(o.x,o.y,60))for(let i=0;i<2;i++){const t=now/1000*(.5+i*.13)+o.id*1.7+i*3,x=o.x+Math.sin(t)*(46+i*20)+Math.sin(t*2.3)*12,y=o.y-34+Math.cos(t*1.3)*26-i*12;img(SP.borboleta,((o.id+i)%3)*2+((now/130+i|0)%2),x,y,.95)}
 if(S.marco>2)for(const o of S.b)if((o.t==='jardim'&&o.done||o.t==='gigante'&&o.aceso)&&vis(o.x,o.y,60))for(let i=0;i<4;i++){const t=now/1700+o.id+i*1.6,x=o.x+Math.sin(t*1.1+i)*84,y=o.y-14+Math.cos(t*.9+i*2)*46,a=.5+.5*Math.sin(now/420+i*2+o.id);g.globalAlpha=a*.85;g.drawImage(LUZ.quente,x-17,y-17,34,34);g.fillStyle='#fffbd0';g.beginPath();g.arc(x,y,2,0,TAU);g.fill();g.globalAlpha=1}}
const carinho=w=>{const b=perto(w,bichos,()=>1,24);if(!b)return false;b.fel=1.1;b.tx=undefined;b.esp=2;for(let i=0;i<3;i++)fx.push({k:'h',x:b.x+rnd(-12,12),y:b.y-28-i*6,l:.8+i*.2,m:1});nota(1046,.12,'sine',.04);nota(1318,.18,'sine',.04,.09);return true};
