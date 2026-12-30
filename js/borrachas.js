/* ---------- borrachas: a base inimiga cresce sozinha ---------- */
// Sugadoras trazem riquezas, a base gasta em prédios, soldados e níveis, e só ataca quando
// a paz inicial acabou (S.next) e o exército ficou do tamanho da meta. Acabar com as sugadoras atrasa tudo.
const NIVEL=['','Bolinha de papel','Estojo','Fábrica'],
 PLANTA=[['canudo',1,45],['ninho',1,60],['apontador',2,60],['canudo',2,60],['apontador',2,70],['ninho',3,90],['apontador',3,80]],
 PRECO={sugadora:22,borracha:18,robozinho:24,serra:28,tanque:65},SOBE=[0,330,1100];
// até onde elas podem chegar em cada momento: nível, soldados, sugadoras e quanto rende cada viagem.
// A dificuldade sobe com as fases da Lua e com as fogueiras acesas do Gelo Azul.
const RITMO={1:{1:[1,1,2,.6],2:[1,2,2,.8],3:[2,3,3,1],4:[2,4,3,1.1]},2:{0:[1,2,2,.8],1:[2,3,3,1],2:[3,4,4,1.1],3:[3,5,4,1.2]}};
const ritmo=()=>S.cap?(longa()?RITMO_LUA:RITMO[S.cap])[S.cap===1?clamp(S.fase||1,1,4):Math.min(3,S.fg||0)]:null,sobe=n=>S.cap?[0,170,420][n]:SOBE[n];
const baseF=()=>S.ia&&by[S.ia.b],nivelF=()=>S.ia?.nv||1;
const metaF=()=>S.cap?ritmo()[1]:Math.min(20,2+Math.round(S.wave*1.5)+(S.dif>1?2:0)-(S.dif<1&&S.wave?1:0));
// quando acaba tudo por perto, elas vão cada vez mais longe
const alcanceF=()=>440+nivelF()*90+(S.ia.raio||0);
const tropa=()=>S.e.filter(e=>e.casa);
function fundaBase(ang,r0,r1,escondida){for(let k=0;k<200;k++){const a=ang===undefined||k>80?rnd(0,TAU):ang+rnd(-.35,.35),r=rnd(r0,r1),x=Math.cos(a)*r,y=Math.sin(a)*r;if(!livre(x,y,64,46)||(escondida&&visto(x,y)))continue;return iaNova(newB('fabrica',x,y))}}
function iaNova(b){S.ia={riq:25,nv:1,b:b.id,fila:null,up:0,rt:0};const tipos=S.cap===2?['ferro','gelo','ferro']:S.cap?['ferro','cristal','ferro']:['ferro','gelo','cristal','ferro'];
 for(const t of tipos)for(let k=0;k<50;k++){const a=rnd(0,TAU),r=rnd(150,330),x=b.x+Math.cos(a)*r,y=b.y+Math.sin(a)*r;if(livre(x,y,26,24)){newN(t,x,y,280);break}}
 for(let i=0;i<2;i++)nasceF('sugadora')}
function nasceF(t){const b=baseF(),e=nasceE(t,b);if(t==='sugadora'){e.tr=1;e.carry=0;return}const n=tropa().length,a=Math.atan2(-b.y,-b.x)+(n%5-2)*.3,r=118+(n/5|0)*26;e.casa=1;e.hx=b.x+Math.cos(a)*r;e.hy=b.y+Math.sin(a)*r;return e}
const tipoSoldado=()=>{const n=nivelF(),k=S.made2=(S.made2||0)+1;return n>2&&k%5===4?'tanque':n>1&&k%3===2?'serra':n>1&&k%2?'robozinho':'borracha'};
function pensa(dt){const I=S.ia,b=baseF();if(!I||!b)return;
 const W=S.e.filter(e=>e.tr),X=tropa(),F=S.b.filter(x=>B[x.t].foe&&x!==b),n=t=>F.filter(x=>x.t===t).length,obra=F.find(x=>!x.done),max=S.cap?ritmo()[0]:3;I.riq+=(.05+.08*F.filter(x=>x.t==='canudo'&&x.done).length)*dt; // quase tudo vem do mapa: sem sugadora, a base não cresce

 if(S.cap&&I.nv>=max&&!I.up)I.riq=Math.min(I.riq,sobe(Math.min(2,I.nv))*.95); // no limite da fase, não dá para juntar para depois
 if(obra&&!W.some(w=>w.obra===obra.id)){const w=perto(obra,W,()=>1);if(w)w.obra=obra.id}
 if(!perto(b,S.n,()=>1,alcanceF()))I.raio=Math.min(1200,(I.raio||0)+30);
 // riqueza longe de casa: montam um Canudão lá e mandam dois soldados de escolta
 const longe=W.map(w=>by[w.tg]).find(q=>q?.k==='n'&&dist(q,b)>330),posto=longe&&n('canudo')<5&&!F.some(x=>x.t==='canudo'&&dist(x,longe)<230)?longe:null;
 X.slice(0,2).forEach((e,i)=>{e.h0??=[e.hx,e.hy];[e.hx,e.hy]=longe?[longe.x+(i?46:-46),longe.y+34]:e.h0});
 // próximo prédio da planta que ainda falta
 const req={};let quer=null;for(const[t,nv,c]of PLANTA){if(nv>I.nv)break;req[t]=(req[t]||0)+1;if(n(t)<req[t]){quer=[t,c];break}}
 if(I.up>0){if((I.up-=dt)<=0){I.nv++;po(b.x,b.y-40,'#ff9fb8',26);sfx('boom');aviso(tx('As Borrachas evoluíram! Nível {0}: {1}',I.nv,tx(NIVEL[I.nv])),'fab'+I.nv,()=>{revela(b.x,b.y,200);foco(b)},1)}}
 else if(quer&&!obra&&I.riq>=quer[1]&&W.length){for(let k=0;k<40;k++){const a=rnd(0,TAU),r=rnd(135,250),x=b.x+Math.cos(a)*r,y=b.y+Math.sin(a)*r;if(livre(x,y,B[quer[0]].r,18)){I.riq-=quer[1];newB(quer[0],x,y,0);break}}}
 else if(posto&&!quer&&!obra&&I.riq>=55){for(let k=0;k<30;k++){const a=rnd(0,TAU),r=rnd(72,125),x=posto.x+Math.cos(a)*r,y=posto.y+Math.sin(a)*r;if(livre(x,y,30,16)){I.riq-=55;newB('canudo',x,y,0);break}}}
 else if(!quer&&!obra&&I.nv<max&&I.riq>=sobe(I.nv)){I.riq-=sobe(I.nv);I.up=20}
 // produção: um por vez, mais rápida com tocas
 if(I.fila){if((I.fila.r-=dt*(1+n('ninho')*.6))<=0){nasceF(I.fila.t);I.fila=null}}
 else{const mw=S.cap?ritmo()[2]:1+I.nv*2,poupa=quer||I.nv<max;let t=null;if(W.length<mw)t='sugadora';else if(X.length<metaF()+(poupa?0:2))t=I.prox??=tipoSoldado();if(t&&I.riq>=PRECO[t]){I.riq-=PRECO[t];I.fila={t,r:t==='tanque'?14:8};if(t!=='sugadora')I.prox=null}}
 if(S.cap>1){} // no Gelo Azul, o ataque é na última fogueira; no Vale, veja invadeV
 else if(S.cap){ // capítulo 1: uma invasão só, pequena, enquanto a nave é montada
  if(!S.raid&&!S.voo&&etapa()>=2&&(I.rt+=dt)>10){S.raid=1;for(const t of['borracha','borracha','borracha',...(I.nv>1?['robozinho','serra']:[])])nasceE(t,b);anuncia()}}
 else if(S.next<=0&&X.length>=metaF())ataca()}
function ataca(){const b=baseF();for(const e of tropa()){e.casa=0;delete e.hx;delete e.hy;e.tg=0}const w=S.wave+1;if(w%5===0)for(let i=0;i<w/5;i++)nasceE('robozao',b);S.next=[170,130,95][S.dif];anuncia()}
function anuncia(){const w=++S.wave;perigo();aviso(tx(w%5?'Onda {0}: as Borrachas e suas máquinas estão vindo!':'Onda {0}: tem um Robozão no meio!',w),w%5?'borracha':'robozao',()=>{const e=ondas().at(-1);if(e){revela(e.x,e.y,200);foco(e)}},1);if(w===1&&!S.avisou){S.avisou=1;abreAlerta()}}
// sugadora: foge de guerreiro, constrói quando mandam, senão suga minério e leva para casa
function trabalha(e,dt,d){const b=baseF();if(!b)return;e.wk=(e.wk||0)-dt;
 if((tick+e.id)%12===0)e.medo=perto(e,S.u,u=>U[u.t].war,95)?1.4:0;if(e.medo>0){e.medo-=dt;anda(e,b.x,b.y,84,dt,d.sp*1.15,b.id);return}
 const o=by[e.obra];if(o&&!o.done){if(anda(e,o.x,o.y,B[o.t].r+14,dt,d.sp,o.id)){e.wk=.2;const q=dt/B[o.t].t;o.p+=q;o.hp=Math.min(B[o.t].hp,o.hp+B[o.t].hp*q);if(o.p>=1){o.done=1;o.p=1;po(o.x,o.y-20,'#ff9fb8',14);if(visto(o.x,o.y))aviso(tx('As Borrachas construíram: {0}',B[o.t].n),o.t,()=>foco(o),1)}}return}e.obra=0;
 if(e.volta){const h=perto(e,S.b,x=>x.done&&B[x.t].dep)||b;if(anda(e,h.x,h.y,B[h.t].r+14,dt,d.sp,h.id)){S.ia.riq+=e.carry*[.7,1,1.3][S.dif]*(S.cap?ritmo()[3]:1.35);e.carry=0;e.volta=0;e.ac=0}return}
 let n=by[e.tg];if(!n||n.k!=='n'){n=(nivelF()>1&&e.id%3===0&&perto(b,S.n,q=>q.rico,820))||perto(b,S.n,()=>1,alcanceF());if(!n){anda(e,b.x+Math.cos(e.id)*110,b.y+Math.sin(e.id)*90,12,dt,d.sp,b.id);return}e.tg=n.id}
 if(n.rico&&!S.avJ&&visto(n.x,n.y)&&dist(e,n)<150){S.avJ=1;aviso(tx('As Borrachas também querem a jazida de {0}! Leve guerreiros.',RES[rec(n)].toLowerCase()),'sugadora',()=>foco(n),1)}
 if(anda(e,n.x+(e.id*37%30-15)*.5,n.y+(e.id*53%20-6),25,dt,d.sp,n.id)){e.wk=.2;e.face=n.x>e.x?1:-1;e.cr=n.t;e.ac=(e.ac||0)+2.1*dt;if(e.ac>=1){e.ac--;n.a--;e.carry++;if(Math.random()<.5)po(n.x+rnd(-12,12),n.y-12,COR[n.t],2)}if(n.a<1){rem('n',n);if(n.t!=='lenha'&&n.t!=='fruta')fere(n,1);e.volta=1}if(e.carry>=12)e.volta=1}}
function caiuF(o){if(o.t!=='fabrica')return aviso(tx('Você derrubou: {0}',B[o.t].n),o.t);S.ia=null;S.iaFim=1;for(const e of S.e.slice())if((!S.cap||e.tr||e.casa||e.hx===undefined)&&!e.seg){po(e.x,e.y-15,'#ff9fb8',8);rem('e',e)}for(const x of S.b.slice())if(B[x.t].foe){po(x.x,x.y-20,'#ff9fb8',12);rem('b',x)}
 if(S.cap===2){paga({ferro:80,lenha:40},1);sfx('done');aviso('Você acabou com o acampamento das Borrachas! +80 ferro, +40 lenha','borracha')}else if(S.cap){paga({ferro:80,cristal:40},1);sfx('done');aviso('Você acabou com o acampamento das Borrachas! +80 ferro, +40 cristal','borracha')}else{S.won=1;fim(1)}}
