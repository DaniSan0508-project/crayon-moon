/* ---------- filmes: a história contada em cenas de tela cheia ---------- */
// Cada cena tem um palco de 240 x 200, e o fundo sobra bastante em volta,
// para caber tanto na tela deitada do PC quanto na tela em pé do celular.
const TX_HQ=[
 'Era uma vez um planeta desenhado com muito carinho.',
 'Tinha plantas, água e riquezas para todo mundo.',
 'Mas os bonecos usaram demais. E, pouco a pouco, a cor foi embora.',
 'Do planeta, sobrou quase só um rascunho.',
 'Três exploradores partiram com uma promessa: desta vez, vamos cuidar.',
 'Só que as Borrachas, que sugam toda riqueza que encontram, foram atrás.',
 'E, no meio do escuro, uma Lua que também parecia desenhada.'],
TX_HQ2=[
 'A nave saiu da Lua quentinha. Mas, no meio do caminho, uma tempestade de gelo congelou o motor.',
 'O jeito foi pousar às pressas num planeta todo azul, onde até as risadas congelavam.',
 'Um desenho antigo contava: três fogueiras gigantes aqueciam tudo. Um dia, elas se apagaram.',
 'Para voar de novo, só explorando. E eles não estavam sozinhos...'],
TX_HQ3=[
 'Com a blindagem nova, a nave venceu o frio. E o planeta, com as três fogueiras acesas, ganhou cor outra vez.',
 'A Borrachinha foi junto. No caderno, ela desenhou o próximo destino: um vale cheio de cristais.'];
const HQ={};
function artesHQ(){
 // fundo com sobra: de x -110 a 350 e de y -170 a 370
 const cena=(n,fn)=>HQ[n]=spr(460,540,110,170,1,fn),tudo=[[-114,-174],[354,-174],[354,374],[-114,374]],ceuE=(p,cor='#182258',n=170,y1=370)=>{p.c.fillStyle=cor;p.c.fillRect(-114,-174,470,548);p.c.globalAlpha=.35;for(let i=0;i<90;i++){const x=sr()*460-110,y=sr()*(y1+170)-170;p.line(L(x,y,x+40,y-34),i%2?mix(cor,.09):mix(cor,-.16),4)}p.c.globalAlpha=1;for(let i=0;i<n;i++)p.dot(sr()*460-110,sr()*(y1+170)-170,.6+sr()*1.5,i%5?'#ffe9a8':'#fff')},
  morro=(p,P2,cor,tr,w=2.4)=>{p.fill([...P2,[356,376],[-116,376]],cor);if(tr)p.line(P2,tr,w)},dia=(p,a,b)=>{const g2=p.c.createLinearGradient(0,-120,0,110);g2.addColorStop(0,a);g2.addColorStop(1,b);p.c.fillStyle=g2;p.c.fillRect(-114,-174,470,548);p.c.globalAlpha=.4;for(let i=0;i<120;i++){const x=sr()*470-120,y=sr()*330-170;p.line(L(x,y,x+46,y-38),i%2?mix(a,.2):mix(b,.35),3.4)}p.c.globalAlpha=1};
 cena('papel',p=>{p.c.fillStyle='#fffaf0';p.c.fillRect(-114,-174,470,548);for(let i=-9;i<20;i++)p.line(L(-114,i*19,354,i*19),'#dbe8f6',1.2);p.line(L(-62,-174,-62,374),'#ffb3ba',1.4)});
 cena('campo',p=>{dia(p,'#7cc9f2','#d8f3fd');morro(p,[[-116,70],[-60,52],[0,68],[60,44],[120,64],[190,38],[260,62],[356,46]],'#b5e39a','#6fb26a',2)});
 cena('campo2',p=>{morro(p,[[-116,104],[-50,86],[20,102],[80,84],[150,98],[220,78],[290,98],[356,86]],'#8fd879','#3f8f45');morro(p,[[-116,140],[-30,122],[60,134],[150,120],[250,132],[356,118]],'#6cc45c','#3f8f45');for(let i=0;i<70;i++){const x=sr()*460-110,y=150+sr()*200;p.line([[x,y],[x-2,y-7]],'#4aa24e',1.8);if(i%4===0)p.dot(x+5,y-5,2.2,['#ff9fcb','#ffe45c','#fff'][i%3])}});
 cena('seco',p=>{dia(p,'#cfc7b6','#ece6d8');morro(p,[[-116,70],[-60,52],[0,68],[60,44],[120,64],[190,38],[260,62],[356,46]],'#d6ccb2','#a99c7e',2)});
 cena('seco2',p=>{morro(p,[[-116,104],[-50,86],[20,102],[80,84],[150,98],[220,78],[290,98],[356,86]],'#cbbd9b','#8d7c58');morro(p,[[-116,140],[-30,122],[60,134],[150,120],[250,132],[356,118]],'#bba981','#8d7c58');for(let i=0;i<34;i++){const x=sr()*460-110,y=152+sr()*200;p.line([[x-12,y],[x-3,y+4],[x+4,y-3],[x+13,y+3]],'#8d7c58',1.7)}});
 cena('espaco',p=>ceuE(p));
 cena('noite',p=>{ceuE(p,'#182258',90,110);morro(p,[[-116,122],[-40,108],[60,118],[150,128],[250,114],[356,124]],'#6d7490','#a9aec4',2.6);for(const[x,y,a]of[[188,156,24],[28,172,17],[-60,170,26],[300,178,30],[120,230,34]])p.shape(p.oval(x,y,a,a*.38),'#555c7a',2);p.line([[96,166],[88,156],[92,149],[99,153],[106,149],[110,156],[96,166]],'#c9cddb',2)});
 HQ.nuvem=spr(110,50,55,30,1,p=>{p.shape([[-42,6],[-36,-8],[-18,-16],[0,-20],[20,-15],[38,-6],[44,6],[0,11]],'#ffffff',2,'#8fc6e6')});
 HQ.sol=spr(70,70,35,35,2,(p,f)=>{p.shape(p.oval(0,0,16),'#ffd23c');for(let i=0;i<9;i++){const a=i*TAU/9+f*.12;p.line(L(Math.cos(a)*21,Math.sin(a)*21,Math.cos(a)*29,Math.sin(a)*29),'#ff8a24',3)}p.dot(-5,-2,1.8);p.dot(5,-2,1.8);p.line([[-5,4],[0,7],[5,4]],INK,1.7)});
 HQ.arvore=spr(60,80,30,74,2,(p,f)=>{p.shape(p.poly([-5,0],[-3,-28],[4,-28],[6,0]),'#8a5230',2.2);const s=f?1:-1;p.shape([[-22+s,-32],[-24+s,-48],[-12+s,-62],[4+s,-68],[18+s,-58],[25+s,-44],[20+s,-30],[0,-25]],'#3fae52',2.4);for(const[x,y]of[[-10,-44],[8,-52],[10,-36]])p.shape(p.oval(x+s,y,3.6),'#e4452c',1.4)});
 HQ.toco=spr(40,30,20,24,1,p=>{p.shape(p.poly([-9,2],[-7,-11],[8,-11],[10,2]),'#8a5230',2.2);p.shape(p.oval(0,-11,8,3.6),'#d9a873',1.8);p.line(p.oval(0,-11,4,1.8),'#8a5230',1.2,1)});
 HQ.tronco=spr(44,24,22,18,1,p=>{p.shape(p.rect(-18,-9,34,10),'#a86a3c',2);p.shape(p.oval(16,-4,4,5.4),'#d9a873',1.6)});
 HQ.lapis=spr(80,80,6,74,1,p=>{p.shape(p.poly([12,-22],[52,-66],[64,-56],[24,-10]),'#e4452c',2.4);p.shape(p.poly([0,0],[12,-22],[24,-10]),'#ffd9b0',2.2);p.shape(p.poly([0,0],[4,-8],[9,-4]),'#e4452c',1.6)});
 HQ.morto=spr(260,260,130,130,1,p=>{p.shape(p.oval(0,0,112),'#c9c5bb',4,'#77747a');p.shape([[-70,-50],[-30,-85],[10,-70],[0,-40],[-25,-25],[-20,10],[-50,0]],'#b3ab98',3,'#77747a');p.shape([[20,-10],[60,-30],[85,10],[60,60],[35,70],[30,30]],'#b3ab98',3,'#77747a');p.shape([[-50,40],[-15,35],[0,70],[-30,90]],'#b3ab98',3,'#77747a');for(const[x,y]of[[-70,20],[50,-66],[70,46],[-4,-92]])p.line([[x-14,y-6],[x-3,y+3],[x+3,y-5],[x+13,y+8]],'#77747a',3);p.dot(-16,8,7);p.dot(24,8,7);p.line([[-14,46],[4,36],[24,46]],INK,5);p.shape([[-20,20],[-25,30],[-19,35],[-14,30]],'#8fd3f5',2)});
 // borracha: rabisco guloso com canudo
 HQ.borracha=spr(110,86,50,76,4,arteBorracha);
 HQ.navio=spr(150,80,75,50,2,(p,f)=>{p.shape(p.poly([-60,16],[-46,-22],[48,-22],[34,16]),'#ff9fb8',2.8);p.shape(p.poly([-60,16],[-53,-4],[-8,-4],[-14,16]),'#5b83ea',2.4);p.shape(p.poly([14,-14],[36,-8],[33,2],[16,-1]),'#ffffff',2);p.dot(27,-5,3.6,f?'#ff2a1a':'#c42410');p.line(L(10,-18,38,-11),INK,3.2);p.shape(p.poly([-60,-2],[-72,4],[-60,11]),'#8d96aa',2)});
 cena('neve',p=>{ceuE(p,'#24407c',80,90);morro(p,[[-116,96],[-60,64],[-20,90],[40,60],[78,90],[128,50],[176,88],[250,60],[300,84],[356,66]],'#6fa9d2','#9fcbe6',2.4)});
 cena('neve2',p=>{morro(p,[[-116,134],[-40,122],[60,118],[150,128],[250,114],[356,126]],'#e4f5fd','#a9d3ea',3);for(let i=0;i<60;i++){const x=sr()*460-110,y=146+sr()*210;p.line(L(x,y,x+18,y-6),'#c9e6f4',2)}for(const[x,y,k]of[[-70,128,.5],[-30,130,.36],[28,126,.42],[222,114,.42],[262,122,.54],[310,128,.4]])dentro(p,x,y,k,()=>pinheiro(p,0))});
 cena('gruta',p=>{p.c.fillStyle='#8fc8e6';p.c.fillRect(-114,-174,470,548);for(let i=0;i<120;i++){const x=sr()*470-120,y=sr()*330-170;p.line(L(x,y,x+34,y-28),i%2?'#a9d8f0':'#79b6da',3.4)}morro(p,[[-116,146],[-20,138],[80,142],[170,150],[250,140],[356,148]],'#dcf1fb','#8fc4e2',3);for(let i=0;i<17;i++){const x=i*29-112;p.shape([[x-12,-176],[x+12,-176],[x,-60+sr()*66]],'#d8f3ff',1.8,'#6fb4d6')}});
 cena('aurora',p=>{ceuE(p,'#1c2a66',110,100);morro(p,[[-116,112],[-40,122],[60,108],[150,120],[250,104],[356,116]],'#7fcf8f','#3f8f45',2.6);for(let i=0;i<90;i++){const x=sr()*460-110,y=132+sr()*220;p.dot(x,y,2,['#ff9fcb','#ffe45c','#fff'][i%3])}});
 HQ.monte=spr(150,100,0,0,1,p=>{p.fill([[0,104],[10,62],[40,34],[80,28],[118,44],[142,72],[152,104]],'#f4fbff');p.line([[0,104],[10,62],[40,34],[80,28],[118,44],[142,72],[152,104]],'#8fc4e2',3)});
 HQ.azul=spr(130,130,65,65,1,p=>{p.shape(p.oval(0,0,56),'#5cc3f0',3.4,'#fffaf0');p.shape([[-50,-18],[-26,-44],[20,-50],[48,-22],[20,-12],[-14,-24]],'#fff',2);p.shape([[-30,24],[0,14],[36,26],[18,44],[-16,42]],'#d8f3ff',2);p.dot(-15,2,4);p.dot(13,2,4);p.line([[-10,16],[-5,13],[0,16],[5,13],[10,16]],INK,2.6)});HQ.nave=contorno(SP.nave3);
 HQ.capsula=contorno(SP.capsula);HQ.navio=contorno(HQ.navio);HQ.lua=spr(260,260,130,130,1,p=>luaPeq(p,0,0,112));HQ.rio=null}
// contorno claro, para o traço escuro aparecer no céu
const contorno=s=>({...s,con:s,f:contornaF(s.f,1)});
function contornaF(F,k){return F.map(f=>{const m=mk(f.width,f.height),q=m.getContext('2d');q.drawImage(f,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fffaf0';q.fillRect(0,0,f.width,f.height);const o=mk(f.width,f.height),c=o.getContext('2d');for(let i=0;i<14;i++)c.drawImage(m,Math.cos(i*TAU/14)*5*k,Math.sin(i*TAU/14)*5*k);c.drawImage(f,0,0);return o})}
const entre=(t,a,b)=>clamp((t-a)/(b-a),0,1),suave=x=>x*x*(3-2*x);
// no filme, os desenhos são refeitos em resolução maior, só quando aparecem
let altaC=new Map();
function alta(s,f){if(!hq||!hq.film)return s.f[f];let m=altaC.get(s);if(!m)altaC.set(s,m=[]);if(m[f])return m[f];const o=s.con||s;if(!o.fn)return m[f]=s.f[f];const q=o.w>300?(D>1&&W<700?2.6:3.4):5;let c=pintaF(o,f,q);if(s.con)c=contornaF([c],q/Q)[0];return m[f]=c}
const cola=(c,s,f,x,y,k=1,r=0,esp=1)=>{c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(k*esp,k);c.drawImage(alta(s,f%s.f.length),-s.ax,-s.ay,s.w,s.h);c.restore()};
// p: quanto a camada acompanha a câmera (longe anda menos)
const fundo=(c,n,a=1,p=0)=>{const x=(hq?.dx||0)*p;c.globalAlpha=a;c.drawImage(alta(HQ[n],0),x-110,-170,460,540);c.globalAlpha=1};
const onoma=(c,s,x,y,t,cor='#e4452c',k=1)=>{if(t<=0)return;const e=t<.18?t/.18*1.25:1+Math.max(0,.25-(t-.18)*1.5);c.save();c.translate(x,y);c.rotate(-.13);c.scale(e*k,e*k);c.font='30px "Gochi Hand",cursive';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle=INK;c.strokeText(s,0,0);c.lineWidth=4.5;c.strokeStyle='#fff';c.strokeText(s,0,0);c.fillStyle=cor;c.fillText(s,0,0);c.restore()};
const rio=(c,w,b)=>{if(w<.6)return;for(const[q,cor]of[[w+4,'#2c6fb0'],[w,'#5cc3f0'],[w*.28,'#d5f2ff']]){c.strokeStyle=cor;c.lineWidth=q;c.lineCap='round';c.beginPath();c.moveTo(150,88);c.bezierCurveTo(118,112+b,176,138,126,156);c.bezierCurveTo(98,168+b,104,186,96,212);c.stroke()}};
const fogo=(c,k,j)=>{for(const[cor,w,l]of[['#ff8a24',26,52],['#ffe45c',14,34]]){c.fillStyle=cor;c.beginPath();c.moveTo(-w/2*k,0);c.quadraticCurveTo(-w*.4*k,l*.6*k,j*2,(l+j*7)*k);c.quadraticCurveTo(w*.4*k,l*.6*k,w/2*k,0);c.fill()}};
const pula=(t,i)=>-Math.abs(Math.sin(t*4.2+i*1.1))*9;
const flutua=(c,n,t,cor,f)=>{for(let i=0;i<n;i++){const q=(t*.35+i/n)%1,[x,y,a]=f(i,q);c.globalAlpha=a;c.fillStyle=Array.isArray(cor)?cor[i%cor.length]:cor;c.beginPath();c.ellipse(x,y,2.6,2,i,0,TAU);c.fill()}c.globalAlpha=1};
const ARV=[[28,116],[62,104],[196,102],[222,122],[204,152]];
// t = segundos desde que o quadro apareceu; b = troca de traço (tremidinho)
const CAMPO=(c,t,b,s)=>{fundo(c,'campo',1,.6);if(s)fundo(c,'seco',s,.6);c.globalAlpha=1-s;cola(c,HQ.sol,b,206+(hq?.dx||0)*.6,38,1);c.globalAlpha=1;for(const[x,y,k,v]of[[20,-8,1,3],[120,-34,.8,2],[-60,-44,1.1,4],[280,-20,.9,3]]){c.globalAlpha=1-s*.7;cola(c,HQ.nuvem,0,x+t*v+(hq?.dx||0)*.7,y,k)}c.globalAlpha=1;fundo(c,'campo2',1);if(s)fundo(c,'seco2',s);rio(c,17*(1-s),Math.sin(t*2)*3)};
const FLO=[[22,176,0],[52,186,2],[214,180,4],[176,190,0],[84,150,2],[-30,190,4],[262,196,2],[120,206,0],[-60,214,2],[300,220,0]];
const CENAS=[
 (c,t,b)=>{fundo(c,'papel');const a=suave(entre(t,.3,1.6)),p=suave(entre(t,1.5,3)),x=120,y=100,r=62;
  if(p>0){c.save();c.beginPath();c.rect(0,0,x-r-6+(r*2+12)*p,200);c.clip();cola(c,SP.terra,0,x,y,.55);c.restore()}
  if(p<1){c.strokeStyle=INK;c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.arc(x,y,r,-TAU/4,-TAU/4+TAU*a);c.stroke()}
  if(t<3.5){const g=-TAU/4+TAU*a,q=entre(t,3,3.5),lx=(p>0?x-r+r*2*p:x+Math.cos(g)*r)+q*160,ly=(p>0?y+Math.sin(t*19)*r*.7:y+Math.sin(g)*r)-q*120;cola(c,HQ.lapis,0,lx,ly,1.15)}
  if(t>3)for(let i=0;i<5;i++){const g=i*TAU/5+.4,k=76+Math.sin(t*3+i)*5;giz2(c,x+Math.cos(g)*k,y+Math.sin(g)*k*.95,5+Math.sin(t*5+i)*2)}},
 (c,t,b)=>{CAMPO(c,t,b,0);ARV.forEach(([x,y],i)=>cola(c,HQ.arvore,b+i,x,y,.72+i%2*.12));for(const[x,y,k]of[[-34,130,1],[-74,140,1.15],[272,132,1],[312,144,1.2]])cola(c,HQ.arvore,b,x,y,k);
  FLO.forEach(([x,y,f],i)=>cola(c,SP.flor,f+(b+i)%2,x,y,1));
  [['explorador',66],['fazendeiro',98],['medica',150],['construtor',184]].forEach(([u,x],i)=>cola(c,SP[u],b%2,x,166+i%2*7+pula(t,i),.84));
  flutua(c,3,t,'#ff5f9f',(i,q)=>[74+i*46,112-q*34,1-q])},
 (c,t,b)=>{const s=suave(entre(t,1,4.4));CAMPO(c,t+5,b,s);
  [...ARV,[-34,130],[272,132]].forEach(([x,y],i)=>{const q=entre(t,.5+i*.5,.8+i*.5);if(q>=1)cola(c,HQ.toco,0,x,y,.9);else cola(c,HQ.arvore,b,x,y,.72+i%2*.12,q*1.4)});
  FLO.forEach(([x,y,f],i)=>{c.globalAlpha=1-entre(t,.6+i*.25,1.4+i*.25);if(c.globalAlpha>.02)cola(c,SP.flor,f+b%2,x,y,1)});c.globalAlpha=1;
  const n=Math.min(9,t*2.4|0);for(let i=0;i<n;i++)cola(c,HQ.tronco,0,100+(i%3)*24+(i/3|0)*10,178-(i/3|0)*10,.85);
  [['minerador',46,1],['explorador',80,1],['construtor',186,-1],['fazendeiro',216,-1]].forEach(([u,x,e],i)=>cola(c,SP[u],6+((t*4+i)|0)%2,x,168+i%2*8,.84,0,e))},
 (c,t,b)=>{fundo(c,'espaco',1,.8);const s=suave(entre(t,.3,2.8)),x=120,y=100+Math.sin(t*1.4)*3;cola(c,HQ.morto,0,x,y,.6);c.globalAlpha=1-s;if(s<1)cola(c,SP.terra,0,x,y,.6);c.globalAlpha=1;
  flutua(c,26,t*.8,['#4fbf57','#3b8fd9','#ffd23c','#ff9fcb'],(i,q)=>{const g=i*2.4;return[x+Math.cos(g)*(60+q*90),y+Math.sin(g)*(58+q*84),(1-q)*(1-entre(t,3.6,5.6)*.8)]})},
 (c,t,b)=>{fundo(c,'seco',1,.6);fundo(c,'seco2');for(const[x,y,k]of[[30,130,.9],[62,114,.7],[216,132,.9],[-40,150,1],[280,150,1]])cola(c,HQ.toco,0,x,y,k);
  const f=entre(t,2,2.5),h=t<2.6?0:(t-2.6)**2*42,x=128+(f>0&&h<2?Math.sin(t*70)*1.4:0);if(f>0&&h<340){c.save();c.translate(x,154-h);fogo(c,.95*f*(h?1.35:1),Math.sin(t*31));c.restore()}
  cola(c,SP.capsula0,b,x,154-h,.95);for(let i=0;i<3;i++){const q=suave(entre(t,.1+i*.4,1+i*.4));if(q<1)cola(c,SP.explorador,q>0?2+((t*9|0)%4):b%2,40+i*22+(122-40-i*22)*q,176-q*14,.82*(1-entre(q,.8,1)*.6))}
  if(f>0)flutua(c,20,t*2.4,['#fff','#e9e2d0'],(i,q)=>[128+(i%2?1:-1)*q*(46+i*4),164+Math.sin(i)*8,(1-q)*(1-entre(t,3.6,5.4))]);
  cola(c,SP.fazendeiro,b%2,196,178+(t>2.4?pula(t,0)*.6:0),.84);cola(c,SP.medica,b%2,226,182+(t>2.4?pula(t,1)*.6:0),.8)},
 (c,t,b)=>{fundo(c,'espaco',1,.85);const x=150+Math.sin(t*1.1)*6+t*5,y=70+Math.sin(t*1.7)*4;c.save();c.translate(x-16,y+4);c.rotate(1.35);c.scale(.6,.6);fogo(c,1,Math.sin(t*31));c.restore();cola(c,HQ.capsula,b,x,y,.6,1.35);flutua(c,12,t,['#fff','#ffe9a8'],(i,q)=>[x-24-q*70,y+(i%5-2)*4+q*8,(1-q)*.7]);
  const v=suave(entre(t,.7,2.6)),X=-120+v*158+Math.sin(t*1.3)*4,Y=128+Math.sin(t*2)*4;cola(c,HQ.navio,(t*3|0),X,Y,1.25,.03);for(let i=0;i<3;i++)cola(c,HQ.borracha,b+i,X-40+i*30,Y-22+Math.sin(t*7+i)*2,.42);
  if(t>1.8)flutua(c,24,t*1.3,['#ffe45c','#fff','#8fdcff','#ff9fcb'],(i,q)=>{const a=170+(i*37)%150,d=-30+(i*53)%200;return[a+(X+52-a)*q,d+(Y-6-d)*q-Math.sin(q*Math.PI)*14,1-q*.4]})},
 (c,t,b)=>{fundo(c,'espaco',1,.85);const q=suave(entre(t,0,4.4)),k=.34+q*.36;cola(c,HQ.lua,0,146,104,k);const u=suave(entre(t,.2,4)),x=-30+u*150,y=172-u*62,e=.62*(1-u*.55);c.save();c.translate(x-14*e,y+5*e);c.rotate(1.1);c.scale(e,e);fogo(c,1,Math.sin(t*31));c.restore();cola(c,HQ.capsula,b,x,y,e,1.1);flutua(c,10,t,['#fff','#ffe9a8'],(i,p)=>[x-20-p*60,y+8+p*22+(i%5-2)*3,(1-p)*.7])},
 null,
 (c,t,b)=>{fundo(c,'noite');const v=entre(t,2.6,3);cola(c,HQ.capsula,b,26,146,.7);
  [['explorador',34,164],['fazendeiro',60,172],['guarda',90,168]].forEach(([u,x,y],i)=>cola(c,SP[u],v>0&&u==='guarda'?6+((t*4|0)%2):b%2,x+(v>0?v*8:Math.sin(t*38+i)*1.1),y+(v>0?pula(t,i)*.7:0),.86));
  [[150,126,.62,.5],[214,140,.8,.25],[176,176,1,0]].forEach(([x,y,k,d],i)=>{const q=suave(entre(t,d,d+1.5));cola(c,HQ.borracha,q<1?(t*8|0):b,x+120*(1-q),y+Math.sin(t*6+i)*1.4,k,0,-1)});
  if(t>1.5)flutua(c,14,t*1.5,['#ffe45c','#ff9fcb','#8fdcff'],(i,q)=>[30+(134-30)*q,120+(i%4)*8+(168-128)*q-Math.sin(q*Math.PI)*22,1-q*.4])},
 // capítulo 2
 (c,t,b)=>{fundo(c,'espaco',1,.85);const q=suave(entre(t,0,5)),k=.6+q*.6;cola(c,HQ.azul,0,176,100,k);const T=suave(entre(t,2.2,3.2)),x=-24+q*136+T*Math.sin(t*41)*2.4,y=150-q*42+T*Math.cos(t*37)*2;c.save();c.translate(x-14,y+3);c.rotate(1.3);c.scale(.6,.6);fogo(c,1,Math.sin(t*31));c.restore();cola(c,HQ.nave,b,x,y,.5,1.3);flutua(c,10,t,['#fff','#ffe9a8'],(i,p)=>[x-20-p*60,y+(i%5-2)*4+p*8,(1-p)*.7*(1-T)]);if(T>0){c.fillStyle='#bfe6ff';c.globalAlpha=T*.28;c.fillRect(-120,-120,520,520);c.strokeStyle='#fff';c.lineCap='round';for(let i=0;i<46;i++){const X=360-((i*53+t*(230+i%4*60))%480),Y=(i*37+t*46)%320-60;c.globalAlpha=T*(.4+i%3*.2);c.lineWidth=1+i%3*.6;c.beginPath();c.moveTo(X,Y);c.lineTo(X+15+i%4*5,Y-4);c.stroke()}c.globalAlpha=1}},
 (c,t,b)=>{fundo(c,'neve',1,.6);fundo(c,'neve2');cola(c,SP.nave3,b,182,134,.8);[['explorador',46],['batedorT',84],['explorador',128]].forEach(([u,x],i)=>{const q=suave(entre(t,.3+i*.4,1.7+i*.4)),X=176+(x-176)*q,tr=q>=1?Math.sin(t*46+i)*1.3:0;cola(c,u==='batedorT'?SP.treno:SP[u],q<1?2+((t*9|0)%4):b%2,X+tr,164+i%2*9,.82,0,-1);if(q>=1)cola(c,SP['ro_'+(u==='batedorT'?'batedor':u)+'frio'],0,X+tr+(u==='batedorT'?28:0),164+i%2*9-(u==='batedorT'?38:27.5),u==='batedorT'?.66:.82)});neveHQ(c,t,40);onoma(c,'BRRR!',72,72,t-2.4,'#3b8fd9',.95)},
 (c,t,b)=>{fundo(c,'gruta');const L2=[[58,112],[122,96],[184,114]];L2.forEach(([x,y],i)=>{const a=suave(entre(t,.4+i*.7,1.2+i*.7)),f=1-suave(entre(t,4.2+i*.5,4.8+i*.5));c.globalAlpha=a;c.strokeStyle='#a8542a';c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(x-18,y+12);c.lineTo(x+18,y-2);c.moveTo(x+18,y+12);c.lineTo(x-18,y-2);c.stroke();c.globalAlpha=a*f;c.fillStyle='#ff8a24';c.beginPath();c.moveTo(x-15,y);c.quadraticCurveTo(x-20,y-24,x+Math.sin(t*9+i)*3,y-46);c.quadraticCurveTo(x+20,y-24,x+15,y);c.fill();c.fillStyle='#ffe45c';c.beginPath();c.moveTo(x-7,y);c.quadraticCurveTo(x-9,y-12,x,y-25);c.quadraticCurveTo(x+9,y-12,x+7,y);c.fill();c.globalAlpha=1;if(f<1&&f>0)flutua(c,6,t*2,'#8d96aa',(k,p)=>[x+Math.sin(k*2)*12,y-20-p*30,(1-p)*.8])});[['explorador',70],['explorador',160]].forEach(([u,x],i)=>cola(c,SP[u],6+((t*2+i|0)%2),x,176,.8,0,i?-1:1))},
 (c,t,b)=>{fundo(c,'neve',1,.6);fundo(c,'neve2');for(let i=0;i<9;i++){const a=entre(t,.2+i*.22,.5+i*.22);c.globalAlpha=a;c.fillStyle='#6f9fc0';for(const s of[-3.5,3.5]){c.beginPath();c.ellipse(24+i*15+s,172-i*4.4+(s>0?3:-2),3.2,2.2,0,0,TAU);c.fill()}}c.globalAlpha=1;const s=suave(entre(t,2.4,3.2)),e=t>5.4?suave(entre(t,5.4,5.8)):0;cola(c,SP.lanudo,0,184,152-(s-e)*24+14,1.15,0,-1);c.fillStyle='#f4fbff';c.beginPath();c.ellipse(190,300,190,118,0,0,TAU);c.fill();cola(c,HQ.monte,0,122,124,.92);if(t>2.6)onoma(c,'?',206,82,t-3,'#ff7f9c',.9);neveHQ(c,t,26)},
 // final do capítulo 2
 (c,t,b)=>{fundo(c,'aurora');auroraHQ(c,t);cola(c,SP.gigante,4+b%2,70,152,.72);for(const[x,y,k,i]of[[-14,-9,.95,0],[15,-7,.9,1],[0,-14,1.5,2]])cola(c,SP.fogo,(t*9+i|0)%3,70+x,152+y,k);cola(c,SP.explorador,b%2,128,170+pula(t,0)*.6,.8);cola(c,SP.foguista,b%2,28,176+pula(t,1)*.6,.8);const q=suave(entre(t,1.2,3.4));cola(c,SP.borrachinha,q<1?2+(t*8|0)%2:b%2,250-q*62,168+(q<1?0:pula(t,2)*.7),1.25,0,-1);if(t>3.6)onoma(c,'♥',190,96,t-3.6,'#ff5f8f',.9)},
 (c,t,b)=>{fundo(c,'papel');const q=suave(entre(t,.4,3.4));c.save();c.beginPath();c.rect(0,0,58+q*210,200);c.clip();c.strokeStyle='#3b8fd9';c.lineWidth=3;c.lineCap='round';c.setLineDash([9,8]);c.beginPath();c.moveTo(62,150);c.bezierCurveTo(96,96,120,150,150,108);c.stroke();c.setLineDash([]);for(const[x,y,k]of[[170,116,1.1],[206,128,.85],[186,84,.8],[222,92,.65]])cola(c,SP.cristal,b%2,x,y,k);c.restore();if(q<1)cola(c,HQ.lapis,0,62+q*170,118+Math.sin(t*15)*24,.6);else for(let i=0;i<5;i++)giz2(c,196+Math.cos(i*1.26)*56,98+Math.sin(i*1.26)*44,4+Math.sin(t*5+i)*2);cola(c,SP.borrachinha,b%2,40,172+pula(t,0)*.5,1.35)}
];
const neveHQ=(c,t,n)=>{n*=2;c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.85;c.beginPath();c.arc((i*47+Math.sin(t+i)*9)%400-80,(i*61+t*(16+i%4*7))%420-120,1.2+i%3*.7,0,TAU);c.fill()}c.globalAlpha=1};
const auroraHQ=(c,t)=>{for(let k=0;k<3;k++){const y=14+k*22,d=c.createLinearGradient(0,y-36,0,y+44);const q=['#57f0b0','#6fc4ff','#d58bff'][k];d.addColorStop(0,q+'00');d.addColorStop(.4,q+'bb');d.addColorStop(1,q+'00');c.globalAlpha=entre(t,0,1.4);c.fillStyle=d;c.beginPath();const f=x=>y+Math.sin(x/38+t*.8+k*1.7)*10;c.moveTo(-110,f(-110)-32);for(let x=-110;x<=350;x+=10)c.lineTo(x,f(x)-32);for(let x=350;x>=-110;x-=10)c.lineTo(x,f(x)+40);c.fill()}c.globalAlpha=1};
const giz2=(c,x,y,q)=>{c.strokeStyle='#ff8a24';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(x-q,y);c.lineTo(x+q,y);c.moveTo(x,y-q);c.lineTo(x,y+q);c.stroke()};
// só os barulhinhos de cada cena; a melodia fica com a trilha
const SOM_HQ=[()=>{for(let i=0;i<7;i++)nota(500+i*70,.09,'triangle',.018,.3+i*.19)},()=>{},()=>{for(let i=0;i<5;i++)nota(170,.09,'square',.022,.5+i*.55,90)},()=>{},()=>nota(60,2.2,'sawtooth',.045,2,130),()=>nota(180,1.3,'sawtooth',.022,1.8,720),()=>{},()=>{},()=>{},()=>{},()=>{for(let i=0;i<9;i++)nota(1500+i%2*240,.05,'square',.012,2.2+i*.09)},()=>{for(let i=0;i<3;i++)nota(196,.6,'sine',.05,4.3+i*.5,70)},()=>[1175,1318].forEach((f,i)=>nota(f,.14,'sine',.04,2.6+i*.16)),()=>{},()=>{}];
let hq=null; // {h, n: cena, t, dx, film, fim}
// câmera de cada cena: segundos, foco x/y e aproximação no começo e no fim. fim: como sai da cena
const FILMES={
 1:{T:TX_HQ,i0:0,C:[[4.8,120,100,1,120,100,1.12,'mergulha'],[4.8,92,104,1.06,140,104,1],[5.6,140,104,1,112,104,1.05],[4.6,120,100,1.35,120,100,.92],[5.4,108,112,1,128,88,.94],[5.6,84,104,.92,112,100,1],[5,120,104,.95,146,104,1.12,'mergulha']]},
 2:{T:TX_HQ2,i0:9,C:[[5,96,104,1,150,100,1.08],[5.4,140,112,1,104,118,1.08],[6.4,96,100,1,140,100,1.04],[6,80,128,1.05,164,116,1.1,'mergulha']]},
 3:{T:TX_HQ3,i0:13,C:[[7,90,112,1,150,112,1.06],[6,80,106,1,160,106,1.02]]}};
function abreHQ(fim,h=1){paused=true;sel=[];const F=FILMES[h];hq={film:1,h,F,n:-1,t:0,fim,tr:null,dx:0};document.body.classList.add('cinema');
 $('hq').innerHTML=`<canvas role="img"></canvas><p id="leg" aria-live="polite"></p><button data-h="pula" class="pula2">${tx('Pular')}</button><span class="dica">${tx('Toque para adiantar')}</span>`;$('hq').hidden=false;$('hq').classList.remove('sai');vaiCena(0)}
function vaiCena(n){const F=hq.F;hq.n=n;hq.t=0;hq.pre=0;const s=tx(F.T[n]),l=$('leg');l.innerHTML=s.split(' ').map((w,i)=>`<span style="animation-delay:${(.35+i*.07).toFixed(2)}s">${w}</span>`).join(' ');$('hq').firstChild.setAttribute('aria-label',s);SOM_HQ[F.i0+n]()}
// troca de cena: riscos de giz cobrem a tela e saem pelo outro lado
function troca(){if(hq.tr)return;const ult=hq.n>=hq.F.C.length-1,z=hq.F.C[hq.n][7];hq.tr={t:0,z:z==='mergulha',ult,cor:['#ffd23c','#e4452c','#3b8fd9','#4fbf57','#ff9fcb'][hq.n%5]};nota(260,.35,'triangle',.02,0,700)}
function risca(c,w,h,p,cor){const n=7,a=h/n*1.9;c.save();c.lineCap=c.lineJoin='round';for(const[q,e]of[[cor,1],[mix(cor,.16),.4],[mix(cor,-.14),.07]]){c.strokeStyle=q;c.lineWidth=a*e;c.beginPath();c.moveTo(-a,-a*.3);let len=0,x=-a,y=-a*.3;for(let i=0;i<=n;i++){const X=i%2?-a:w+a,Y=(i+.55)*h/n;c.lineTo(X,Y);len+=Math.hypot(X-x,Y-y);x=X;y=Y}
  const i0=p<.5?0:(p-.5)*2*len,i1=p<.5?p*2*len:len;c.setLineDash([Math.max(1,i1-i0),len*3]);c.lineDashOffset=-i0;c.stroke()}c.restore()}
function passaHQ(dt,now){const cv2=$('hq').querySelector('canvas');if(!cv2)return;const w=innerWidth,h=innerHeight,d=Math.min(D,1.75);if(cv2.width!==Math.round(w*d)||cv2.height!==Math.round(h*d)){cv2.width=Math.round(w*d);cv2.height=Math.round(h*d)}
 const c=cv2.getContext('2d'),b=calm?0:now/230|0;hq.t+=dt;if(hq.so){const k=Math.max(w/250,h/330)*d;c.setTransform(k,0,0,k,w*d/2-122*k,h*d*(w>h?.62:.7)-120*k);return CENAS[8](c,calm?4:hq.t,b)}
 const F=hq.F,C=F.C[hq.n],r=hq.tr;if(r){r.t+=dt;if(!r.meio&&r.t>=.42){r.meio=1;if(r.ult)return fechaHQ();vaiCena(hq.n+1);return passaHQ(0,now)}if(r.t>=.84)hq.tr=null}else if(hq.t>C[0])troca();
 const q=suave(entre(hq.t,0,C[0]+.4)),pe=h>w,fx=C[1]+(C[4]-C[1])*q,fy=C[2]+(C[5]-C[2])*q;let z=C[3]+(C[6]-C[3])*q;if(hq.tr?.z&&!hq.tr.meio)z*=1+(hq.tr.t/.42)**2*1.6;
 const k=(pe?Math.max(w/186,h/430):Math.max(h/196,w/400))*z*d;hq.dx=calm?0:fx-120;c.setTransform(k,0,0,k,w*d/2-fx*k,h*d*(pe?.42:.47)-fy*k);CENAS[F.i0+hq.n](c,hq.t,b);
 c.setTransform(d,0,0,d,0,0);const s=c.createLinearGradient(0,h*(pe?.6:.62),0,h);s.addColorStop(0,'#0d143a00');s.addColorStop(1,'#0d143aee');c.fillStyle=s;c.fillRect(0,h*.55,w,h*.45);
 if(hq.tr)risca(c,w,h,hq.tr.t/.84,hq.tr.cor);
 // deixa a próxima cena pronta, para não engasgar na troca
 if(!hq.pre&&hq.t>1.6&&!hq.tr&&hq.n<F.C.length-1){hq.pre=1;const m=mk(8,8).getContext('2d'),f=CENAS[F.i0+hq.n+1];for(const a of[0,2.5])f(m,a,0)}}
// um toque completa a frase; o seguinte passa de cena
function adianta(){if(!hq||hq.so||hq.tr)return;const l=$('leg');if(hq.t<1.4&&!l.classList.contains('ja')){l.classList.add('ja');return}sfx('tap');l.classList.remove('ja');troca()}
// primeira invasão: uma cena só, com os bonecos falando
function abreAlerta(){paused=true;sheet=0;place=null;hq={so:1,film:1,t:0,dx:0,fim(){const c=S.b.find(b=>b.t==='capsula');foco(c);dock()}};document.body.classList.add('cinema');
 $('hq').innerHTML=`<canvas aria-hidden="true"></canvas><div class="baloes"><p>${tx('Oh, não! As Borrachas estão aqui!')}</p><p>${tx('Desta vez, não vão acabar com as nossas riquezas!')}</p></div><button data-h="pula" class="go paper defende">${tx('Defender a Lua!')}</button>`;
 $('hq').hidden=false;$('hq').classList.remove('sai');nota(180,1.2,'sawtooth',.03,1,640)}
function fechaHQ(pulou){const f=hq.fim;hq=null;altaC=new Map();document.body.classList.remove('cinema');const e=$('hq');e.classList.add('sai');setTimeout(()=>{if(!hq){e.hidden=true;e.innerHTML=''}},calm?0:420);paused=false;f&&f(pulou)}
$('hq').addEventListener('click',e=>{if(!hq)return;wake();if(e.target.closest('[data-h]')?.dataset.h==='pula')return fechaHQ(1);adianta()});
addEventListener('keydown',e=>{if(!hq)return;if(e.key==='Escape'){e.preventDefault();fechaHQ(1)}else if([' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();hq.so?fechaHQ():adianta()}});
