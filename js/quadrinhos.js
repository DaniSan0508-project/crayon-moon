/* ---------- quadrinhos: abertura animada do capítulo 1 ---------- */
// Cada cena é desenhada num palco de 240 x 200. O essencial fica entre y=30 e y=170,
// porque o quadro corta em cima e embaixo conforme a tela.
const TX_HQ=[
 'Era uma vez um planeta desenhado com muito carinho.',
 'Ele tinha plantas, água e riquezas para todo mundo.',
 'Mas os próprios bonecos usaram demais. Mais plantas, mais água, mais tudo.',
 'O planeta foi perdendo a cor, até virar quase só um rascunho.',
 'Três exploradores partiram em busca de novos recursos. E prometeram: desta vez, vamos cuidar.',
 'Só que não foram sozinhos. As Borrachas, rabiscos que só querem sugar as riquezas, foram atrás.',
 'Depois de muitas estrelas, apareceu uma Lua. Ela também parecia desenhada.',
 'Alguém já tinha passado por ali e deixado um caderno. É aqui que a sua história começa.'];
const HQ={};
function artesHQ(){
 const cena=(n,fn)=>HQ[n]=spr(240,200,0,0,1,fn),estrelas=p=>{for(let i=0;i<46;i++)p.dot(sr()*240,sr()*200,.7+sr()*1.5,'#ffe9a8')};
 cena('papel',p=>{p.c.fillStyle='#fffaf0';p.c.fillRect(0,0,240,200);for(let i=1;i<11;i++)p.line(L(-2,i*19,242,i*19),'#d5e4f5',1.3);p.line(L(22,-2,22,202),'#ff9fa8',1.4)});
 cena('campo',p=>{p.fill(p.rect(-6,-6,252,212),'#aee3fa');p.fill([[-10,96],[50,72],[110,92],[180,68],[250,90],[250,210],[-10,210]],'#8fd879');p.fill([[-10,128],[70,112],[150,124],[250,108],[250,210],[-10,210]],'#6cc45c');p.line([[-6,96],[50,73],[110,92],[180,69],[246,89]],'#3f8f45',2.4);for(const[x,y]of[[60,44],[176,38]])p.shape([[x-18,y],[x-10,y-9],[x,y-12],[x+11,y-8],[x+19,y],[x,y+5]],'#ffffff',2,'#7fbfe0')});
 cena('seco',p=>{p.fill(p.rect(-6,-6,252,212),'#ded6c3');p.fill([[-10,96],[50,72],[110,92],[180,68],[250,90],[250,210],[-10,210]],'#cbbd9b');p.fill([[-10,128],[70,112],[150,124],[250,108],[250,210],[-10,210]],'#bba981');p.line([[-6,96],[50,73],[110,92],[180,69],[246,89]],'#8d7c58',2.4);for(const[x,y]of[[40,150],[112,140],[188,156],[80,178],[160,182]])p.line([[x-14,y],[x-4,y+4],[x+4,y-3],[x+15,y+3]],'#8d7c58',1.8)});
 cena('espaco',p=>{p.fill(p.rect(-6,-6,252,212),'#182258');estrelas(p)});
 cena('noite',p=>{p.fill(p.rect(-6,-6,252,212),'#182258');estrelas(p);p.fill([[-10,132],[60,118],[150,128],[250,114],[250,210],[-10,210]],'#6d7490');p.line([[-6,132],[60,119],[150,128],[246,115]],'#a9aec4',2.6);p.shape(p.oval(188,156,24,9),'#555c7a',2);p.shape(p.oval(28,172,17,7),'#555c7a',2);p.line([[96,166],[88,156],[92,149],[99,153],[106,149],[110,156],[96,166]],'#c9cddb',2)});
 HQ.sol=spr(70,70,35,35,2,(p,f)=>{p.shape(p.oval(0,0,16),'#ffd23c');for(let i=0;i<9;i++){const a=i*TAU/9+f*.12;p.line(L(Math.cos(a)*21,Math.sin(a)*21,Math.cos(a)*29,Math.sin(a)*29),'#ff8a24',3)}p.dot(-5,-2,1.8);p.dot(5,-2,1.8);p.line([[-5,4],[0,7],[5,4]],INK,1.7)});
 HQ.arvore=spr(60,80,30,74,2,(p,f)=>{p.shape(p.poly([-5,0],[-3,-28],[4,-28],[6,0]),'#8a5230',2.2);const s=f?1:-1;p.shape([[-22+s,-32],[-24+s,-48],[-12+s,-62],[4+s,-68],[18+s,-58],[25+s,-44],[20+s,-30],[0,-25]],'#3fae52',2.4);for(const[x,y]of[[-10,-44],[8,-52],[10,-36]])p.shape(p.oval(x+s,y,3.6),'#e4452c',1.4)});
 HQ.toco=spr(40,30,20,24,1,p=>{p.shape(p.poly([-9,2],[-7,-11],[8,-11],[10,2]),'#8a5230',2.2);p.shape(p.oval(0,-11,8,3.6),'#d9a873',1.8);p.line(p.oval(0,-11,4,1.8),'#8a5230',1.2,1)});
 HQ.tronco=spr(44,24,22,18,1,p=>{p.shape(p.rect(-18,-9,34,10),'#a86a3c',2);p.shape(p.oval(16,-4,4,5.4),'#d9a873',1.6)});
 HQ.lapis=spr(80,80,6,74,1,p=>{p.shape(p.poly([12,-22],[52,-66],[64,-56],[24,-10]),'#e4452c',2.4);p.shape(p.poly([0,0],[12,-22],[24,-10]),'#ffd9b0',2.2);p.shape(p.poly([0,0],[4,-8],[9,-4]),'#e4452c',1.6)});
 HQ.morto=spr(260,260,130,130,1,p=>{p.shape(p.oval(0,0,112),'#c9c5bb',4,'#77747a');p.shape([[-70,-50],[-30,-85],[10,-70],[0,-40],[-25,-25],[-20,10],[-50,0]],'#b3ab98',3,'#77747a');p.shape([[20,-10],[60,-30],[85,10],[60,60],[35,70],[30,30]],'#b3ab98',3,'#77747a');p.shape([[-50,40],[-15,35],[0,70],[-30,90]],'#b3ab98',3,'#77747a');for(const[x,y]of[[-70,20],[50,-66],[70,46],[-4,-92]])p.line([[x-14,y-6],[x-3,y+3],[x+3,y-5],[x+13,y+8]],'#77747a',3);p.dot(-16,8,7);p.dot(24,8,7);p.line([[-14,46],[4,36],[24,46]],INK,5);p.shape([[-20,20],[-25,30],[-19,35],[-14,30]],'#8fd3f5',2)});
 // borracha: rabisco guloso com canudo
 HQ.borracha=spr(110,86,50,76,4,arteBorracha);
 HQ.navio=spr(150,80,75,50,2,(p,f)=>{p.shape(p.poly([-60,16],[-46,-22],[48,-22],[34,16]),'#ff9fb8',2.8);p.shape(p.poly([-60,16],[-53,-4],[-8,-4],[-14,16]),'#5b83ea',2.4);p.shape(p.poly([14,-14],[36,-8],[33,2],[16,-1]),'#ffffff',2);p.dot(27,-5,3.6,f?'#ff2a1a':'#c42410');p.line(L(10,-18,38,-11),INK,3.2);p.shape(p.poly([-60,-2],[-72,4],[-60,11]),'#8d96aa',2)});
 HQ.capsula=contorno(SP.capsula);HQ.navio=contorno(HQ.navio)}
// contorno claro, para o traço escuro aparecer no céu
function contorno(s){return{...s,f:s.f.map(f=>{const m=mk(f.width,f.height),q=m.getContext('2d');q.drawImage(f,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fffaf0';q.fillRect(0,0,f.width,f.height);const o=mk(f.width,f.height),c=o.getContext('2d');for(let i=0;i<14;i++)c.drawImage(m,Math.cos(i*TAU/14)*5,Math.sin(i*TAU/14)*5);c.drawImage(f,0,0);return o})}}
const entre=(t,a,b)=>clamp((t-a)/(b-a),0,1),suave=x=>x*x*(3-2*x);
const cola=(c,s,f,x,y,k=1,r=0,esp=1)=>{c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(k*esp,k);c.drawImage(s.f[f%s.f.length],-s.ax,-s.ay,s.w,s.h);c.restore()};
const fundo=(c,n,a=1)=>{c.globalAlpha=a;c.drawImage(HQ[n].f[0],0,0,240,200);c.globalAlpha=1};
const onoma=(c,s,x,y,t,cor='#e4452c',k=1)=>{if(t<=0)return;const e=t<.18?t/.18*1.25:1+Math.max(0,.25-(t-.18)*1.5);c.save();c.translate(x,y);c.rotate(-.13);c.scale(e*k,e*k);c.font='30px "Gochi Hand",cursive';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle=INK;c.strokeText(s,0,0);c.lineWidth=4.5;c.strokeStyle='#fff';c.strokeText(s,0,0);c.fillStyle=cor;c.fillText(s,0,0);c.restore()};
const rio=(c,w,b)=>{if(w<.6)return;for(const[q,cor]of[[w+4,'#2c6fb0'],[w,'#5cc3f0'],[w*.28,'#d5f2ff']]){c.strokeStyle=cor;c.lineWidth=q;c.lineCap='round';c.beginPath();c.moveTo(150,88);c.bezierCurveTo(118,112+b,176,138,126,156);c.bezierCurveTo(98,168+b,104,186,96,212);c.stroke()}};
const fogo=(c,k,j)=>{for(const[cor,w,l]of[['#ff8a24',26,52],['#ffe45c',14,34]]){c.fillStyle=cor;c.beginPath();c.moveTo(-w/2*k,0);c.quadraticCurveTo(-w*.4*k,l*.6*k,j*2,(l+j*7)*k);c.quadraticCurveTo(w*.4*k,l*.6*k,w/2*k,0);c.fill()}};
const pula=(t,i)=>-Math.abs(Math.sin(t*4.2+i*1.1))*9;
const flutua=(c,n,t,cor,f)=>{for(let i=0;i<n;i++){const q=(t*.35+i/n)%1,[x,y,a]=f(i,q);c.globalAlpha=a;c.fillStyle=Array.isArray(cor)?cor[i%cor.length]:cor;c.beginPath();c.ellipse(x,y,2.6,2,i,0,TAU);c.fill()}c.globalAlpha=1};
const ARV=[[28,116],[62,104],[196,102],[222,122],[204,152]];
// t = segundos desde que o quadro apareceu; b = troca de traço (tremidinho)
const CENAS=[
 (c,t,b)=>{fundo(c,'papel');const a=suave(entre(t,.2,1.7)),p=suave(entre(t,1.8,3.6)),x=122,y=100,r=62;
  if(p>0){c.save();c.beginPath();c.rect(0,0,x-r-6+(r*2+12)*p,200);c.clip();cola(c,SP.terra,0,x,y,.55);c.restore()}
  if(p<1){c.strokeStyle=INK;c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.arc(x,y,r,-TAU/4,-TAU/4+TAU*a);c.stroke()}
  if(t<4){const g=-TAU/4+TAU*a,lx=p>0?x-r+r*2*p:x+Math.cos(g)*r,ly=p>0?y+Math.sin(t*17)*r*.7:y+Math.sin(g)*r;cola(c,HQ.lapis,0,lx,ly,.95+entre(t,3.6,4)*1.5)}
  if(t>3.7)for(let i=0;i<5;i++){const g=i*TAU/5+.4,k=74+Math.sin(t*3+i)*5;giz2(c,x+Math.cos(g)*k,y+Math.sin(g)*k*.95,5+Math.sin(t*5+i)*2)}},
 (c,t,b)=>{fundo(c,'campo');cola(c,HQ.sol,b,206,44,.9);rio(c,17,Math.sin(t*2)*3);ARV.forEach(([x,y],i)=>cola(c,HQ.arvore,b+i,x,y,.72+i%2*.12));
  [[22,166,0],[52,178,2],[214,176,4],[176,184,0],[84,132,2]].forEach(([x,y,f],i)=>cola(c,SP.flor,f+(b+i)%2,x,y,1));
  [['explorador',70],['fazendeiro',100],['medica',148],['construtor',180]].forEach(([u,x],i)=>cola(c,SP[u],b%2,x,162+i%2*6+pula(t,i),.78));
  flutua(c,3,t,'#ff5f9f',(i,q)=>[76+i*46,112-q*34,1-q])},
 (c,t,b)=>{const s=suave(entre(t,1.4,5));fundo(c,'campo');fundo(c,'seco',s);rio(c,17*(1-s),Math.sin(t*2)*3);
  ARV.forEach(([x,y],i)=>{const q=entre(t,.9+i*.75,1.2+i*.75);if(q>=1)cola(c,HQ.toco,0,x,y,.9);else cola(c,HQ.arvore,b,x,y,.72+i%2*.12,q*1.4)});
  const n=Math.min(9,t*2|0);for(let i=0;i<n;i++)cola(c,HQ.tronco,0,100+(i%3)*24+(i/3|0)*10,176-(i/3|0)*10,.85);
  [['minerador',46,1],['explorador',80,1],['construtor',186,-1],['fazendeiro',216,-1]].forEach(([u,x,e],i)=>cola(c,SP[u],6+((t*4+i)|0)%2,x,166+i%2*8,.78,0,e));
  onoma(c,'TOC!',54,86,t-.9,'#ff8a24',.8);onoma(c,'TOC!',182,72,t-2.2,'#e4452c',.9);onoma(c,'GLUB!',124,130,t-3.4,'#3b8fd9',.8)},
 (c,t,b)=>{fundo(c,'espaco');const s=suave(entre(t,.8,3.6)),x=120,y=100+Math.sin(t*1.4)*3,tr=t<3.6&&t>.8?Math.sin(t*50)*1.2:0;cola(c,HQ.morto,0,x+tr,y,.58);c.globalAlpha=1-s;cola(c,SP.terra,0,x+tr,y,.58);c.globalAlpha=1;
  if(s>0)flutua(c,22,t,['#4fbf57','#3b8fd9','#ffd23c','#ff9fcb'],(i,q)=>{const g=i*2.4;return[x+Math.cos(g)*(58+q*62),y+Math.sin(g)*(56+q*54),(1-q)*(1-entre(t,5,8)*.6)]})},
 (c,t,b)=>{fundo(c,'seco');cola(c,HQ.toco,0,30,120,.9);cola(c,HQ.toco,0,62,106,.7);cola(c,HQ.toco,0,216,124,.9);
  const f=entre(t,2.8,3.4),h=t<3.6?0:(t-3.6)**2*26,x=128+(f>0&&h<2?Math.sin(t*70)*1.4:0);if(f>0&&h<260){c.save();c.translate(x,150-h);fogo(c,.8*f,Math.sin(t*31));c.restore()}
  cola(c,SP.capsula,b,x,150-h,.86);for(let i=0;i<3;i++){const q=suave(entre(t,.7+i*.5,1.7+i*.5));if(q<1)cola(c,SP.explorador,q>0?2+((t*9|0)%4):b%2,40+i*22+(122-40-i*22)*q,172-q*14,.76*(1-entre(q,.8,1)*.6))}
  if(f>0)flutua(c,16,t*2.4,['#fff','#e9e2d0'],(i,q)=>[128+(i%2?1:-1)*q*(40+i*4),160+Math.sin(i)*8,(1-q)*(1-entre(t,5,7))]);
  cola(c,SP.fazendeiro,b%2,196,172+(t>3.4?pula(t,0)*.6:0),.76);cola(c,SP.medica,b%2,222,176+(t>3.4?pula(t,1)*.6:0),.72);if(h>200){const q=entre(h,200,520),y=74-q*34;for(let i=0;i<6;i++){c.globalAlpha=.8-i*.12;c.fillStyle='#fff';c.beginPath();c.arc(156-i*3.4-q*4,y+9+i*6,2+i*.5,0,TAU);c.fill()}c.globalAlpha=1;cola(c,SP.capsula,b,158,y+8,.24-q*.08,.25)}onoma(c,'VRUUUM!',82,70,t-3.5,'#ff8a24',.85)},
 (c,t,b)=>{fundo(c,'seco');const e=suave(entre(t,0,1.4)),su=entre(t,1.6,4.4);
  [[176,150,0],[206,168,2],[150,178,4]].forEach(([x,y,f],i)=>{const q=entre(su,i*.25,.35+i*.3);c.globalAlpha=1-q*.92;cola(c,SP.flor,f+b%2,x,y,1.25);c.globalAlpha=1});cola(c,HQ.arvore,b,216,124,.8);
  [[-6,112,.62,.6],[34,140,.95,.25],[2,182,.8,0]].forEach(([x,y,k,d],i)=>{const q=suave(entre(t,d,d+1.4));cola(c,HQ.borracha,q<1?(t*8|0):b,x-70*(1-q)+42,y+(q<1?0:Math.sin(t*6+i)*1.4),k)});
  if(t>1.5)flutua(c,30,t*1.7,['#4fbf57','#ff9fcb','#8fdcff','#ffe45c'],(i,q)=>{const a=[176,206,150,214][i%4],d=[146,162,174,92][i%4],m=i%3,X=[74,118,80][m],Y=[106,130,174][m];return[a+(X-a)*q,d+(Y-d)*q-Math.sin(q*Math.PI)*18,(1-q*.5)*(1-entre(t,7,10)*.5)]});
  onoma(c,'SLUUURP!',150,66,t-1.8,'#ff5f8f',.95)},
 (c,t,b)=>{fundo(c,'espaco');const q=suave(entre(t,0,4.6));c.save();c.translate(186,112);const k=.5+q*.5;c.scale(k,k);c.drawImage(HQ.lua.f[0],-70,-70,140,140);c.restore();
  const x=-30+q*150,y=136-q*44;c.save();c.translate(x,y);c.rotate(1.35);c.scale(.55,.55);c.save();c.translate(0,2);fogo(c,1,Math.sin(t*31));c.restore();c.restore();cola(c,HQ.capsula,b,x,y,.55,1.35);
  const v=entre(t,2.6,5);if(v>0)cola(c,HQ.navio,(t*3|0),-60+suave(v)*98,58+Math.sin(t*2)*3,.62,.08);onoma(c,'!',188,46,t-4.4,'#e4452c',1.1)},
 (c,t,b)=>{fundo(c,'noite');for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;c.globalAlpha=1-q;c.strokeStyle='#ffe45c';c.lineWidth=2.6;c.beginPath();c.ellipse(186,112,10+q*58,(10+q*58)*.62,0,0,TAU);c.stroke()}c.globalAlpha=1;
  c.globalAlpha=.9;c.drawImage(LUZ.quente,126,62,120,100);c.globalAlpha=1;cola(c,SP.pagina,b%2,186,118+Math.sin(t*2)*4,1.15);cola(c,HQ.capsula,b,42,146,.72);
  for(let i=0;i<3;i++){const q=suave(entre(t,.6+i*.35,2.4+i*.35));cola(c,SP.explorador,q>0&&q<1?2+((t*9|0)%4):b%2,56+q*(70-i*22),166+i*7,.74)}onoma(c,'?',132,96,t-2.8,'#ffe45c',.9)},
 (c,t,b)=>{fundo(c,'noite');const v=entre(t,2.6,3);cola(c,HQ.capsula,b,26,136,.62);
  [['explorador',34,164],['fazendeiro',60,172],['guarda',90,168]].forEach(([u,x,y],i)=>cola(c,SP[u],v>0&&u==='guarda'?6+((t*4|0)%2):b%2,x+(v>0?v*8:Math.sin(t*38+i)*1.1),y+(v>0?pula(t,i)*.7:0),.86));
  [[150,126,.62,.5],[214,140,.8,.25],[176,176,1,0]].forEach(([x,y,k,d],i)=>{const q=suave(entre(t,d,d+1.5));cola(c,HQ.borracha,q<1?(t*8|0):b,x+120*(1-q),y+Math.sin(t*6+i)*1.4,k,0,-1)});
  if(t>1.5)flutua(c,14,t*1.5,['#ffe45c','#ff9fcb','#8fdcff'],(i,q)=>[30+(134-30)*q,120+(i%4)*8+(168-128)*q-Math.sin(q*Math.PI)*22,1-q*.4])}
];
const giz2=(c,x,y,q)=>{c.strokeStyle='#ff8a24';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(x-q,y);c.lineTo(x+q,y);c.moveTo(x,y-q);c.lineTo(x,y+q);c.stroke()};
const SOM_HQ=[()=>{for(let i=0;i<5;i++)nota(500+i*90,.1,'triangle',.025,.3+i*.28)},()=>sfx('done'),()=>{for(let i=0;i<4;i++)nota(170,.09,'square',.025,.9+i*.75,90)},()=>[392,330,262].forEach((f,i)=>nota(f,.7,'sine',.05,1+i*.7)),()=>nota(60,1.8,'sawtooth',.045,2.8,130),()=>nota(180,1.3,'sawtooth',.03,1.8,720),()=>[523,659,880].forEach((f,i)=>nota(f,.6,'sine',.035,.4+i*.4)),()=>[659,784,988].forEach((f,i)=>nota(f,.8,'sine',.04,.8+i*.3))];
let hq=null; // {pag, quadros:[{i,cv,t}], fim}
function abreHQ(fim){paused=true;hq={pag:0,q:[],fim};HQ.lua??=spr(140,140,70,70,1,p=>luaPeq(p,0,0,60));$('hq').hidden=false;paginaHQ(0)}
function paginaHQ(n){hq.pag=n;hq.q=[];hq.esp=0;const ult=n===TX_HQ.length/2-1;
 $('hq').innerHTML=`<div class="folhas">${[0,1].map(k=>`<figure class="${k?'depois':'ja'}"><canvas role="img" aria-label="${tx(TX_HQ[n*2+k])}"></canvas><figcaption>${tx(TX_HQ[n*2+k])}</figcaption></figure>`).join('')}</div><div class="passa"><button data-h="pula" class="pula2">${tx('Pular')}</button><span class="pts">${[0,1,2,3].map(i=>`<i class="${i===n?'on':''}"></i>`).join('')}</span><button data-h="vai" class="go paper">${tx(ult?'Começar':'Próximo')}</button></div>`;
 mostraQuadro(0)}
function mostraQuadro(k){const f=$('hq').querySelectorAll('figure')[k];f.className='ja';hq.q.push({i:hq.pag*2+k,cv:f.firstChild,t:0});SOM_HQ[hq.pag*2+k]()}
function passaHQ(dt,now){if((hq.esp+=dt)>4.6&&hq.q.length<2&&!hq.so)mostraQuadro(1);musica(dt);const b=calm?0:now/230|0;
 for(const q of hq.q){q.t+=dt;const w=q.cv.clientWidth,h=q.cv.clientHeight;if(!w)continue;const W2=Math.round(w*D),H2=Math.round(h*D);if(q.cv.width!==W2||q.cv.height!==H2){q.cv.width=W2;q.cv.height=H2}
  const c=q.cv.getContext('2d'),k=Math.max(W2/240,H2/200);c.setTransform(k,0,0,k,(W2-240*k)/2,(H2-200*k)/2);CENAS[q.i](c,calm?2.6:q.t,b)}}
// primeira invasão: um quadrão só, com os bonecos falando
function abreAlerta(){paused=true;sheet=0;place=null;hq={pag:0,q:[],esp:0,so:1,fim(){const c=S.b.find(b=>b.t==='capsula');foco(c);dock()}};
 $('hq').innerHTML=`<div class="alerta"><figure><div class="baloes"><p>${tx('Oh, não! As Borrachas estão aqui!')}</p><p>${tx('Desta vez, não vão acabar com as nossas riquezas!')}</p></div><canvas aria-hidden="true"></canvas></figure><button data-h="pula" class="go paper">${tx('Defender a Lua!')}</button></div>`;
 $('hq').hidden=false;hq.q.push({i:8,cv:$('hq').querySelector('canvas'),t:0});sfx('alarm');nota(180,1.2,'sawtooth',.03,1,640)}
function fechaHQ(){const f=hq.fim;hq=null;$('hq').hidden=true;$('hq').innerHTML='';paused=false;f&&f()}
$('hq').addEventListener('click',e=>{if(!hq)return;wake();const a=e.target.closest('[data-h]')?.dataset.h;if(a==='pula')return fechaHQ();if(hq.so)return;
 if(hq.q.length<2){sfx('tap');return mostraQuadro(1)}if(!a&&hq.esp<1.2)return;if(hq.pag<TX_HQ.length/2-1){sfx('tap');paginaHQ(hq.pag+1)}else if(a)fechaHQ()});
