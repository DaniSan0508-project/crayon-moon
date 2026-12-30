/* ---------- planeta inteiro: um toque no minimapa afasta a câmera, outro volta ao zoom de antes ---------- */
let glb=null;
const zGlobo=()=>Math.min(W-16,H-(W>=900?170:210))/(2*R*1.04);
function abreGlobo(){if(glb||!on||hq||cheg||S.voo)return;S.viuMini=1;alvoCam=null;glb={k:calm?1:0,ab:1,de:{...cam},ir:null};document.body.classList.add('globo');$('dicaG').hidden=false;$('dicaG').firstElementChild.textContent=tx(vaiMapa()?'Toque num lugar para mandar a turma até lá.':'Toque num lugar para ir até lá.');$('dicaG').lastElementChild.textContent=tx('Voltar');sfx('done')}
// sem lugar escolhido, volta para onde a pessoa estava
function fechaGlobo(p){if(!glb||!glb.ab)return;glb.ab=0;if(p){const r=Math.hypot(p.x,p.y),q=r>R-40?(R-40)/r:1;glb.ir={x:p.x*q,y:p.y*q,z:glb.de.z}}$('dicaG').hidden=true;sfx('tap')}
function tiraGlobo(){glb=null;document.body.classList.remove('globo');$('dicaG').hidden=true}
function passaGlobo(dt){if(!glb)return;const a=glb.ir||glb.de;glb.k=calm?glb.ab:clamp(glb.k+(glb.ab?dt/.55:-dt/.45),0,1);const e=glb.k*glb.k*(3-2*glb.k),z=zGlobo();cam.z=a.z*(z/a.z)**e;const q=Math.abs(a.z-z)<1e-6?e:(1/cam.z-1/a.z)/(1/z-1/a.z);cam.x=a.x*(1-q);cam.y=a.y*(1-q);if(!glb.ab&&glb.k<=0){cam.x=a.x;cam.y=a.y;cam.z=a.z;tiraGlobo()}}
// de longe tudo fica miúdo: cada coisa importante ganha um desenho de tamanho fixo
function pinosGlobo(now){const a=clamp(glb.k*2-1,0,1);if(!a||(lado()&&S.venceu&&S.t-S.venceu<13))return;const z=cam.z,X=o=>(o.x-cam.x)*z+W/2,Y=o=>(o.y-cam.y)*z+H/2,m=W>=900?1.25:1;g.save();g.globalAlpha=a;
 const bola=(o,r,c,b='#fffaf0')=>{g.beginPath();g.arc(X(o),Y(o),r*m,0,TAU);g.fillStyle=c;g.fill();g.lineWidth=2;g.strokeStyle=b;g.stroke()},des=(s,o,h)=>{const k=h*m/s.h;g.drawImage(s.f[0],X(o)-s.w*k/2,Y(o)-h*m*.72,s.w*k,h*m)};
 for(const n of S.n)if(visto(n.x,n.y))bola(n,n.rico?5:3.4,{ferro:'#b5442e',gelo:'#3aaee6',cristal:'#e8409a',helio:'#7b55e0',fruta:'#ff8a24',lenha:'#2f7d5a'}[n.t],INK);
 {const d=glb.de,w=W/d.z*z,h=H/d.z*z;g.setLineDash([7,6]);g.lineWidth=2.5;g.strokeStyle='#fffaf0';g.strokeRect(X(d)-w/2,Y(d)-h/2,w,h);g.setLineDash([])}
 for(const b of[...S.b].sort((a,b)=>a.y-b.y)){if(B[b.t].foe&&!visto(b.x,b.y))continue;const s=b.t==='fabrica'?SP['fab'+nivelF()]:b.t==='nave'?SP['nave'+Math.max(1,b.et)]:SP[b.t];if(s)des(s,b,b.t==='capsula'||b.t==='fabrica'?40:b.t==='jardim'?20:28)}
 for(const u of S.u)bola(u,4.8,U[u.t].war?'#2f56c8':'#ffffff',U[u.t].war?'#fffaf0':INK);for(const e of S.e)if((e.hx===undefined&&!e.tr)||visto(e.x,e.y))bola(e,5,'#ff2a1a');
 for(const p of S.p)if((p.sig||visto(p.x,p.y))&&!(p.t==='mat'&&p.v)){const q=1+(calm?0:Math.sin(now/220)*.12);bola(p,9*q,p.vig?'#ff8a24':'#ffe45c',INK);g.fillStyle=INK;g.font=`${18*m}px "Gochi Hand",cursive`;g.textAlign='center';g.fillText('!',X(p),Y(p)+6*m);g.textAlign='left'}
 g.restore()}
/* minimapa: tocar abre o planeta, arrastar passeia */
{let ini=null;const mm=e=>{const r=mc.getBoundingClientRect();cam.x=((e.clientX-r.left)/r.width*192-96)/MK;cam.y=((e.clientY-r.top)/r.height*192-96)/MK;alvoCam=null;lim()};
mc.onpointerdown=e=>{wake();ini={x:e.clientX,y:e.clientY,m:0};mc.setPointerCapture(e.pointerId)};
mc.onpointermove=e=>{if(!ini||!e.buttons||glb)return;if(Math.hypot(e.clientX-ini.x,e.clientY-ini.y)>8)ini.m=1;if(ini.m)mm(e)};
mc.onpointerup=()=>{const i=ini;ini=null;if(!i||i.m)return;if(!glb&&on&&!hq&&!S.voo&&vaiMapa()){const r=mc.getBoundingClientRect();return mandaMapa({x:((i.x-r.left)/r.width*192-96)/MK,y:((i.y-r.top)/r.height*192-96)/MK})}glb?fechaGlobo():abreGlobo()}}
cv.addEventListener('pointerup',e=>{if(glb&&glb.ab&&glb.k>.6){const w=mundo(e.clientX,e.clientY);if(vaiMapa())mandaMapa(w);fechaGlobo(w)}});
$('dicaG').lastElementChild.onclick=()=>fechaGlobo();
