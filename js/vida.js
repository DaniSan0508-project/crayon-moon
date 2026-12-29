/* ---------- vida dos bonecos: nome, humor, conversa e fogueira ---------- */
const NOMES='Nino Bia Tuca Lila Zeca Mimi Duda Pipo Nana Teco Juca Lulu Cacau Kiko Flora Gil Maya Dodo Rafa Luz Tom Olga Pingo Sol Caju Milo Iris Bento Lola Guto Mel Ravi Cora Tito Zoe Davi Pipa Noa Jade Lino Amora Ivo Kika Theo Dora Rui Suri Gael Mina Vivi Nico Lia Xande Bela Joca Rosa'.split(' ');
const nomeLivre=()=>{const u=new Set(S.u.map(u=>u.nome)),l=NOMES.filter(n=>!u.has(n));return l.length?l[Math.random()*l.length|0]:NOMES[Math.random()*NOMES.length|0]+' '+(2+(Math.random()*8|0))};
const rec=n=>n.t==='fruta'?'comida':n.t; // o que cada coisa do mapa rende
const LUG=8;
const DIZ={
 flor:['Que flor linda!','O chão está fofinho!','Cheirinho de giz novo!','Gostei das cores!'],
 sono:['Que soninho...','Preciso descansar.','Ai, meus pés!'],
 medo:['Socorro!','Uma Borracha!','Xô, Borracha!'],
  urso:['Socorro!','Um urso!','Corre, corre!'],
 pouco:['Está acabando!','Só tem um restinho.'],
 toa:['O que eu faço agora?','Estou aqui!','La la la...'],
 lida:['Vamos lá!','Quase cheio!','Um, dois, já!'],
 longe:['O que tem ali?','Quanta estrela!','Vou só mais um pouco!'],
 forte:['Por aqui, ninguém passa!','Estou de olho.'],
 ferida:['Coitadinho do chão.','Vamos plantar aqui?'],
 frio:['Brrr!','Que friiio!','Meus dedinhos!','Cadê o fogo?'],
 fogo:['Que quentinho!','Conta uma história?','Lembra do nosso planeta?','Mais uma música!']};
const PAPO=[['Será que o Beto passou por aqui?','Aposto que sim!'],['Viu aquela estrela?','Vi! Parecia de giz.'],['Desta vez, vamos cuidar.','Prometido!'],['Quem será que desenhou a Lua?','Alguém com um giz enorme!'],['Você ronca, sabia?','Eu não ronco!'],['Quer ser meu amigo?','Já sou!']];
let falas=[],calado=new Map(),tPapo=4;
const fala=(u,s,d=2.8)=>{falas=falas.filter(f=>f.u!==u);falas.push({u,s:tx(s),l:d,m:d});if(falas.length>3)falas.shift();calado.set(u.id,S.t+14)};
const naTela=u=>Math.abs(u.x-cam.x)<W/2/cam.z-30&&Math.abs(u.y-cam.y)<H/2/cam.z-90,um=a=>a[Math.random()*a.length|0];
const trabalhador=u=>!U[u.t].war&&u.t!=='batedor'&&u.t!=='borrachinha';
const noFogo=f=>S.u.filter(u=>u.st==='fogo'&&u.tg===f.id);
function vaiFogo(u,volta,max=1e9){const f=perto(u,S.b,b=>b.t==='fogueira'&&b.done&&noFogo(b).length<LUG,max);if(!f)return false;const usados=new Set(noFogo(f).map(q=>q.lug));let l=0;while(usados.has(l))l++;setU(u,'fogo',f.id);u.lug=l;u.dep=volta||0;u.sen=0;return true}
function descansa(u,o,dt,sp){if(!o)return setU(u,'idle');const a=u.lug*TAU/LUG+.4;if(!anda(u,o.x+Math.cos(a)*68,o.y+8+Math.sin(a)*(Math.sin(a)>0?46:34),5,dt,sp,o.id)){u.sen=0;return}
 u.sen=1;u.face=o.x>u.x?1:-1;u.en=Math.min(100,u.en+6*dt);u.hp=Math.min(maxhp(u),u.hp+1.5*dt);
 if(u.dep&&u.en>94){const d=by[u.dep];u.dep=0;if(d&&!d.seca&&(d.k==='n'||naFazenda(d)<2))colher(u,d)}}
// tocar na fogueira com gente escolhida manda descansar ali; se lotar, vão para outra
function mandaFogo(q,b){for(const u of q){const us=new Set(noFogo(b).filter(v=>v!==u).map(v=>v.lug));let l=0;while(us.has(l))l++;if(l<LUG){setU(u,'fogo',b.id);u.lug=l;u.sen=0}else if(!vaiFogo(u,0))setU(u,'idle')}}
// roda duas vezes por segundo
function vive(dt){
 const bravas=S.e.filter(e=>!e.zz&&!e.tr);
 for(const u of S.u){const lida=u.st==='gather'||u.st==='ret'||u.st==='build';u.en=clamp(u.en+(lida?(u.fr&&longa()?-.7:-.22):u.st==='fogo'?0:.5)*dt,0,100);
  const m=!U[u.t].war&&bravas.some(e=>dist(e,u)<130);if(m&&!u.med&&naTela(u)&&(calado.get(u.id)||0)<S.t+8)fala(u,um(neve2()?DIZ.urso:DIZ.medo),2);u.med=m?1:0;
  if(!trabalhador(u))continue;
  // cansou: entrega o que carrega, descansa na fogueira e volta sozinho para o mesmo lugar
  if(u.en<20&&u.st==='gather'&&!u.hv&&u.carry<1)vaiFogo(u,u.tg);
  if(u.st==='idle'&&!(u.hold>0)&&!u.fica&&!sel.includes(u)&&!alt(u.x,u.y)){u.oc=(u.oc||0)+dt;if(u.oc>5){u.oc=0;vaiFogo(u,0,700)}}else u.oc=0}
 // obra parada: quem estiver livre por perto termina
 for(const b of S.b)if(!b.done&&!B[b.t].foe&&!(S.fin&&b.t==='fogueira')){if(S.u.some(u=>!u.gel&&u.st==='build'&&u.tg===b.id)){b.so=0;continue}b.so=(b.so||0)+dt;if(b.so>3){const u=perto(b,S.u,u=>!u.gel&&U[u.t].build&&!sel.includes(u)&&!u.fica&&!(u.hold>0)&&(u.st==='idle'||(u.st==='fogo'&&!u.dep)));if(u)setU(u,'build',b.id)}}
 // cantoria: três ou mais em volta do fogo
 for(const f of S.b)if(f.t==='fogueira'&&f.done){const r=noFogo(f).filter(u=>u.sen);f.canta=r.length>2;if(f.canta&&Math.random()<.45){const u=um(r);fx.push({k:'t',x:u.x+rnd(-8,8),y:u.y-52,s:'\u266a',c:um(['#e4452c','#3b8fd9','#2f9e4f','#9a63d6']),l:1.5,m:1.5});if(vis2(f))nota(um([392,440,523,587,659]),.4,'sine',.02)}}
 if(guiando()||(tPapo-=dt)>0)return;tPapo=rnd(3.2,6.5);
 const c=S.u.filter(u=>naTela(u)&&(calado.get(u.id)||0)<S.t&&!u.med);if(!c.length)return;const u=um(c),par=perto(u,c,q=>q!==u&&Math.abs(q.x-u.x)>26,95);
 if(par&&Math.random()<.45){const p=um(PAPO);fala(u,p[0],3);const v=S;setTimeout(()=>{if(S===v&&by[par.id])fala(par,p[1],3)},1700/S.sp);return}
 const n=by[u.tg];
 fala(u,um(u.st==='fogo'?DIZ.fogo:u.en<25&&trabalhador(u)?DIZ.sono:u.st==='gather'&&n&&(n.k==='n'?n.a<n.m*.2:n.a<60)?DIZ.pouco:S.f.some(f=>dist(f,u)<110)?DIZ.ferida:u.fr?DIZ.frio:vidaEm(u.x,u.y)>40&&Math.random()<.6?DIZ.flor:u.t==='batedor'?DIZ.longe:U[u.t].war?DIZ.forte:u.st==='idle'?DIZ.toa:DIZ.lida))}
const vis2=o=>Math.abs(o.x-cam.x)<W/2/cam.z&&Math.abs(o.y-cam.y)<H/2/cam.z;
/* carinhas por cima do desenho pronto */
function artesVida(){for(const t in U){if(t==='piloto')continue;const cor=t==='cientista'||t==='medica'?mix(U[t].cor,.45):mix(U[t].cor,.22);
  for(const h of['feliz','sono','medo'])SP['ro_'+t+h]=spr(36,32,18,16,1,p=>{p.c.fillStyle=cor;p.path(p.oval(0,1.5,10.4,8));p.c.fill();
   if(h==='feliz'){for(const s of[-5,5])p.line([[s-3,-1],[s,-4.4],[s+3,-1]],INK,2);p.shape([[-4.5,3],[0,4],[4.5,3],[2.6,7.6],[-2.6,7.6]],'#ffffff',1.6);p.dot(-9.5,2.5,2.2,'#ff9fa8');p.dot(9.5,2.5,2.2,'#ff9fa8')}
   if(h==='sono'){for(const s of[-5,5])p.line([[s-3,-2],[s,-.6],[s+3,-2]],INK,2);p.shape(p.oval(1,5.4,2.4,2),'#ffffff',1.4);p.shape([[12,-8],[9.6,-3.4],[12,-1.6],[14.4,-3.4]],'#8fd3f5',1.3)}
   if(h==='medo'){for(const s of[-5,5]){p.shape(p.oval(s,-1.6,3.8,4.2),'#ffffff',1.6);p.dot(s,-1.2,1.4)}p.line([[-4,6.4],[-2,4.8],[0,6.4],[2,4.8],[4,6.4]],INK,1.7);p.shape([[-12.6,-9],[-15,-4.4],[-12.6,-2.6],[-10.2,-4.4]],'#8fd3f5',1.3)}
   if(t==='cientista')for(const s of[-5,5])p.line(p.oval(s,-1.5,4.9),INK,1.4,1)})}
 SP.fogo=spr(70,80,35,66,3,(p,f)=>{const s=[-2.5,0,2.5][f];p.shape([[-17,2],[-19+s,-14],[-11,-30],[-6+s,-25],[-2+s,-49],[8+s,-31],[13,-35],[19+s,-15],[16,2]],'#ff8a24',2.4);p.fill([[-10,2],[-11+s,-11],[-4,-24],[1+s,-34],[6,-20],[11+s,-11],[9,2]],'#ffd23c');p.fill([[-5,2],[-5,-8],[s*.6,-17],[5,-8],[5,2]],'#fffbe0')})
 {const b=SP.fogueira.f[0],c=mk(b.width,b.height),q=c.getContext('2d');q.drawImage(b,0,0);q.drawImage(SP.fogo.f[1],33*Q,59*Q);IM.fogueira=IM.g_fogueira=recorte(c)}}
const rosto=(o,f,y)=>{if(o.t==='piloto'||o.t==='borrachinha')return;const h=o.med?'medo':o.fr?'frio':o.en<25&&trabalhador(o)?'sono':o.st==='fogo'&&o.sen||vidaEm(o.x,o.y)>35?'feliz':'';if(!h)return;if(o.t==='batedor'&&S.cap===2)return img(SP['ro_'+o.t+h],0,o.x-34*o.face,o.y+y-46.5+(f>1&&f<6?[0,-1.5,-.5,-2][f-2]:0),.8);if(o.t==='batedor')return img(SP['ro_'+o.t+h],0,o.x-3*o.face,o.y+y-50.5+(f>1&&f<6?[0,-4,-1.3,-5.2][f-2]:0),.8);img(SP['ro_'+o.t+h],0,o.x,o.y+y-33.5-(f>1&&f<6&&f%2?2:0))};
const pulinho=(o,now)=>o.st==='fogo'&&o.sen&&by[o.tg]?.canta?-Math.abs(Math.sin(now/210+o.id))*6:0;
const luzFogo=(vis,now)=>{for(const b of S.b)if(b.t==='fogueira'&&b.done&&vis(b.x,b.y,150)){const q=calm?1:1+Math.sin(now/130)*.05+Math.sin(now/57)*.03;g.globalAlpha=.95;g.drawImage(LUZ.quente,b.x-170*q,b.y-104*q,340*q,214*q);g.globalAlpha=1}};
const chama=(o,now)=>img(SP.fogo,calm?1:now/120|0,o.x,o.y-3);
// sobe o balão que cairia em cima de outro
function baloes(){const F=falas.filter(f=>by[f.u.id]).sort((a,b)=>b.u.y-a.u.y),q=clamp(1/cam.z,.75,1.9),L=[];for(const f of F){let y=f.u.y;for(const o of L)if(Math.abs(o[0]-f.u.x)<132*q&&Math.abs(o[1]-y)<48*q)y=o[1]-50*q;L.push([f.u.x,y]);balao(f,y-f.u.y)}}
function balao(f,sobe){const u=f.u,q=clamp(1/cam.z,.75,1.9),a=Math.min(1,(f.m-f.l)*7,f.l*4);g.save();g.translate(u.x,u.y-(u.jaula?100:u.t==='seguranca'?76:U[u.t]?.fly?78:u.t==='batedor'?74:62)+sobe);g.scale(q*(.7+.3*a),q*(.7+.3*a));g.globalAlpha=a;g.font='17px "Patrick Hand","Comic Sans MS",cursive';
 const ls=[''];for(const w of f.s.split(' ')){const t=(ls.at(-1)+' '+w).trim();if(g.measureText(t).width>122&&ls.at(-1))ls.push(w);else ls[ls.length-1]=t}
 const w=Math.max(...ls.map(l=>g.measureText(l).width))+20,h=ls.length*17+11,x=-w/2,y=-h-9;g.beginPath();g.moveTo(x+9,y);g.quadraticCurveTo(0,y-2.5,x+w-9,y);g.quadraticCurveTo(x+w+2,y+1,x+w,y+h/2);g.quadraticCurveTo(x+w+1,y+h,x+w-10,y+h);g.lineTo(7,y+h);g.lineTo(0,0);g.lineTo(-5,y+h);g.lineTo(x+9,y+h);g.quadraticCurveTo(x-2,y+h,x,y+h/2);g.quadraticCurveTo(x-1,y,x+9,y);g.closePath();g.fillStyle='#fffdf6';g.fill();g.strokeStyle=INK;g.lineWidth=2.4;g.lineJoin='round';g.stroke();g.fillStyle=INK;g.textAlign='center';ls.forEach((l,i)=>g.fillText(l,0,y+18+i*17));g.restore()}
const nomes=()=>{if(sel.length>6)return;for(const u of sel)if(u.k==='u'){g.font='17px "Gochi Hand",cursive';g.textAlign='center';g.lineWidth=4.5;g.lineJoin='round';g.strokeStyle='#fffaf0';g.strokeText(u.nome,u.x,u.y+21);g.fillStyle=INK;g.fillText(u.nome,u.x,u.y+21);g.textAlign='left'}};

/* ---------- onde cada um está trabalhando: plaquinha com a ferramenta no lugar, e uma trilha para quem está escolhido ---------- */
const FERR={gather:u=>({lenha:'machado',comida:'cesta'})[u.cr]||'picareta',build:()=>'martelo',tosa:()=>'cesta',abast:()=>'machado',cuida:()=>'fogo',salva:()=>'fogo'};
const obraDe=u=>{if(!trabalhador(u)||u.gel)return null;const st=u.st==='ret'?'gather':u.st,o=FERR[st]&&by[u.st==='ret'&&u.bic?0:u.tg];return o?{o,f:FERR[st](u)}:null};
const altoObra=o=>o.k==='n'?34+18*Math.sqrt(o.a/o.m)*(o.rico?1.6:1):o.k==='b'?Math.min(96,(SP[o.t]?.ay||50)*.62+10):56;
function placaObra(x,y,f,n,q,forte){g.save();g.translate(x,y);g.scale(q,q);g.beginPath();g.arc(0,0,17,0,TAU);g.moveTo(-6,15);g.lineTo(0,25);g.lineTo(6,15);g.fillStyle=forte?'#ffe45c':'#fffaf0';g.strokeStyle=INK;g.lineWidth=2.6;g.lineJoin='round';g.stroke();g.fill();img(SP['fr_'+f],0,0,0);
 if(n>1){g.beginPath();g.arc(15,-12,9.5,0,TAU);g.fillStyle='#3b8fd9';g.fill();g.lineWidth=2;g.stroke();g.fillStyle='#fff';g.font='15px "Gochi Hand",cursive';g.textAlign='center';g.fillText(n,15,-7);g.textAlign='left'}g.restore()}
// a médica cantarola enquanto cura
function cantaCura(u){fala(u,um(['Curolololó!','Saralalá, sarou!']),2.6);if(naTela(u))vozinha('cura','u o o o a')}
// as roupas prontas ficam à vista, ao lado do ateliê
function pintaVaral(){if(!neve2())return;const b=S.b.find(b=>b.t==='atelie'&&b.done)||S.b[0];let x=b.x+(b.t==='atelie'?46:58);for(const t of['roupa','casaco']){const n=guarda1(t);if(!n)continue;const s=t==='roupa'?SP.roupa0:SP.casaco;img(s,0,x,b.y+16,.72);g.font='19px "Gochi Hand",cursive';g.lineWidth=4.5;g.lineJoin='round';g.strokeStyle='#fffaf0';g.strokeText('x'+n,x+10,b.y+20);g.fillStyle=INK;g.fillText('x'+n,x+10,b.y+20);x+=38}}
function pintaObras(now){pintaVaral();const L=new Map(),q=clamp(1/cam.z,.8,2);for(const u of S.u){const w=obraDe(u);if(!w)continue;const e=L.get(w.o.id);if(e)e.n++;else L.set(w.o.id,{...w,n:1});if(sel.includes(u))L.get(w.o.id).s=1}
 // trilha de quem está escolhido até o serviço
 if(sel.length<13)for(const u of sel){const w=u.k==='u'&&obraDe(u);if(!w)continue;const d=dist(u,w.o);if(d>70){g.save();g.setLineDash([9*q,9*q]);g.lineDashOffset=calm?0:-now/40;g.lineCap='round';for(const[c,l]of[[INK,6],['#ffe45c',3.4]]){g.strokeStyle=c;g.lineWidth=l*q;g.beginPath();g.moveTo(u.x,u.y-6);g.lineTo(w.o.x,w.o.y);g.stroke()}g.restore()}}
 for(const{o,f,n,s}of L.values()){if(s)anel(o.x,o.y+3,(o.k==='b'?B[o.t].r+12:30),'#ffe45c',calm?0:now/260|0);placaObra(o.x,o.y-altoObra(o)-14*q+(calm?0:Math.sin(now/320+o.id)*2.5),f,n,q*(s?1.18:.92),s)}}
// serviço fora da tela: a plaquinha fica na borda, apontando para lá
function obraLonge(){const u=sel[0],w=sel.length&&u.k==='u'&&obraDe(u);if(!w)return;const z=cam.z,x=(w.o.x-cam.x)*z+W/2,y=(w.o.y-cam.y)*z+H/2,b=W>=900?H-130:topoDock()-34,t=W>=900?110:225;if(x>20&&x<W-20&&y>t-40&&y<b+30)return;const px=clamp(x,38,W-38),py=clamp(y,t,b),a=Math.atan2(y-py,x-px);g.save();g.translate(px,py);g.rotate(a);g.beginPath();g.moveTo(33,0);g.lineTo(17,-11);g.lineTo(17,11);g.closePath();g.fillStyle='#ffe45c';g.strokeStyle=INK;g.lineWidth=2.6;g.stroke();g.fill();g.restore();g.save();g.translate(px,py);g.beginPath();g.arc(0,0,19,0,TAU);g.fillStyle='#ffe45c';g.fill();g.strokeStyle=INK;g.lineWidth=2.6;g.stroke();img(SP['fr_'+w.f],0,0,0);g.restore()}
const miniObra=()=>{for(const u of sel){const w=u.k==='u'&&obraDe(u);if(!w)continue;mg.strokeStyle='#1d2350';mg.lineWidth=44;mg.beginPath();mg.arc(w.o.x,w.o.y,92,0,TAU);mg.stroke();mg.strokeStyle='#ffe45c';mg.lineWidth=24;mg.stroke()}};
function artesObra(){const c=(p,P,k,w=3.4)=>{p.line(P,INK,w+2.6,1);p.line(P,k,w,1)},F={
 picareta:p=>{c(p,L(-8,10,3,-5),'#c98f52',2.6);p.shape([[-10,-7],[-2,-11],[6,-8],[10,-1],[11,7],[6,1],[1,-4],[-4,-6]],'#8d96aa',2)},
 machado:p=>{c(p,L(-7,10,4,-7),'#c98f52');p.shape([[0,-9],[8,-10],[11,-1],[4,0]],'#8d96aa',2)},
 martelo:p=>{c(p,L(-6,10,2,-4),'#c98f52');p.shape([[-5,-9],[0,-12],[10,-3],[6,2]],'#e4452c',2)},
 cesta:p=>{p.line([[-7,-1],[-5,-9],[5,-9],[7,-1]],INK,2.2);p.dot(-3,-2,3.4,'#ff8a24');p.dot(4,-2,3.4,'#ff8a24');p.shape([[-10,0],[10,0],[7,10],[-7,10]],'#d9a873',2.2)},
 fogo:p=>{p.shape([[-7,9],[-8,0],[-3,-3],[0,-12],[5,-3],[8,1],[6,9]],'#ff8a24',2.2);p.shape([[-3,8],[0,0],[3,8]],'#ffe45c',1)}};for(const k in F)SP['fr_'+k]=spr(30,30,15,15,1,F[k])}
