/* ---------- toque ---------- */
const P=new Map(),rato9={x:0,y:0,on:0,ult:0}; // onde o mouse está: o desenho da construção anda grudado nele
addEventListener('pointermove',e=>{rato9.ult=e.pointerType==='mouse'?1:0;if(rato9.ult){rato9.x=e.clientX;rato9.y=e.clientY;rato9.on=e.target===cv?1:0}},{capture:true,passive:true});addEventListener('pointerdown',e=>{rato9.ult=e.pointerType==='mouse'?1:0},{capture:true,passive:true});
function segueRato(){if(!place?.rato||!rato9.on||st?.mv)return;const w=mundo(rato9.x,rato9.y);place.x=w.x;place.y=w.y;const ok=cabe(place.t,w.x,w.y);if(ok!==place.ok){place.ok=ok;dock()}}
function constroi(){if(!place)return;if(!place.ok||!pode(B[place.t].cost)){sfx('no');return}paga(B[place.t].cost);const n=newB(place.t,place.x,place.y,0);chamaGente(n);sel=[];place=null;sfx('ok')}
let st=null,hold=0;const mundo=(x,y)=>({x:(x-W/2)/cam.z+cam.x,y:(y-H/2)/cam.z+cam.y});
const lim=()=>{const r=Math.hypot(cam.x,cam.y);if(r>R){cam.x*=R/r;cam.y*=R/r}};
cv.addEventListener('pointerdown',e=>{if(cheg){cheg.t=Math.max(cheg.t,PP-.05);return}if(!on||glb)return;wake();try{cv.setPointerCapture(e.pointerId)}catch(x){}P.set(e.pointerId,{x:e.clientX,y:e.clientY});alvoCam=null;clearTimeout(hold);const rato=e.pointerType==='mouse';
 if(P.size===1){const w=mundo(e.clientX,e.clientY);st={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y,mv:0,bt:rato?e.button:0,t:performance.now(),gh:place&&!place.rato&&Math.hypot(w.x-place.x,w.y+25-place.y)<70?{x:place.x-w.x,y:place.y-w.y}:null};if(place);else if(rato&&e.button===2)lasso=[[e.clientX,e.clientY]];else if(!rato)hold=setTimeout(()=>{if(st&&!st.mv&&P.size===1){lasso=[[st.x,st.y]];sfx('tap');try{navigator.vibrate?.(25)}catch(x){}const w=mundo(st.x,st.y);txt(w.x,w.y-58/cam.z,tx('Desenhe o laço!'),'#e4452c')}},380)}
 else if(P.size===2){lasso=null;const[a,b]=[...P.values()];st={pinch:Math.hypot(a.x-b.x,a.y-b.y)||1,z:cam.z,w:mundo((a.x+b.x)/2,(a.y+b.y)/2)}}});
cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)||!st)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(st.pinch){if(P.size<2)return;const[a,b]=[...P.values()];cam.z=clamp(st.z*Math.hypot(a.x-b.x,a.y-b.y)/st.pinch,.38,zMax());cam.x=st.w.x-((a.x+b.x)/2-W/2)/cam.z;cam.y=st.w.y-((a.y+b.y)/2-H/2)/cam.z;return lim()}
 const dx=e.clientX-st.x,dy=e.clientY-st.y;if(Math.hypot(dx,dy)>9&&!st.mv){st.mv=1;clearTimeout(hold)}
 if(lasso){lasso.push([e.clientX,e.clientY]);return}if(!st.mv)return;
 if(st.gh){const w=mundo(e.clientX,e.clientY);place.x=w.x+st.gh.x;place.y=w.y+st.gh.y;place.ok=cabe(place.t,place.x,place.y);return}
 cam.x=st.cx-dx/cam.z;cam.y=st.cy-dy/cam.z;lim()});
cv.addEventListener('contextmenu',e=>e.preventDefault());
// no PC: o botão esquerdo passeia e o direito desenha o laço; no celular, segurar o dedo começa o laço
const teclas=new Set();
function andaTeclas(dt){if(!on||paused||glb||!teclas.size)return;const v=dt*640/cam.z,t=k=>teclas.has(k)?1:0;cam.x+=(t('d')+t('arrowright')-t('a')-t('arrowleft'))*v;cam.y+=(t('s')+t('arrowdown')-t('w')-t('arrowup'))*v;alvoCam=null;lim()}
const solta=e=>{if(!P.delete(e.pointerId))return;clearTimeout(hold);const s=st;if(!P.size)st=null;else if(s?.pinch){st=null;return}if(!s||s.pinch)return;
 if(lasso){const l=lasso;lasso=null;if(s.mv&&l.length>3){const pt=S.u.filter(u=>{const x=(u.x-cam.x)*cam.z+W/2,y=(u.y-20-cam.y)*cam.z+H/2;let c=0;for(let i=0,j=l.length-1;i<l.length;j=i++)if((l[i][1]>y)!==(l[j][1]>y)&&x<(l[j][0]-l[i][0])*(y-l[i][1])/(l[j][1]-l[i][1])+l[i][0])c=!c;return c});sel=pt;sheet=0;if(pt.length>1)S.lacou=1;sfx(pt.length?'ok':'no');dock();return}}
 if(s.bt===2&&place&&!s.mv){place=null;sfx('tap');return dock()}
 if(s.bt&&!(s.bt===2&&sel.some(u=>u.k==='u')))return;
 if(!s.mv&&e.type==='pointerup')toque(mundo(e.clientX,e.clientY))};
cv.addEventListener('pointerup',solta);cv.addEventListener('pointercancel',solta);
cv.addEventListener('wheel',e=>{e.preventDefault();if(!on)return;const w=mundo(e.clientX,e.clientY);if(glb){if(e.deltaY<0)fechaGlobo(w);return}cam.z=clamp(cam.z*Math.exp(-e.deltaY*.0015),.38,zMax());cam.x=w.x-(e.clientX-W/2)/cam.z;cam.y=w.y-(e.clientY-H/2)/cam.z;lim()},{passive:false});
addEventListener('keyup',e=>teclas.delete(e.key.toLowerCase()));addEventListener('blur',()=>teclas.clear());
addEventListener('keydown',e=>{if(!on||hq||cheg)return;const k=e.key.toLowerCase();if(dlg){if(k===' '||k==='enter'){e.preventDefault();segueDlg()}return}if(!$('pop').hidden){if(k==='escape'){const b=$('pop').querySelector('[data-m=mapa1]');if(b)b.click();else if(!S.over)fecha()}return}if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(k.startsWith('arrow')||'wasd'.includes(k)){teclas.add(k);if(k[0]==='a'&&k.length>1)e.preventDefault();return}if(e.repeat)return;
 if(k===' '){e.preventDefault();return foco(S.b[0])}if(k==='m')return glb?fechaGlobo():abreGlobo();if(k==='escape'){if(glb)return fechaGlobo();if(place||sheet||sel.length){place=null;sheet=0;sel=[];return dock()}return menu()}
 const a={b:'build',e:'idle',f:'army',enter:'ok'}[k],q=a&&(a==='ok'?dom('#okb'):dom('#dock [data-a='+a+']'));if(q&&q.offsetParent)q.click();else if(k==='b'&&!place){sheet=!sheet;dock()}});
// o boneco que a mãozinha mostra ganha o toque mesmo atrás de um prédio
const apontado=(u,w)=>{if(S.cap!==1)return 0;const a=passoVale()?.mira?.();return a?.w&&Math.hypot(a.x-w.x,a.y-w.y)<28&&Math.hypot(u.x-a.x,u.y-24-a.y)<34};
// a turma anda até um ponto, cada um num lugarzinho
const espalha=(L,w)=>L.forEach((x,i)=>{x.auto=0;ordena(x);const r=i?14+Math.sqrt(i)*13:0,a=i*2.4;setU(x,'move',0,8);x.tx=w.x+Math.cos(a)*r;x.ty=w.y+Math.sin(a)*r;const q=Math.hypot(x.tx,x.ty);if(q>R-45){x.tx*=(R-45)/q;x.ty*=(R-45)/q}naBeira(x)});
// com alguém escolhido, tocar no minimapa ou no planeta inteiro manda ir até lá
let alvoM=null;const vaiMapa=()=>!guiando()&&(S.cap!==1||longa()||S.viuMini)&&sel.some(u=>u.k==='u'&&!u.gel);
function mandaMapa(w){let us=sel.filter(u=>u.k==='u'&&!u.gel);if(!us.length)return false;const d=Math.hypot(w.x,w.y);if(d>R-60)w={x:w.x*(R-60)/d,y:w.y*(R-60)/d};if(S.cl&&fechado(w.x,w.y)){const c=S.cl.find(c=>!c.ab&&Math.hypot(w.x-c.x,w.y-c.y)<c.r),p=portaDe(c);sfx('no');aviso('Fechado por cristais! Só a Borrachinha apaga. Toque aqui para ela ir.','portao',()=>{foco(p);chamaBor(p)},1);return true}if(S.mt&&alt(w.x,w.y)>0){us=soComCasaco(us);if(!us)return true}espalha(us,w);alvoM={x:w.x,y:w.y,t:performance.now()};po(w.x,w.y,'#ffffff',6);sfx('ok');fala(us[0],um(['Estou indo!','Já vou para lá!']),2.4);aviso(us.length>1?tx('{0} bonecos indo até lá. Toque para ver o lugar.',us.length):tx('{0} está indo até lá. Toque para ver o lugar.',us[0].nome||U[us[0].t].n),us[0].t,()=>foco(w));return true}
const toque=w=>noAlto(()=>toque0(w));
function toque0(w){
 if(place){place.x=w.x;place.y=w.y;place.ok=cabe(place.t,w.x,w.y);if(place.rato)constroi();else sfx('tap');return dock()}
 if(!sel.length&&carinho(w))return;
 sheet=0;const m=clamp(1/cam.z,.8,1.8),near=(A,r,oy)=>{let b=null,q=r*m;for(const o of A){const d=Math.hypot(o.x-w.x,(o.y-oy-w.y)*.85);if(d<q){q=d;b=o}}return b};
 const e=near(S.e,34,18),u0=near(S.u,26,24),tM=S.mt?terra(w):null,noM=!!tM&&alt(tM.x,tM.y)>0,n=visto(w.x,w.y)&&!noM?near(S.n,34,10):null;let b=null; // o dedo na encosta fala com a montanha, não com o que está atrás dela
 for(const o of S.b){const r=B[o.t].r+8;if(Math.abs(o.x-w.x)<r&&w.y<o.y+18+(B[o.t].flat?10:0)&&w.y>o.y-(B[o.t].flat?34:r*1.7)&&(!b||o.y>b.y)&&visto(o.x,o.y))b=o}
 // boneco na frente de um prédio só ganha o toque se o dedo cair bem nele; atrás do prédio, nunca
 const u=u0&&b&&!B[b.t].foe&&((u0.y<b.y&&!B[b.t].flat)||Math.hypot(u0.x-w.x,u0.y-24-w.y)>13*m)&&!apontado(u0,w)?null:u0;
 const us=sel.filter(x=>x.k==='u');
 if(S.cl&&!e){const q=near(S.p.filter(p=>APAGA[p.t]&&visto(p.x,p.y)),46,26);if(q&&!(u&&!us.length&&Math.hypot(u.x-w.x,u.y-24-w.y)<16)){chamaBor(q);sel=[];return dock()}if(us.length&&fechado(w.x,w.y)){const c=S.cl.find(c=>!c.ab&&Math.hypot(w.x-c.x,w.y-c.y)<c.r),p=portaDe(c);sfx('no');return aviso('Fechado por cristais! Só a Borrachinha apaga. Toque aqui para ela ir.','portao',()=>{foco(p);chamaBor(p)},1)}}
 const wo=S.w&&!noM&&near(S.w,34,16);
 if(us.length){
  if(S.u.some(x=>x.gel)){const cg=near(S.u.filter(x=>x.gel),30,20);if(cg&&!us.includes(cg)){if(mandaSalva(us,cg)){sel=[];dock()}return}}
  if(wo&&visto(wo.x,wo.y))return mandaTosa(us,wo);
 // sugadora na frente do minério: quem só coleta quer o minério
  if((e&&!(n&&e.tr&&us.every(x=>!U[x.t].war)))||(b&&B[b.t].foe)){const o=e||b,vao=o.t==='urso'?vaoUrso(us):us;if(!vao.length)return;vao.forEach(x=>{ordena(x);setU(x,'attack',o.id)});po(o.x,o.y,'#e4452c',6);return sfx('ok')}
  if(n){const q=us.filter(x=>U[x.t].rate?.[rec(n)]);if(q.length){q.forEach(x=>colher(x,n));fx.push({k:'t',x:n.x,y:n.y-40,s:RES[rec(n)]+' '+Math.ceil(n.a),c:INK,l:1.1,m:1.1});sfx('ok');sel=[];return dock()}sfx('no');aviso(n.t==='lenha'?'Só exploradores e foguistas pegam lenha':n.t==='helio'?'Só mineradores sabem coletar hélio':'Quem está selecionado não coleta isso','minerador',null,1);return}
  if(b?.t==='gigante'&&turno()){if(mandaCuida(us,b)){sel=[];dock()}return}
  if(b?.t==='gigante'&&!b.aceso){const q=us.filter(x=>U[x.t].rate?.lenha);if(q.length&&!presa(b)){const qs=noM?soComCasaco(q):q;if(!qs)return;mandaLenha(qs,b);sel=[];sfx('ok');return dock()}}
  if(b){const q=us.filter(x=>U[x.t].build);if((!b.done||b.hp<B[b.t].hp)&&q.length){q.forEach(x=>setU(x,'build',b.id));sel=[];sfx('ok');return dock()}
   if(B[b.t].farm&&!b.seca){const f=us.filter(x=>U[x.t].rate?.comida&&x.tg!==b.id).slice(0,Math.max(0,2-naFazenda(b)));if(f.length){f.forEach(x=>colher(x,b));sel=[];sfx('ok');return dock()}if(us.some(x=>U[x.t].rate?.comida)){sfx('no');aviso('Essa plantação já tem 2 trabalhadores','plantacao',null,1);return}}
   if(b.t==='fogueira'&&b.done&&!guiando()){const f=us.filter(trabalhador);if(f.length){mandaFogo(f,b);sel=[];sfx('ok');return dock()}}
   if(B[b.t].lab){const c=us.filter(x=>x.t==='cientista');if(c.length){c.forEach(x=>setU(x,'lab',b.id));sel=[];sfx('ok');return dock()}}
   sel=[b];sfx('tap');return dock()}
  if(u){sel=[u];sfx('tap');return dock()}
  let vao=us;if(noM){vao=soComCasaco(us);if(!vao)return;const a=near(S.p.filter(p=>visto(tM.x,tM.y)&&alt(tM.x,tM.y)&&Math.abs(p.x-w.x)<60),32,8);w=a?terra({x:a.x,y:a.y}):tM;sel=vao;dock()}
  espalha(vao,w);po(w.x,w.y,'#ffffff',6);return sfx('tap')}
 const dd=x=>Math.hypot(x.x-w.x,(x.y-20-w.y)*.85),ev=e&&(visto(e.x,e.y)||e.hx===undefined)&&(!u||dd(e)<dd(u))?e:null,o=ev||u||b;if(o){sel=[o];sfx('tap')}else{sel=[];if(wo)fala(wo,ESP[wo.b||'lanudo'].oi,1.6);if(n)txt(n.x,n.y-40,RES[rec(n)]+' '+Math.ceil(n.a),INK)}dock()}
