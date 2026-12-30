/* ---------- desenho da cena ---------- */
// placa da base delas: nível e quanto falta juntar para o próximo
function nivelPlaca(o){const n=nivelF(),m=S.cap?ritmo()[0]:3,q=S.ia.up>0?1-S.ia.up/20:clamp(S.ia.riq/(S.cap?sobe(n):SOBE[n]),0,1),y=o.y+34;g.font='19px "Gochi Hand",cursive';g.textAlign='center';g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#fffaf0';const s=tx('Nível {0}',n);g.strokeText(s,o.x,y+4);g.fillStyle='#8e1420';g.fillText(s,o.x,y+4);g.textAlign='left';if(n<3)barra(o.x,y+9,64,n<m||S.ia.up>0?q:Math.min(q,.95),'#ff7f9c')}
let vinheta=null;const cv=$('cv'),g=cv.getContext('2d');let W,H,D;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const size=()=>{D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D};addEventListener('resize',size);size();
const pat=g.createPattern(chao,'repeat');pat.setTransform(new DOMMatrix().scale(.6));
const img=(s,f,x,y,k=1)=>g.drawImage(s.f[f%s.f.length],x-s.ax*k,y-s.ay*k,s.w*k,s.h*k);
const giz=(p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};
function anel(x,y,r,c,boil){g.strokeStyle=c;g.lineWidth=3;g.beginPath();for(let i=0;i<=22;i++){const a=i/20*TAU,q=r+Math.sin(a*3+boil*2.1)*1.6+i*.12;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q*.55)}g.stroke()}
const barra=(x,y,w,f,c)=>{g.fillStyle=INK;g.fillRect(x-w/2-1.5,y-1.5,w+3,7);g.fillStyle='#fffaf0';g.fillRect(x-w/2,y,w,4);g.fillStyle=c;g.fillRect(x-w/2,y,w*clamp(f,0,1),4)};
function pintaNave(o,f,now){const h=S.voo?.h||0,fogo=S.voo?.f>0;g.fillStyle='#2a2f4a38';g.beginPath();g.ellipse(o.x+12-h*.05,o.y+8,Math.max(8,58-h*.08),Math.max(3,19-h*.03),0,0,TAU);g.fill();
 const x=o.x+(fogo&&h<1?rnd(-1.5,1.5):0),y=o.y-h;
 if(fogo){const k=h?1:.45;for(const[c,w,l]of[['#ff8a24',30,86],['#ffe45c',17,56],['#fff',8,30]]){g.fillStyle=c;g.beginPath();g.moveTo(x-w/2,y+2);g.quadraticCurveTo(x-w*.4,y+l*k*.6,x+rnd(-3,3),y+l*k+rnd(-8,8));g.quadraticCurveTo(x+w*.4,y+l*k*.6,x+w/2,y+2);g.fill()}}
 if(h>30){const q=Math.min(1,(h-30)/160);g.globalAlpha=q*.9;g.drawImage(LUZ.quente,x-190,y-250,380,380);g.strokeStyle='#fff';g.lineWidth=3;g.lineCap='round';for(let i=0;i<22;i++){const k=(now/620+i*.618)%1,l=i%2?1:-1,w=34+(i*53%110),yy=y-260+k*360,des=Math.max(0,1-Math.abs(yy-(y-60))/120)*70,xx=x+l*(w*.6+des);g.beginPath();g.moveTo(xx,yy);g.lineTo(xx,yy+15);g.stroke()}g.globalAlpha=1} // o frio bate na blindagem e desvia
 if(o.done){img(SP['nave'+o.et],f,x,y);return}
 if(o.et>1)img(SP['nave'+(o.et-1)],f,x,y);const s=SP['nave'+o.et],c=s.f[f],a=s.h*o.p;g.globalAlpha=.25;img(s,f,x,y);g.globalAlpha=1;if(a>1)g.drawImage(c,0,c.height*(1-o.p),c.width,c.height*o.p,x-s.ax,y-s.ay+s.h-a,s.w,a);barra(o.x,o.y+20,60,o.p,'#ff8a24')}
// quem está numa montanha é desenhado lá no alto: o y sobe só durante o desenho (ou o toque)
function noAlto(fn){if(!S.mt)return fn();const L=[];for(const A of[S.u,S.p,S.b,S.n,S.w])for(const o of A){const h=alt(o.x,o.y);if(h){L.push([o,h]);o.y-=h}}try{return fn()}finally{for(const[o,h]of L)o.y+=h}}
function pintaResgate(now){const r=S.resg,h=r.t<3?760*(1-r.t/3)**2:r.t>4.5?760*((r.t-4.5)/3)**2:0,x=r.x,y=r.y;g.fillStyle='#2a2f4a38';g.beginPath();g.ellipse(x+5,y+3,30-h*.02,9-h*.007,0,0,TAU);g.fill();if(h>1)for(const[c,w,l]of[['#ff8a24',16,34],['#ffe45c',8,20]]){g.fillStyle=c;g.beginPath();g.moveTo(x-w/2,y-h-4);g.lineTo(x+rnd(-2,2),y-h-4+l+rnd(-4,4));g.lineTo(x+w/2,y-h-4);g.fill()}img(SP.foguetinho,(now/260|0)%2,x,y-h)}
const cena=now=>noAlto(()=>cena0(now));
function cena0(now){const z=cam.z,boil=calm?0:now/260|0;g.setTransform(D,0,0,D,0,0);g.fillStyle='#182258';g.fillRect(0,0,W,H);
 const sx=shake>0?rnd(-6,6)*shake:0;g.translate(W/2+sx,H/2);g.scale(z,z);g.translate(-cam.x,-cam.y);
 const vx=W/2/z+80,vy=H/2/z+90,vis=(x,y,m=0)=>Math.abs(x-cam.x)<vx+m&&Math.abs(y-cam.y)<vy+m;
 for(const[x,y,s]of stars)if(vis(x,y)){const q=s*(1+.25*Math.sin(boil+x));giz([[x-q,y],[x+q,y]],'#ffe9a8',2);giz([[x,y-q],[x,y+q]],'#ffe9a8',2)}
 const G2=S.cap===2,V3=S.cap===3,DC=G2?decoGelo():V3?decoVale():deco;img(G2?SP.luaCeu:HQ.morto,0,-1180*R/1250,-R,1.3*R/1250);
 g.fillStyle=G2?patG:V3?patV:pat;g.fill(lua);g.strokeStyle=G2?'#6fa9c9':V3?'#8a78b8':'#7f8498';g.lineWidth=16;g.stroke(lua);g.strokeStyle='#f1f2f6';g.lineWidth=4;g.stroke(lua);
 for(const[k,x,y,f,q]of DC)if(k==='mar'&&vis(x,y,k==='mar'?260:60))img(SP[k],f,x,y,q);
 chaoCor(vis,boil);
 for(const[k,x,y,f,q]of DC)if(k!=='mar'&&vis(x,y,60)){if(G2){const v=vidaEm(x,y);if(k[0]==='r'&&k[1]==='a'&&k[2]==='b'?v<45:v>40)continue}img(SP[k],f,x,y,q)}if(G2){pintaLago(vis,now);rastro(vis);if(S.mt)pintaMontes(vis,now)}
 if(longa())pintaCalor(vis);
 brota(vis,boil);for(let i=0;i<jardim.length;i++){const q=jardim[i];if(vis(q[0],q[1])&&(!G2||(vidaEm(q[0],q[1])>45&&!noLago(q[0],q[1]))))img(SP.flor,q[2]*2+((boil>>1)+i)%2,q[0],q[1],q[3])}
 g.fillStyle='#4a5070';for(const p of pegadas)if(vis(p.x,p.y)){g.globalAlpha=Math.min(.34,p.l*.06);g.beginPath();g.ellipse(p.x,p.y,2.6,1.8,0,0,TAU);g.fill()}g.globalAlpha=1;
 {const b=baseF();if(b&&vis(b.x,b.y,160))img(SP.farelo,0,b.x,b.y+6,1.5)}
 pintaTumbas(vis);
 const brilho=(q,x,y,w,h,a)=>{g.globalAlpha=a;g.drawImage(LUZ[q],x-w/2,y-h/2,w,h);g.globalAlpha=1},pul=calm?0:Math.sin(now/900)*.08;
 for(const b of S.b)if(b.done&&!B[b.t].flat&&!B[b.t].foe&&vis(b.x,b.y,80)&&(b.t!=='gigante'||b.aceso))brilho('quente',b.x,b.y+4,B[b.t].r*6,B[b.t].r*3.6,.75+pul);
 for(const n of S.n)if(n.t!=='ferro'&&n.t!=='lenha'&&vis(n.x,n.y))brilho({gelo:'azul',cristal:'rosa',helio:'lilas',fruta:'quente'}[n.t],n.x,n.y,130,80,.8+pul);for(const n of S.n)if(n.rico&&vis(n.x,n.y,60))brilho('quente',n.x,n.y-8,250,170,.9+pul);luzFogo(vis,now);
 for(const p of S.p)if(p.t!=='rastro'&&vis(p.x,p.y)&&!(V3&&(APAGA[p.t]||fechado(p.x,p.y))))brilho(p.gelo?'azul':'quente',p.x,p.y-6,150,100,.9+pul);if(G2)luzGelo(vis,now);
 const cap=S.b.find(b=>b.t==='capsula');if(cap)anel(cap.x,cap.y+6,70,'#8b90a3',0);
 if(V3)nevoaV(vis,now);const L=[];if(V3)picosV(vis,L);for(const b of S.b)if(vis(b.x,b.y,b.t==='gigante'?150:60)&&(!cheg||b.t==='capsula'||b.t==='gigante'||cheg.t>PP+.2))L.push([B[b.t].flat?b.y-60:b.y,b]);for(const n of S.n)if(vis(n.x,n.y))L.push([n.y,n]);S.u.forEach((u,i)=>{if(vis(u.x,u.y)&&(!cheg||cheg.t>PP+.3+i*.28))L.push([u.y+(U[u.t].fly?60:0),u])});for(const e of S.e)if(vis(e.x,e.y,40)&&!(V3&&fechado(e.x,e.y)))L.push([e.y,e]);for(const p of S.p)if(vis(p.x,p.y,V3?120:0)&&!(V3&&fechado(p.x,p.y)))L.push([p.y,p]);
 for(const o of S.w||[])if(vis(o.x,o.y))L.push([o.y,o]);
 if(G2&&S.bo&&!S.bo.some&&visto(S.bo.x,S.bo.y))L.push([S.bo.y,{bo:1}]);L.sort((a,b)=>a[0]-b[0]);
 for(const s of sel){const y=s.y+(s.k==='b'?4:0),q=s.k==='b'?B[s.t].r+14:17;anel(s.x,y+1.5,q+1.5,INK,boil);anel(s.x,y,q,'#ffe45c',boil)};
 for(const[,o]of L){if(o.bo){pintaBo(now);continue}if(o.pico!==undefined||(o.k==='p'&&(APAGA[o.t]||/^(luzeiro|mae|betoL)$/.test(o.t)))){pintaPV(o,now,boil);continue}if(cheg&&o.t==='capsula'){pintaPouso(o,(boil+o.id>>1)%2);continue}if(o.k==='w'){pintaW(o,now);continue}if(o.t==='urso'){pintaUrso(o,now);continue}if(neve2()&&o.t==='capsula'){pintaNaveN(o,(boil+o.id>>1)%2,now);continue}if(o.t==='gigante'){pintaGig(o,boil,now);continue}const s=o.t==='fabrica'?SP['fab'+nivelF()]:o.seca?SP.seca:SP[o.t];if(o.t==='nave'){pintaNave(o,(boil>>1)%2,now);continue}if(o.t==='jardim'){pintaJardim(o,boil);continue}
  if(o.k==='b'){const d=B[o.t];if(!d.flat){g.fillStyle='#2a2f4a38';g.beginPath();g.ellipse(o.x+12,o.y+8,d.r+14,d.r*.42,0,0,TAU);g.fill()}
   const f=(boil+o.id>>1)%2;if(!o.done){g.globalAlpha=.28;img(s,f,o.x,o.y);g.globalAlpha=1;const h=s.h*o.p,c=s.f[f];if(h>1)g.drawImage(c,0,c.height*(1-o.p),c.width,c.height*o.p,o.x-s.ax,o.y-s.ay+s.h-h,s.w,h);barra(o.x,o.y+16,54,o.p,'#ff8a24')}
   else{const k=o.hit>0?1.04:1;img(s,f,o.x,o.y,k);if(o.t==='fogueira')chama(o,now);if(o.t==='capsula'&&S.cap===1&&!cheg)avaria(o,now);if(o.hp<d.hp)barra(o.x,o.y+18,60,o.hp/d.hp,d.foe?'#e4452c':'#2f9e4f');if(o.t==='fabrica'&&S.ia&&visto(o.x,o.y))nivelPlaca(o);if(o.q.length)barra(o.x,o.y+27,46,o.qt,'#3b8fd9')}}
  else if(o.t==='rastro'){img(SP['rastro'+o.i],0,o.x,o.y)}
  else if(o.k==='p'&&o.gelo){img(o.t==='amigo'?SP[o.q]:s,0,o.x,o.y,.9);img(SP.bloco,0,o.x,o.y+2,o.t==='mirante'?1.35:1)}
  else if(o.jaula){g.fillStyle='#2a2f4a48';g.beginPath();g.ellipse(o.x+8,o.y+5,46,13,0,0,TAU);g.fill();img(SP.jaula,(boil>>1)%2,o.x+(calm?0:Math.sin(now/90)*(Math.sin(now/1100)>.8?1.6:0)),o.y)}
  else if(o.k==='p'){anel(o.x,o.y+2,24,o.vig?'#ff4a2e':'#ffe45c',boil);img(s,(boil>>1)%2,o.x,o.y-(o.t==='pagina'?3+Math.sin(now/350)*3:0))}
  else if(o.k==='n'){const k=(.62+.5*Math.sqrt(o.a/o.m))*(o.rico?1.6:1);g.fillStyle='#2a2f4a38';g.beginPath();g.ellipse(o.x+6,o.y+4,28*k,9*k,0,0,TAU);g.fill();img(s,(boil+o.id>>1)%2+(o.t==='lenha'&&vidaEm(o.x,o.y)>40?2:0),o.x,o.y,k);if(o.rico&&!calm)for(let i=0;i<3;i++){const q=(now/1500+i/3+o.id*.3)%1,a=Math.sin(q*Math.PI)*6,x=o.x-34+i*32,y=o.y-20-i%2*26;giz([[x-a,y],[x+a,y]],'#fffbe0',2.4);giz([[x,y-a],[x,y+a]],'#fffbe0',2.4)}}
  else{const fly=o.k==='u'&&U[o.t].fly,mv=o.mv>0,wk=o.wk>0;let f;if(o.k==='u')f=wk&&!fly?6+((now/210+o.an|0)%2):mv?2+((now/105+o.an|0)%4):((now/420+o.an|0)%2);else f=mv?(now/120+o.an|0)%4:(now/400|0)%2;
   g.fillStyle='#2a2f4a48';g.beginPath();g.ellipse(o.x,o.y+(fly?14:0),fly?22:o.t==='robozao'?42:13,fly?8:5,0,0,TAU);g.fill();
   g.save();g.translate(o.x+(o.fr&&!calm?Math.sin(now/28+o.id)*.9:0),o.y+pulinho(o,now)-(fly?16+Math.sin(now/300+o.id)*3:0));{const kb=V3&&o.t==='borrachinha'?.62+.5*o.en/100:1;g.scale(o.face*kb,(o.hit>0?.9:1)*kb)}g.drawImage(s.f[f],-s.ax,-s.ay,s.w,s.h);g.restore();
   if(o.k==='u'){rosto(o,f,pulinho(o,now));if(o.roupa)veste(o,f,pulinho(o,now));if(o.gel)img(SP.bloco,0,o.x,o.y+2,.9);if(o.hv){g.fillStyle=COR[o.cr];g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.ellipse(o.x-o.face*13,o.y-19,8,7,0,0,TAU);g.fill();g.stroke()}
    if(o.hp<maxhp(o)-1)barra(o.x,o.y+5,26,o.hp/maxhp(o),'#2f9e4f');if(o.st==='idle'&&o.t==='explorador'){g.fillStyle=INK;g.font='15px "Gochi Hand",cursive';const q=(now/900+o.an)%1;g.globalAlpha=1-q;g.fillText('z',o.x+16+q*6,o.y-46-q*14);g.globalAlpha=1}}
   else if(o.tr&&o.carry>3){g.fillStyle=COR[o.cr];g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.ellipse(o.x-o.face*17,o.y-15,7,6,0,0,TAU);g.fill();g.stroke()}
   else if(o.zz){g.fillStyle=INK;g.font='17px "Gochi Hand",cursive';const q=(now/1100+o.an)%1;g.globalAlpha=1-q;g.fillText('Z',o.x+12+q*8,o.y-34-q*16);g.globalAlpha=1}
   else if(o.hp<o.mh)barra(o.x,o.y+6,o.t==='robozao'?60:28,o.hp/o.mh,'#e4452c')}}
 if(S.resg)pintaResgate(now);animaBichos(now,vis);
 for(const f of fx){const q=f.l/f.m;if(f.k==='r'){const n=[[f.x,f.y]];for(let i=1;i<6;i++)n.push([f.x+(f.x2-f.x)*i/6+rnd(-3,3),f.y+(f.y2-f.y)*i/6+rnd(-3,3)]);n.push([f.x2,f.y2]);giz(n,f.c,5);giz(n,'#fff',1.8)}
  if(f.k==='p'){g.globalAlpha=q;giz([[f.x,f.y],[f.x+f.vx*.09,f.y+f.vy*.09]],f.c,4);g.globalAlpha=1}
  if(f.k==='b'){const t=1-q;g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.arc(f.x+(f.x2-f.x)*t,f.y+(f.y2-f.y)*t-Math.sin(t*Math.PI)*46,6,0,TAU);g.fill();g.stroke()}
  if(f.k==='h'){g.fillStyle='#e4452c';g.globalAlpha=q;g.font='20px "Gochi Hand",cursive';g.fillText('♥',f.x-6,f.y-20*(1-q));g.globalAlpha=1}
  if(f.k==='m'){const a=f.x+q*420,b=f.y-q*620;for(let i=0;i<4;i++)giz([[a+14+i*4,b-24+i*7],[a+70-i*6,b-112+i*12]],['#ff8a24','#ffd23c','#e4452c','#fff'][i],5);img(SP[f.t],0,a,b);anel(f.x,f.y,30*(1.4-q),'#e4452c',boil)}}
 if(S.met?.length)pintaMet(boil);
 segueRato();if(place){const d=B[place.t],ok=place.ok;anel(place.x,place.y+4,d.r+14,ok?'#2f9e4f':'#e4452c',boil);if(place.t==='fogueira'&&longa())roda1(place.x,place.y,CALOR.fogueira,1);if(d.range)anel(place.x,place.y,d.range,'#ff5fb0',boil);g.globalAlpha=.75;img(SP[place.t],boil%2,place.x,place.y);g.globalAlpha=1}
 if(fogDirty){fogDirty=0;const I=fogG.createImageData(N,N);for(let i=0;i<N*N;i++){I.data[i*4]=24;I.data[i*4+1]=34;I.data[i*4+2]=88;let q=0,w=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++){const X=i%N+a,Y=(i/N|0)+b,k=3-Math.max(Math.abs(a),Math.abs(b));if(X<0||Y<0||X>=N||Y>=N)continue;w+=k;if(!ex[Y*N+X])q+=k}I.data[i*4+3]=ex[i]?clamp(q/w*1.5-.25,0,1)*255:clamp(q/w*1.5,0,1)*255}fogG.putImageData(I,0,0)}
 g.save();g.clip(lua);g.imageSmoothingEnabled=true;if(cheg)g.globalAlpha=.5+.5*suave(entre(cheg.t,PP-1.2,PP+.3));g.drawImage(fogC,H0,H0,N*CELL,N*CELL);g.globalAlpha=1;g.fillStyle='#ffe9a8';for(const[x,y,q,b]of ceuEscuro){if(!vis(x,y)||visto(x,y))continue;const k=q*(1+(calm?0:.3*Math.sin(now/600+x)));if(b){giz([[x-k*2,y],[x+k*2,y]],'#ffe9a8',1.6);giz([[x,y-k*2],[x,y+k*2]],'#ffe9a8',1.6)}else{g.beginPath();g.arc(x,y,k*.7,0,TAU);g.fill()}}g.restore();
 for(const p of S.p)if(p.sig&&!visto(p.x,p.y))for(let i=0;i<3;i++){const q=(now/1800+i/3)%1;g.globalAlpha=1-q;anel(p.x,p.y,12+q*70,p.vig?'#ff4a2e':'#ffe45c',boil);g.globalAlpha=1}
 for(const p of S.p)if(p.vig&&(p.sig||visto(p.x,p.y))){const y=p.y-(p.jaula?108:46)+Math.sin(now/300)*2;g.save();g.translate(p.x,y);g.beginPath();g.moveTo(-15,-13);g.quadraticCurveTo(0,-19,15,-13);g.quadraticCurveTo(16,6,0,17);g.quadraticCurveTo(-16,6,-15,-13);g.closePath();g.fillStyle='#e4452c';g.fill();g.strokeStyle='#fffaf0';g.lineWidth=5;g.stroke();g.strokeStyle=INK;g.lineWidth=2.2;g.stroke();g.fillStyle='#fff';g.font='22px "Gochi Hand",cursive';g.textAlign='center';g.fillText(p.vig,0,7);g.restore()}
 for(const f of fx)if(f.k==='t'){g.globalAlpha=clamp(f.l*2,0,1);g.font='21px "Gochi Hand",cursive';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#fffaf0';g.lineJoin='round';const y=f.y-(1-f.l/f.m)*26;g.strokeText(f.s,f.x,y);g.fillStyle=f.c;g.fillText(f.s,f.x,y);g.textAlign='left';g.globalAlpha=1}
 if(!glb){if(on&&!cheg&&!S.voo)pintaObras(now);nomes();baloes()}
 g.setTransform(D,0,0,D,0,0);
 if(!vinheta||vinheta.width!==W>>2||vinheta.height!==H>>2){vinheta=mk(W>>2,H>>2);const q=vinheta.getContext('2d'),w=W>>2,h=H>>2,d=q.createRadialGradient(w/2,h*.48,Math.min(w,h)*.35,w/2,h*.48,Math.hypot(w,h)*.58);d.addColorStop(0,'#18225800');d.addColorStop(1,'#18225888');q.fillStyle=d;q.fillRect(0,0,w,h)}
 if(G2)aurora(now);g.drawImage(vinheta,0,0,W,H);if(G2){if(neve2())pintaTempo(now);if(!calm)neva(now)}else if(!calm)for(let i=0;i<16;i++){const x=(i*97+now*.006*(1+i%3)-cam.x*z*.15)%(W+20),y=(i*151+Math.sin(now/1700+i)*16-cam.y*z*.15)%(H+20);g.globalAlpha=.35+.3*Math.sin(now/800+i);g.fillStyle='#fff';g.beginPath();g.arc(x<0?x+W+20:x,y<0?y+H+20:y,1.2+i%3*.6,0,TAU);g.fill()}g.globalAlpha=1;
 if(on&&!cheg&&!glb){pintaBrigas(now);pintaNuvem(now);obraLonge();setaBo(now)}if(glb)pinosGlobo(now);
 if(lasso&&lasso.length>1){giz(lasso,'#fff',6);giz(lasso,'#e4452c',3)}
 if(on&&cap&&!glb){const e=perto(cap,S.e,e=>!e.zz&&!e.tr&&!e.casa&&(e.hx===undefined||Math.hypot(e.x,e.y)<620));if(e){const x=(e.x-cam.x)*z+W/2,y=(e.y-cam.y)*z+H/2;if(x<0||y<70||x>W||y>H-110){const a=Math.atan2(y-H/2,x-W/2),px=clamp(W/2+Math.cos(a)*W,26,W-26),py=clamp(H/2+Math.sin(a)*H,190,H-200);g.save();g.translate(px,py);g.rotate(a);g.fillStyle='#e4452c';g.strokeStyle='#fffaf0';g.lineWidth=4;g.beginPath();g.moveTo(20,0);g.lineTo(-10,-14);g.lineTo(-10,14);g.closePath();g.stroke();g.fill();g.restore()}}}
}
const mc=$('mini'),mg=mc.getContext('2d');let MK=96/(R+80);
function mini(){mg.setTransform(1,0,0,1,0,0);mg.fillStyle='#182258';mg.fillRect(0,0,192,192);mg.translate(96,96);mg.scale(MK,MK);mg.fillStyle=S.cap===2?'#d3ecf8':S.cap===3?'#cfc3e6':'#c4c7d1';mg.beginPath();mg.arc(0,0,R,0,TAU);mg.fill();mg.drawImage(vidaC,H0,H0,N*CELL,N*CELL);if(S.lago){const l=S.lago;mg.strokeStyle=l.st>1?'#3f9fd4':'#8cc6e4';mg.lineWidth=l.r-l.ri;mg.beginPath();mg.arc(l.x,l.y,(l.r+l.ri)/2,0,TAU);mg.stroke()}mg.drawImage(fogC,H0,H0,N*CELL,N*CELL);
 const p=(o,r,c)=>{mg.fillStyle=c;mg.beginPath();mg.arc(o.x,o.y,r*R/1250,0,TAU);mg.fill()};if(longa())miniAventura();for(const n of S.n)if(visto(n.x,n.y))p(n,n.rico?56:32,{ferro:'#b5442e',gelo:'#3aaee6',cristal:'#e8409a',helio:'#7b55e0',fruta:'#ff8a24',lenha:'#2f7d5a'}[n.t]);for(const b of S.b)if(b.t!=='gigante'&&(!B[b.t].foe||visto(b.x,b.y)))p(b,B[b.t].foe?85:52,B[b.t].foe?'#8e1420':'#1d2350');for(const u of S.u)p(u,28,U[u.t].war?'#2f56c8':'#ffffff');for(const e of S.e)if((e.hx===undefined&&!e.tr)||visto(e.x,e.y))p(e,40,'#ff2a1a');for(const o of S.p)if(o.t!=='rastro'&&(o.sig||visto(o.x,o.y)))p(o,46,o.gelo?'#7cc4f0':o.vig?'#ff8a24':'#ffe45c');if(S.mt)miniMontes();if(S.cap===2)miniGelo();if(S.cl)miniVale();miniTumbas();miniObra();
 mg.strokeStyle='#fff';mg.lineWidth=26;mg.strokeRect(cam.x-W/2/cam.z,cam.y-H/2/cam.z,W/cam.z,H/cam.z);sinalMini();if(alvoM){const q=(performance.now()-alvoM.t)/1600;if(q>1.6)alvoM=null;else{mg.globalAlpha=clamp(1.6-q,0,1);mg.strokeStyle='#e4452c';mg.lineWidth=38;mg.beginPath();mg.arc(alvoM.x,alvoM.y,60+(q*2%1)*170,0,TAU);mg.stroke();mg.fillStyle='#e4452c';mg.beginPath();mg.arc(alvoM.x,alvoM.y,52,0,TAU);mg.fill();mg.globalAlpha=1}}}

// a cápsula quebrou no pouso: rachadura, curativo e um fiapo de fumaça
function avaria(o,now){img(SP.fenda,0,o.x,o.y);for(let i=0;i<3;i++){const q=calm?.3+i*.2:(now/3400+i/3)%1;g.globalAlpha=(1-q)*.5;g.fillStyle='#6d7288';g.beginPath();g.arc(o.x+24+Math.sin(q*5+i)*5+q*12,o.y-62-q*52,4+q*10,0,TAU);g.fill()}g.globalAlpha=1}
