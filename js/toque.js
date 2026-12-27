/* ---------- toque ---------- */
const P=new Map();let st=null,hold=0;const mundo=(x,y)=>({x:(x-W/2)/cam.z+cam.x,y:(y-H/2)/cam.z+cam.y});
const lim=()=>{const r=Math.hypot(cam.x,cam.y);if(r>R){cam.x*=R/r;cam.y*=R/r}};
cv.addEventListener('pointerdown',e=>{if(!on)return;wake();try{cv.setPointerCapture(e.pointerId)}catch(x){}P.set(e.pointerId,{x:e.clientX,y:e.clientY});alvoCam=null;clearTimeout(hold);const rato=e.pointerType==='mouse';
 if(P.size===1){const w=mundo(e.clientX,e.clientY);st={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y,mv:0,bt:rato?e.button:0,cx2:PC&&rato&&!e.button&&!place&&!laco,t:performance.now(),gh:place&&Math.hypot(w.x-place.x,w.y+25-place.y)<70?{x:place.x-w.x,y:place.y-w.y}:null};if(laco&&!place)lasso=[[e.clientX,e.clientY]];else if(!place&&!(PC&&rato))hold=setTimeout(()=>{if(st&&!st.mv&&P.size===1){lasso=[[st.x,st.y]];sfx('tap')}},380)}
 else if(P.size===2){lasso=null;const[a,b]=[...P.values()];st={pinch:Math.hypot(a.x-b.x,a.y-b.y)||1,z:cam.z,w:mundo((a.x+b.x)/2,(a.y+b.y)/2)}}});
cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)||!st)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(st.pinch){if(P.size<2)return;const[a,b]=[...P.values()];cam.z=clamp(st.z*Math.hypot(a.x-b.x,a.y-b.y)/st.pinch,.38,zMax());cam.x=st.w.x-((a.x+b.x)/2-W/2)/cam.z;cam.y=st.w.y-((a.y+b.y)/2-H/2)/cam.z;return lim()}
 const dx=e.clientX-st.x,dy=e.clientY-st.y;if(Math.hypot(dx,dy)>9&&!st.mv){st.mv=1;clearTimeout(hold)}
 if(lasso){lasso.push([e.clientX,e.clientY]);return}if(!st.mv)return;if(st.cx2){caixa=[st.x,st.y,e.clientX,e.clientY];return}
 if(st.gh){const w=mundo(e.clientX,e.clientY);place.x=w.x+st.gh.x;place.y=w.y+st.gh.y;place.ok=cabe(place.t,place.x,place.y);return}
 cam.x=st.cx-dx/cam.z;cam.y=st.cy-dy/cam.z;lim()});
cv.addEventListener('contextmenu',e=>e.preventDefault());
// no PC: arrastar com o botão esquerdo faz uma caixa; com o direito, passeia
let caixa=null;const teclas=new Set();
const fechaCaixa=q=>{const a=mundo(Math.min(q[0],q[2]),Math.min(q[1],q[3])),b=mundo(Math.max(q[0],q[2]),Math.max(q[1],q[3]));sel=S.u.filter(u=>u.x>a.x-8&&u.x<b.x+8&&u.y-20>a.y-18&&u.y-20<b.y+18);sheet=0;sfx(sel.length?'ok':'tap');dock()};
function andaTeclas(dt){if(!on||paused||!teclas.size)return;const v=dt*640/cam.z,t=k=>teclas.has(k)?1:0;cam.x+=(t('d')+t('arrowright')-t('a')-t('arrowleft'))*v;cam.y+=(t('s')+t('arrowdown')-t('w')-t('arrowup'))*v;alvoCam=null;lim()}
const solta=e=>{if(!P.delete(e.pointerId))return;clearTimeout(hold);const s=st;if(!P.size)st=null;else if(s?.pinch){st=null;return}if(!s||s.pinch)return;if(caixa){const q=caixa;caixa=null;return fechaCaixa(q)}if(s.bt&&!(s.bt===2&&sel.some(u=>u.k==='u')))return;
 if(lasso){const l=lasso;lasso=null;if(l.length>5){laco=0;const pt=S.u.filter(u=>{const x=(u.x-cam.x)*cam.z+W/2,y=(u.y-20-cam.y)*cam.z+H/2;let c=0;for(let i=0,j=l.length-1;i<l.length;j=i++)if((l[i][1]>y)!==(l[j][1]>y)&&x<(l[j][0]-l[i][0])*(y-l[i][1])/(l[j][1]-l[i][1])+l[i][0])c=!c;return c});sel=pt;sheet=0;sfx(pt.length?'ok':'no');dock();return}}
 if(!s.mv&&e.type==='pointerup')toque(mundo(e.clientX,e.clientY))};
cv.addEventListener('pointerup',solta);cv.addEventListener('pointercancel',solta);
cv.addEventListener('wheel',e=>{e.preventDefault();if(!on)return;const w=mundo(e.clientX,e.clientY);cam.z=clamp(cam.z*Math.exp(-e.deltaY*.0015),.38,zMax());cam.x=w.x-(e.clientX-W/2)/cam.z;cam.y=w.y-(e.clientY-H/2)/cam.z;lim()},{passive:false});
addEventListener('keyup',e=>teclas.delete(e.key.toLowerCase()));addEventListener('blur',()=>teclas.clear());
addEventListener('keydown',e=>{if(!on||hq||cheg)return;const k=e.key.toLowerCase();if(dlg){if(k===' '||k==='enter'){e.preventDefault();segueDlg()}return}if(!$('pop').hidden){if(k==='escape')fecha();return}if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(k.startsWith('arrow')||'wasd'.includes(k)){teclas.add(k);if(k[0]==='a'&&k.length>1)e.preventDefault();return}if(e.repeat)return;
 if(k===' '){e.preventDefault();return foco(S.b[0])}if(k==='escape'){if(place||sheet||sel.length){place=null;sheet=0;sel=[];return dock()}return menu()}
 const a={b:'build',e:'idle',f:'army',enter:'ok'}[k],q=a&&(a==='ok'?dom('#okb'):dom('#dock [data-a='+a+']'));if(q&&q.offsetParent)q.click();else if(k==='b'&&!place){sheet=!sheet;dock()}});
// o boneco que a mãozinha mostra ganha o toque mesmo atrás de um prédio
const apontado=(u,w)=>{if(S.cap!==1)return 0;const a=passoVale()?.mira?.();return a?.w&&Math.hypot(a.x-w.x,a.y-w.y)<28&&Math.hypot(u.x-a.x,u.y-24-a.y)<34};
function toque(w){
 if(place){place.x=w.x;place.y=w.y;place.ok=cabe(place.t,w.x,w.y);sfx('tap');return dock()}
 if(!sel.length&&carinho(w))return;
 sheet=0;const m=clamp(1/cam.z,.8,1.8),near=(A,r,oy)=>{let b=null,q=r*m;for(const o of A){const d=Math.hypot(o.x-w.x,(o.y-oy-w.y)*.85);if(d<q){q=d;b=o}}return b};
 const e=near(S.e,34,18),u0=near(S.u,26,24),n=visto(w.x,w.y)?near(S.n,34,10):null;let b=null;for(const o of S.b){const r=B[o.t].r+8;if(Math.abs(o.x-w.x)<r&&w.y<o.y+18+(B[o.t].flat?10:0)&&w.y>o.y-(B[o.t].flat?34:r*1.7)&&(!b||o.y>b.y)&&visto(o.x,o.y))b=o}
 // boneco na frente de um prédio só ganha o toque se o dedo cair bem nele; atrás do prédio, nunca
 const u=u0&&b&&!B[b.t].foe&&((u0.y<b.y&&!B[b.t].flat)||Math.hypot(u0.x-w.x,u0.y-24-w.y)>13*m)&&!apontado(u0,w)?null:u0;
 const us=sel.filter(x=>x.k==='u');
 if(us.length){
 // sugadora na frente do minério: quem só coleta quer o minério
  if((e&&!(n&&e.tr&&us.every(x=>!U[x.t].war)))||(b&&B[b.t].foe)){const o=e||b;us.forEach(x=>setU(x,'attack',o.id));po(o.x,o.y,'#e4452c',6);return sfx('ok')}
  if(n){const q=us.filter(x=>U[x.t].rate?.[rec(n)]);if(q.length){q.forEach(x=>colher(x,n));fx.push({k:'t',x:n.x,y:n.y-40,s:RES[rec(n)]+' '+Math.ceil(n.a),c:INK,l:1.1,m:1.1});sfx('ok');sel=[];return dock()}sfx('no');aviso(n.t==='lenha'?'Só exploradores e foguistas pegam lenha':n.t==='helio'?'Só mineradores sabem coletar hélio':'Quem está selecionado não coleta isso','minerador',null,1);return}
  if(b?.t==='gigante'&&!b.aceso){const q=us.filter(x=>U[x.t].rate?.lenha);if(q.length&&!presa(b)){mandaLenha(q,b);sel=[];sfx('ok');return dock()}}
  if(b){const q=us.filter(x=>U[x.t].build);if((!b.done||b.hp<B[b.t].hp)&&q.length){q.forEach(x=>setU(x,'build',b.id));sel=[];sfx('ok');return dock()}
   if(B[b.t].farm&&!b.seca){const f=us.filter(x=>U[x.t].rate?.comida&&x.tg!==b.id).slice(0,Math.max(0,2-naFazenda(b)));if(f.length){f.forEach(x=>colher(x,b));sel=[];sfx('ok');return dock()}if(us.some(x=>U[x.t].rate?.comida)){sfx('no');aviso('Essa plantação já tem 2 trabalhadores','plantacao',null,1);return}}
   if(B[b.t].lab){const c=us.filter(x=>x.t==='cientista');if(c.length){c.forEach(x=>setU(x,'lab',b.id));sel=[];sfx('ok');return dock()}}
   sel=[b];sfx('tap');return dock()}
  if(u){sel=us.length===1&&us[0]===u?S.u.filter(x=>x.t===u.t):[u];sfx('tap');return dock()}
  us.forEach((x,i)=>{x.auto=0;const r=i?14+Math.sqrt(i)*13:0,a=i*2.4;setU(x,'move',0,8);x.tx=w.x+Math.cos(a)*r;x.ty=w.y+Math.sin(a)*r;const q=Math.hypot(x.tx,x.ty);if(q>R-45){x.tx*=(R-45)/q;x.ty*=(R-45)/q}naBeira(x)});po(w.x,w.y,'#ffffff',6);return sfx('tap')}
 const o=u||b;if(o&&!(o.k==='b'&&B[o.t].foe)){sel=[o];sfx('tap')}else{sel=[];if(n)txt(n.x,n.y-40,RES[rec(n)]+' '+Math.ceil(n.a),INK)}dock()}
