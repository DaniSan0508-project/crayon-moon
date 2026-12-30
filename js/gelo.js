/* ---------- capítulo 2: Gelo Azul ---------- */
// O calor é a mesma malha que dá cor à Lua: fogueiras pintam em volta, e onde tem cor não tem frio.
// Cada planeta pode trocar custos, textos e quem nasce onde. aplica() desfaz tudo antes de trocar.
const REGRAS={2:{
 B:{capsula:{n:'Nave',makes:['explorador','batedor'],d:'A nave pousada é a nossa casa aqui. Se ela for destruída, a fase recomeça.'},
  fogueira:{cost:{lenha:15},un:['lenha',1],d:'Derrete o gelo em volta. Faça várias no caminho para ninguém congelar.'},
  casinha:{cost:{lenha:25},un:['lenha',1]},jardim:{cost:{comida:20},un:['fg',1]},plantacao:{cost:{lenha:20},un:['lenha',30]},
  mina:{cost:{lenha:30,ferro:20},un:['ferro',20]},estufa:{cost:{lenha:30,gelo:20},un:['gelo',30],d:'Forma fazendeiros, guarda comida e aquece bastante em volta.'},
  enfermaria:{cost:{lenha:30,gelo:40},un:['fg',1]},quartel:{cost:{lenha:50,ferro:30},un:['fg',1]}},
 U:{batedor:{d:'Desliza no trenó puxado pelo cavalinho. Não sente frio e enxerga longe, mas não luta nem coleta.'},
  lancador:{cost:{comida:35,gelo:10},d:'Atira bolas de neve de longe e acerta vários. Forte contra tanques.'}}}};
REGRAS[3]={U:{...REGRAS[2].U,escudeiro:{d:'Aguenta muita pancada e luta de perto.'},guarda:{d:'Atira rápido com raio laser.'},lancador:{cost:{comida:35,ferro:15},d:'Atira bolas de neve de longe.'}},B:{...REGRAS[2].B}};REGRAS[3].B.enfermaria={cost:{lenha:40,ferro:20},un:['fg',1]};REGRAS[3].U.medica={cost:{comida:35,lenha:10},d:'Corre até quem está machucado e cura. De casaco de pele, sobe a montanha com a turma.'};REGRAS[3].B.estufa={cost:{lenha:40,ferro:10},un:['ferro',30],d:REGRAS[2].B.estufa.d};
const BASE_R={B:{},U:{}};for(const[k,G]of[['B',B],['U',U]])for(const t in G){const o=G[t];BASE_R[k][t]={n:o.n,d:o.d,cost:o.cost,un:o.un,makes:o.makes}}
function aplica(cap){if(cap===3)cap='v';if(cap===4)cap='e';if(cap===2&&S.neve)cap=3;for(const t in T){const q=T[t];q.c0??=q.cost;q.cost=cap==='v'||cap==='e'?Object.fromEntries(Object.entries(q.c0).reduce((m,[k,v])=>{const c=k==='gelo'||k==='helio'?'cristal':k,i=m.findIndex(z=>z[0]===c);i<0?m.push([c,v]):m[i][1]+=v;return m},[])):q.c0}for(const[k,G]of[['B',B],['U',U]])for(const t in G){const r={...BASE_R[k][t],...REGRAS[cap]?.[k]?.[t]};Object.assign(G[t],r,{n0:r.n,d0:r.d,n:tx(r.n),d:tx(r.d)})}
 if(cap>1&&S.fg)B.capsula.makes=['explorador','batedor','foguista'];
 if(!SP.capsula0)return;if(cap==='v'&&sabe()){U.borrachinha.d=tx('Só ela apaga cristais. Encolhe quando apaga e cresce de novo no calor.');B.fogueira.d=tx('Descanso para a turma. Perto dela, a Borrachinha volta ao tamanho normal.')}if(cap==='v'&&S.fora){B.capsula.n=tx('Saída da caverna');B.capsula.d=tx('Por aqui a turma volta para o vale. O que for coletado fica guardado.');B.capsula.makes=[]}const g2=cap>1,g3=g2||cap==='v'||cap==='e';SP.capsula=g3?SP.nave3:SP.capsula0;IM.capsula=S.fora&&cap==='v'?IM.saida:g3?IM.nave3:IM.capsula0;SP.batedor=g2?SP.treno:SP.batedor0;IM.batedor=g2?IM.treno:IM.batedor0;dk=''}
const noGelo=()=>S.cap===2,gigs=()=>S.g3.map(i=>by[i]).filter(Boolean),acesas=()=>gigs().filter(b=>b.aceso).length;
const presa=b=>S.e.some(e=>e.gd===b.id),falta3=b=>Math.max(0,b.pr-b.le);
// quem recebe o quê: fogueira gigante apagada só quer lenha; acesa, vira depósito de tudo
const recebe=(b,cr)=>b.done&&(b.t==='gigante'?b.aceso?resv().includes(cr)||cr==='pele':cr==='lenha'&&falta3(b)>0&&!presa(b):B[b.t].drop?.includes(cr));

/* o mapa */
function mundoGelo(){if(S.neve)return mundoNeve();const a=rnd(0,TAU),em=(q,r)=>[Math.cos(q)*r,Math.sin(q)*r];S.res={comida:60,ferro:0,gelo:0,cristal:0,helio:0,lenha:0};S.tot={...S.res,comida:0};S.guia=99;S.avisou=1;S.g3=[];S.pe=[];S.fg=0;S.ras=[];S.bur=[];S.gd={};
 newB('capsula',0,0);
 // o lago vem primeiro, para nada nascer dentro dele
 const aL=a+2.1,[lx,ly]=em(aL,1180),lr=430,li=190;S.lago={x:lx,y:ly,r:lr,ri:li,st:0,tr:[]};{const a0=Math.atan2(-ly,-lx)+1.25,n=10;for(let i=0;i<=n;i++){const t=i/n,r=lr+26-(lr+62-li)*t,q=a0+Math.sin(t*Math.PI)*.42;S.lago.tr.push([lx+Math.cos(q)*r,ly+Math.sin(q)*r])}}
 const gig=(x,y,pr)=>{const b=newB('gigante',x,y);b.le=0;b.pr=pr;b.aceso=0;S.g3.push(b.id);return b},[x1,y1]=em(a,620),[x3,y3]=em(a+4.2,1480);gig(x1,y1,80);gig(lx,ly,130);const g3=gig(x3,y3,170);
 // quem veio na nave: a tripulação que decolou da Lua
 const T=(PR.trip||[]).filter(t=>U[t]&&t!=='piloto').slice(0,4);if(!T.includes('batedor'))T.push('batedor');while(T.filter(t=>t==='explorador').length<2)T.unshift('explorador');
 T.slice(0,6).forEach((t,i)=>{const q=.5+i*.45,u=newU(t,Math.cos(q)*78,Math.sin(q)*72+14);if(!i){u.nome='Nina';S.nina=u.id}});
 const spot=(t,r0,r1,n,amt,cx2=0,cy2=0,a0)=>{for(let i=0;i<n;i++)for(let k=0;k<60;k++){const an=a0!==undefined&&i===0?a0:rnd(0,TAU),r=rnd(r0,r1),x=cx2+Math.cos(an)*r,y=cy2+Math.sin(an)*r;if(livre(x,y,26,24)){newN(t,x,y,Math.round(amt*rnd(.8,1.2)));break}}};
 spot('lenha',150,185,1,90,0,0,a+.5);spot('lenha',165,270,5,90);spot('fruta',190,280,2,130);spot('ferro',230,330,2,130);spot('gelo',210,320,2,120);
 spot('lenha',115,220,6,90,x1,y1);spot('lenha',lr+15,lr+80,8,90,lx,ly);spot('lenha',150,260,5,100,x3,y3);
 // desenhos da Borrachinha: perto de casa, na beira do lago e no caminho da montanha
 const T0=S.lago.tr[0],P1=em(aL-.6,470),aM=a+4.2,P3=em(aM+.1,980),pe=(x,y,i)=>{for(let k=0;k<60;k++){const q=k*.5,X=x+Math.cos(q)*k*3,Y=y+Math.sin(q)*k*3;if(livre(X,Y,20,8)){add('p',{k:'p',t:'pegada',x:X,y:Y,i});return[X,Y]}}add('p',{k:'p',t:'pegada',x,y,i});return[x,y]};
 const T1=[lx+(T0[0]-lx)*1.1,ly+(T0[1]-ly)*1.1],A=[pe(...P1,0),pe(...T1,1),pe(...P3,2)];S.bo={x:A[0][0]+26,y:A[0][1]+16,i:0,v:0,A};
 for(const[p,q]of[[[P1[0]*.42,P1[1]*.42],A[0]],[A[0],A[1]],...S.lago.tr.slice(1).map((q,i)=>[S.lago.tr[i],q])]){const n=Math.hypot(q[0]-p[0],q[1]-p[1])/17|0;for(let i=0;i<n;i++){const t=i/n;S.ras.push([Math.round(p[0]+(q[0]-p[0])*t+Math.sin(i*.35)*6),Math.round(p[1]+(q[1]-p[1])*t+Math.cos(i*.3)*5),i])}}
 // guardas da montanha
 ['borracha','borracha','serra','borracha','tanque'].forEach((t,i)=>{const q=i/5*TAU+.5,e=nasceE(t,g3);e.x=e.hx=x3+Math.cos(q)*112;e.y=e.hy=y3+Math.sin(q)*84;e.zz=1;e.gd=g3.id});
 // presos no gelo: soltam quando o calor chega
 const preso=(t,c,r0,r1,ex2={})=>{for(let k=0;k<60;k++){const q=rnd(0,TAU),r=rnd(r0,r1),x=c.x+Math.cos(q)*r,y=c.y+Math.sin(q)*r;if(livre(x,y,30,22))return add('p',{k:'p',t,x,y,gelo:1,...ex2})}},G=gigs();
 for(let i=0;i<2;i++)preso('bau',G[0],150,260);preso('mirante',G[0],150,240);
 for(let i=0;i<4;i++)preso('bau',G[1],lr+25,lr+130);for(let i=0;i<2;i++)preso('bau',G[2],150,280);
 spot('lenha',330,1000,18,110);spot('lenha',1000,1960,24,120);spot('gelo',360,1950,18,200);spot('ferro',360,1000,8,200);spot('ferro',1000,1950,12,230);spot('fruta',330,1000,8,160);spot('fruta',1000,1950,10,180);
 for(let i=0;i<8;i++)poi('bau',330+i*140,560+i*170);poi('mirante',700,950,0,a+1);poi('mirante',1150,1450,0,a+3.2);poi('mirante',1300,1600,0,a+5.3);
 // longe de tudo: quem levar uma fogueira até lá solta baús do gelo
 const C0={x:0,y:0};for(let i=0;i<7;i++)preso('bau',C0,650+i*120,900+i*160);
 for(let k=0;k<60;k++){const[x,y]=em(aM+(k%2?1:-1)*rnd(.42,.6),rnd(1650,1840));if(livre(x,y,64,30)){iaNova(newB('fabrica',x,y));break}}
 cam={x:0,y:-10,z:zIni()};ver();revela(x1,y1,130);zeraCor()}

/* lago: gelo fino, trilha firme e, depois do fogo, água */
const naTrilha=(x,y,w=34)=>{const T=S.lago.tr;for(let i=1;i<T.length;i++){const[a,b]=T[i-1],[c,d]=T[i],X=c-a,Y=d-b,t=clamp(((x-a)*X+(y-b)*Y)/(X*X+Y*Y),0,1);if(Math.hypot(a+X*t-x,b+Y*t-y)<w)return true}return false};
const ondeL=(x,y)=>{const l=S.lago,d=Math.hypot(x-l.x,y-l.y);return d<l.ri-6?2:d<l.r+4?1:0},noLago=(x,y)=>!!S.lago&&ondeL(x,y)===1;
const cortaL=(ax,ay,bx,by2)=>{const l=S.lago,X=bx-ax,Y=by2-ay,t=clamp(((l.x-ax)*X+(l.y-ay)*Y)/(X*X+Y*Y||1),0,1);return Math.hypot(ax+X*t-l.x,ay+Y*t-l.y)<l.r+12};
function volta(ax,ay,bx,by2){if(!cortaL(ax,ay,bx,by2))return[];const l=S.lago,a0=Math.atan2(ay-l.y,ax-l.x);let d=Math.atan2(by2-l.y,bx-l.x)-a0;d=Math.atan2(Math.sin(d),Math.cos(d));const n=Math.max(2,Math.ceil(Math.abs(d)/.28)),P2=[];for(let i=0;i<=n;i++){const q=a0+d*i/n;P2.push([l.x+Math.cos(q)*(l.r+32),l.y+Math.sin(q)*(l.r+32)])}
 const o=[];let x=ax,y=ay;for(let i=0;i<=n;i++){let k=n;while(k>i&&cortaL(x,y,...P2[k]))k--;o.push(P2[k]);[x,y]=P2[k];i=k;if(!cortaL(x,y,bx,by2))break}return o}
// caminho conhecido: todo mundo contorna o lago e só atravessa pela trilha firme
function via(u,tx2,ty2){const l=S.lago,a=ondeL(u.x,u.y),b=ondeL(tx2,ty2),T=l.tr,n=T.length-1;if((a===2&&b===2)||(a!==1&&b===1&&!naTrilha(tx2,ty2,60)))return null;if(!a&&!b){const v=volta(u.x,u.y,tx2,ty2);return v.length?[...v,[tx2,ty2]]:null}
 const ki=(p,x,y)=>p===0?0:p===2?n:T.reduce((m,q,i)=>Math.hypot(q[0]-x,q[1]-y)<Math.hypot(T[m][0]-x,T[m][1]-y)?i:m,0),i=ki(a,u.x,u.y),j=ki(b,tx2,ty2);if(i===j&&a===1&&b===1)return null;
 const q=[];if(!a)q.push(...volta(u.x,u.y,...T[0]));for(let k=i;i<=j?k<=j:k>=j;k+=i<=j?1:-1)q.push(T[k]);if(!b)q.push(...volta(...T[0],tx2,ty2));q.push([tx2,ty2]);return q}
// tocar na água leva até a beirada
function naBeira(x){if(!noLago(x.tx,x.ty)||(S.lago.st<2&&!S.lago.st)||naTrilha(x.tx,x.ty,30))return;const l=S.lago,a=Math.atan2(x.ty-l.y,x.tx-l.x),d=Math.hypot(x.tx-l.x,x.ty-l.y),r=d-l.ri<l.r-d?l.ri-34:l.r+26;x.tx=l.x+Math.cos(a)*r;x.ty=l.y+Math.sin(a)*r}
const querLenha=o=>falta3(o)>0&&!o.aceso&&!turno();
function racha(){const l=S.lago;if(l.st>1)return;const G=S.u.filter(u=>noLago(u.x,u.y)&&!naTrilha(u.x,u.y,40));for(const u of G){const V=G.filter(v=>dist(u,v)<95);if(V.length<3)continue;const x=V.reduce((s,v)=>s+v.x,0)/V.length,y=V.reduce((s,v)=>s+v.y,0)/V.length;S.bur.push({x,y,l:26});shake=.35;sfx('racha');
  for(const v of V){po(v.x,v.y-10,'#8fdcff',9);const c=S.b[0];v.x=c.x+rnd(-46,46);v.y=c.y+70;v.carry=0;v.hv=0;v.rota=null;setU(v,'idle')}aviso(l.st?'Ploft! O gelo rachou. Usem a trilha firme!':'Ploft! O gelo fino só aguenta dois por vez. Todos voltaram para se secar.','gelo',()=>foco({x,y}),1);
  if(!S.gd.racha){S.gd.racha=1;depois(1.2,()=>dialogo([{t:'O gelo do lago é fino e só aguenta dois de cada vez. Quem fez aquelas pegadinhas deve conhecer um caminho firme...',img:neve2()?'pegada':'borrachinha'}]))}return}}

/* fogueiras gigantes */
function poeLenha(b,n){const q=Math.min(n,falta3(b));b.le+=q;txt(b.x,b.y-96,`${Math.floor(b.le)}/${b.pr}`,'#c25a1c');po(b.x,b.y-30,'#a86a3c',5);if(!b.aceso&&!falta3(b))acende(b)}
function acende(b){b.aceso=S.t;b.hp=B.gigante.hp;sfx('fogo');shake=.4;for(let i=0;i<5;i++)po(b.x+rnd(-30,30),b.y-40-i*14,['#ffe45c','#ff8a24','#fff'][i%3],9);foco({x:b.x,y:b.y-20});const n=acesas(),k=S.g3.indexOf(b.id),nova=n>S.fg;if(nova){S.fg=n;aplica(2);if(neve2()&&n===2)momento('beto');if(n===1)depois(9,()=>aviso('A nave já pode formar Foguistas: a lanterna deles aquece quem anda perto.','foguista',()=>{sheet=0;sel=[S.b[0]];foco(S.b[0]);dock()}))}
 for(const u of S.u)if(dist(u,b)<260)fala(u,um(['Uhuuu!','Que quentinho!','Conseguimos!']),2.6);
 if(k===1)derrete();if(nova)faixaT(tx('{0} de 3',n),tx('Fogueira gigante acesa!'));
 if(n>2&&!S.raid&&!S.neve)depois(5,()=>atacaFogo(b.id),'final',b.id)}
function derrete(){const l=S.lago;l.st=2;S.bur=[];for(const u of[...S.u,...S.e])if(noLago(u.x,u.y)&&!naTrilha(u.x,u.y,30)){const a=Math.atan2(u.y-l.y,u.x-l.x),r=Math.hypot(u.x-l.x,u.y-l.y)<(l.r+l.ri)/2?l.ri-34:l.r+26;u.x=l.x+Math.cos(a)*r;u.y=l.y+Math.sin(a)*r;u.rota=null}}
function apagaF(b){b.aceso=0;b.le=Math.round(b.pr*.6);b.hp=B.gigante.hp;po(b.x,b.y-40,'#8d96aa',22);sfx('boom');aviso(turno()?'A fogueira apagou! Mande alguém de casaco de pele para acender.':'A fogueira apagou! Leve mais lenha para acender de novo.','gigfria',()=>foco(b),1)}
// a única invasão: elas correm para a última chama
function atacaFogo(id){const b=by[id]||gigs()[2];if(S.raid||!b)return;S.raid=1;S.ult=b.id;dialogo([{t:'As Borrachas viram a luz! Elas vêm com tudo para apagar a última chama.',img:'borracha'},{t:'Leve todos os soldados para perto do fogo. Se a chama aguentar, o planeta inteiro descongela!',img:'gigante'}],()=>{S.levas=2;S.tL=0;leva(b,['borracha','borracha','serra','borracha','robozinho','borracha','serra']);S.wave++;perigo();aviso('As Borrachas querem apagar o fogo!','borracha',()=>{const e=ondas()[0];e&&foco(e)},1)})}
// a invasão tem o tamanho que elas conseguiram crescer
function leva(b,T){S.levas--;const nf=baseF()?nivelF():1;T=nf<2?T.slice(0,-2):nf>2?[...T,'robozinho','serra']:T;const o=baseF(),a=(o?Math.atan2(o.y-b.y,o.x-b.x):Math.atan2(b.y,b.x))+(S.levas?0:1);T.forEach((t,i)=>{let x,y;for(let k=0;k<12;k++){const q=a+(i-3)*.17+(k*.4)*(k%2?1:-1),r=500+i%3*45;x=b.x+Math.cos(q)*r;y=b.y+Math.sin(q)*r;if(Math.hypot(x,y)<R-60&&!noLago(x,y))break}const e=nasceE(t,{x,y});e.x=x;e.y=y;e.alvo=b.id})}
function vence(){S.raid=2;S.venceu=S.t;for(const e of S.e.slice()){po(e.x,e.y-15,'#ff9fb8',8);rem('e',e)}for(const b of S.b.slice())if(B[b.t].foe){po(b.x,b.y-20,'#ff9fb8',12);rem('b',b)}S.ia=null;S.iaFim=1;S.lago.st=2;
 const b=by[S.ult]||gigs()[2];S.bo.some=0;S.bo.x=b.x+92;S.bo.y=b.y+46;S.bo.v=0;S.bo.face=-1;foco(b);sfx('done');[523,659,784,988,1175,1318].forEach((f,i)=>nota(f,.9,'sine',.04,.3+i*.16));faixaT(tx('Gelo Azul'),tx('O planeta descongelou!'));
 PR.cap=Math.max(PR.cap,2);guardaPR();salvar();depois(7.5,TAREFA.fimhq,'fimhq')}

/* pegadas e a Borrachinha */
const TX_PE=[['Pegadinhas pequenas, e um sol desenhado na neve. Nenhum de nós fez isso... Quem será?','Vamos seguir o rastro!'],
 ['As pegadas atravessam o lago por um caminho de gelo firme. Agora a nossa turma sabe por onde passar!',''],
 ['Outro desenho, e desta vez parece um aviso: a última fogueira está cheia de Borrachas.','Melhor formar soldados no Quartel antes de subir.']];
function achaPe(p){if(neve2())return achaPeN(p);S.pe[p.i]=1;sfx('done');if(p.i===1&&!S.lago.st){S.lago.st=1;S.bur=[]}if(p.i===2){const b=gigs()[2];revela(b.x,b.y,230)}foco(p);
 dialogo(TX_PE[p.i].filter(Boolean).map((t,i)=>({t,img:i?p.i===2?'quartel':'borrachinha':p.i===2?'gigfria':'pegada'})))}
function andaBo(dt){const b=S.bo;if(!b||S.venceu||b.some)return;if(neve2()&&b.i>=b.A.length-1&&!(b.v>0))return;if(b.v>0){b.v-=dt;const d=Math.hypot(b.dx,b.dy)||1;b.x+=b.dx/d*150*dt;b.y+=b.dy/d*150*dt;b.face=b.dx>0?1:-1;if(tick%5===0)po(b.x,b.y,'#fff',1);if(b.v<=0){po(b.x,b.y-14,'#fff',12);b.i++;const q=b.A[b.i];if(q){b.x=q[0]+28;b.y=q[1]+16}else b.some=1}return}
 if(perto(b,S.u,()=>1,135)){const q=b.A[b.i+1]||[b.x+Math.sign(b.x)*300,b.y];b.dx=q[0]-b.x;b.dy=q[1]-b.y;b.v=1.7;nota(990,.09,'sine',.04);nota(1320,.12,'sine',.04,.09)}}
// o calor soltou alguém ou alguma coisa
function solta2(p){p.gelo=0;po(p.x,p.y-20,'#bfeaff',16);sfx('racha');
 if(!(S.avG>S.t)){S.avG=S.t+8;aviso('O gelo derreteu e soltou uma surpresa!',p.t,()=>foco(p))}}

/* coisas marcadas para daqui a pouco, que também sobrevivem ao salvar */
let agenda=[];const depois=(t,fn,nome,v)=>{agenda.push({t:S.t+t,fn,s:S,nome});if(nome)S.ag={n:nome,t:S.t+t,v}};
const TAREFA={final:v=>atacaFogo(v),fimhq:()=>{sel=[];sheet=0;abreHQ(()=>mapa(1),3)}};
function retoma(){agenda=[];if(S.cap===2&&S.ag){const q=S.ag;agenda.push({t:q.t,fn:()=>TAREFA[q.n](q.v),s:S,nome:q.n})}if(S.cap===2&&S.abre)depois(1.5,falaGelo);if(S.cap===3&&S.abre)depois(1.5,falaVale);if(S.cap===4&&S.abre)depois(1.5,falaEscuro)}
// roda cinco vezes por segundo
function gelo(dt){if(dlg||hq)return;for(const a of agenda.slice())if(a.s!==S)agenda.splice(agenda.indexOf(a),1);else if(S.t>=a.t){agenda.splice(agenda.indexOf(a),1);if(a.nome)S.ag=null;a.fn();return}
 for(const h of S.bur)h.l-=dt;S.bur=S.bur.filter(h=>h.l>0);racha();
 if((S.tg=(S.tg||0)+dt)<.6)return;S.tg=0;
 const F=S.u.filter(u=>u.t==='foguista');for(const u of S.u){const f=!vestido(u)&&u.t!=='foguista'&&u.t!=='batedor'&&!S.venceu&&vidaEm(u.x,u.y)<22&&!(S.lago.st>1&&noLago(u.x,u.y))&&!F.some(q=>dist(q,u)<135);u.fr=f?1:0;if(f&&naTela(u)&&Math.random()<.05&&(calado.get(u.id)||0)<S.t)fala(u,um(DIZ.frio),2.4)}
 if(!S.gd.frio&&S.t>22){const u=S.u.find(u=>u.fr);if(u){S.gd.frio=1;fala(u,'Brrr!',4);return dialogo([{t:'Longe do fogo, a gente anda devagarinho. Fogueiras pequenas no caminho resolvem!',img:'fogueira'}])}}
 for(const p of S.p.slice()){if(p.gelo&&p.t!=='borrachinha'&&vidaEm(p.x,p.y)>35)solta2(p);if(p.t==='pegada')p.sig=S.u.some(u=>dist(u,p)<(u.t==='batedor'?620:330))||p.dica}
 const m=gigs()[2];if(!S.limpo&&m&&!presa(m)){S.limpo=1;sfx('done');aviso('A última fogueira está livre! Leve lenha.','gigante',()=>foco(m))}
 if(S.raid===1&&S.levas>0){S.tL+=.6;if(S.tL>32||(S.tL>9&&!ondas().length)){leva(by[S.ult]||m,['borracha','serra','borracha','tanque','borracha','robozinho','serra','borracha']);perigo();aviso('Vem mais uma leva, a última! Segurem firme!','borracha',()=>{const e=ondas()[0];e&&foco(e)},1)}}
 else if(S.raid===1&&S.levas===0&&!ondas().length&&acesas()>2)vence()}
// levar lenha guardada até a fogueira; se acabar, corta mais por perto
function abastece(u,o,dt,sp){if(!o||!querLenha(o))return setU(u,'idle');if(presa(o)){setU(u,'idle');return aviso('Tem Borrachas em volta dessa fogueira. Mande soldados primeiro!','borracha',()=>foco(o),1)}
 if(u.hv&&u.cr==='lenha'){if(anda(u,o.x,o.y,B.gigante.r+16,dt,sp,o.id)){poeLenha(o,u.n);u.hv=0;u.w=0;sfx('drop')}return}
 if(S.res.lenha<1){const n=perto(o,S.n,n=>n.t==='lenha'&&visto(n.x,n.y),520)||perto(u,S.n,n=>n.t==='lenha'&&visto(n.x,n.y));if(n&&U[u.t].rate?.lenha)return colher(u,n);return setU(u,'idle')}
 if(S.mt&&alt(o.x,o.y)&&!escala(u))return setU(u,'idle');
 const h=perto(u,S.b,b=>b.t!=='gigante'?b.done&&B[b.t].drop?.includes('lenha'):b.aceso);if(!h)return setU(u,'idle');if(anda(u,h.x,h.y,B[h.t].r+14,dt,sp,h.id)){const a=S.u.reduce((s,v)=>s+(v.st==='abast'&&v.tg===o.id&&v.hv?v.n:0),0),n=Math.min(U[u.t].cap||8,Math.floor(S.res.lenha),Math.ceil(falta3(o)-a));if(n<1)return setU(u,'idle');S.res.lenha-=n;u.n=n;u.cr='lenha';u.hv=1;u.carry=0}}
const mandaLenha=(L,o)=>{for(const u of L){if(u.hv&&u.cr!=='lenha')u.hv=0;setU(u,'abast',o.id)}
 // conta para onde eles vão primeiro: buscar o que está guardado ou cortar mais
 const q=L.filter(u=>!u.hv),u=q[0];if(!u)return;if(S.res.lenha<1)return aviso('Acabou a lenha guardada. Eles vão cortar mais!','lenha');const h=perto(u,S.b,b=>b.t!=='gigante'?b.done&&B[b.t].drop?.includes('lenha'):b.aceso),n=h?.t==='gigante';if(h?.t==='deposito'){fala(u,'Indo buscar lenha!',3.2);return aviso('Indo buscar lenha na barraca','lenha',()=>foco(h))}fala(u,n?'Indo buscar lenha!':'Indo buscar lenha na nave!',3.2);aviso(n?'Indo buscar lenha na fogueira gigante acesa':'Indo buscar lenha na nave','lenha',()=>h&&foco(h))};
function chamaLenha(o){if(turno())return chamaCuida(o);const q=S.u.filter(u=>!u.gel&&U[u.t].rate?.lenha&&u.st!=='abast'&&(!S.mt||escala(u)||!alt(o.x,o.y))).sort((a,b)=>((!a.fica||a.nasc)&&(a.st==='idle'||a.st==='fogo')?0:500)+dist(a,o)-((!b.fica||b.nasc)&&(b.st==='idle'||b.st==='fogo')?0:500)-dist(b,o)).slice(0,3);if(!q.length){if(S.mt&&alt(o.x,o.y))friaLa();return sfx('no')}mandaLenha(q,o);sfx('ok')}

/* missões e objetivo */
const pctF=i=>{const b=gigs()[i];return!b?0:b.aceso||(S.raid&&i===S.g3.indexOf(S.ult))?100:Math.min(99,Math.floor(b.le/b.pr*100))};
CAPS[2]={n:'O fogo dorme',pg:0,res:['comida','lenha','gelo','ferro'],b:['fogueira','casinha','plantacao','estufa','mina','jardim','quartel','enfermaria'],m:[
 ['Junte 30 de lenha das árvores congeladas',()=>S.tot.lenha,30,'lenha',{comida:20},1,'lenha'],
 ['Faça uma Fogueira no caminho da primeira fogueira gigante',()=>have('fogueira'),1,'g0',{comida:20},1,'fogueira'],
 ['Leve lenha e acenda a fogueira do vale',()=>pctF(0),100,'g0',{comida:40},1,'g0'],
 ['Siga as pegadas estranhas na neve',()=>S.lago.st?2:S.pe[0]?1:0,2,'pegada',{lenha:20,comida:20},2,'pegadas'],
 ['Acenda a fogueira da ilha, no meio do lago',()=>pctF(1),100,'g1',{comida:40,ferro:30},2,'g1'],
 ['Tenha 5 soldados para subir a montanha',()=>exer().length,5,'quartel',{comida:30},3,'soldados'],
 ['Tire as Borrachas da fogueira da montanha',()=>S.limpo?1:0,1,'g2',{comida:30,lenha:30},3,'limpa'],
 ['Acenda a última fogueira',()=>pctF(2),100,'g2',{comida:30},3,'g2'],
 ['Proteja a chama até a última Borracha ir embora',()=>S.venceu?1:0,1,'g2',{},3,'defesa']]};
OBJ[2]={onde:'Objetivo no Gelo Azul',nome:'Acender 3 fogueiras gigantes',porque:'O fogo deste planeta dormiu e tudo congelou. Com as três fogueiras acesas, o gelo derrete e a vida volta.',img:'q4',ic:'gigante',
 l:()=>{const G=gigs().map(b=>b.aceso?1:0);return[['Fogueira do vale',G[0],1],['Fogueira da ilha, no lago',G[1],1],['Fogueira da montanha',G[2],1],['Proteger a última chama',S.venceu?1:0,1]]}};
function miraMis(h){if(lado())return miraE(h);if(vale())return miraV(h);if(neve2()){const o=miraN(h);if(o!==undefined)return o}if(h==='pegada')return S.p.filter(p=>p.t==='pegada').sort((a,b)=>a.i-b.i)[0]||S.lago;if(/^g\d/.test(h))return gigs()[+h[1]];if(h==='quartel')return S.b.find(b=>b.t==='quartel')||S.b[0];return perto(S.b[0],S.n,n=>n.t===h&&visto(n.x,n.y))}
const faixaT=(a,b)=>{$('toasts').innerHTML='';document.querySelectorAll('.faixa').forEach(e=>e.remove());const d=document.createElement('div');d.className='faixa';d.innerHTML=`<small>${a}</small>${b}`;$('hud').append(d);setTimeout(()=>d.remove(),3600)};
const falaGelo=()=>dialogo([{t:'Que susto! A blindagem da Lua aguentou o frio, mas não uma tempestade de gelo. O motor congelou!',img:'nave3',cara:'ninaT'},{t:'Para decolar daqui, a gente precisa de uma blindagem mais forte. O Beto deve ter deixado páginas por aqui!',img:'pagina'},{t:'E está muito frio! Vamos começar juntando lenha para acender a fogueira gigante do vale.',img:'gigfria'}],()=>{S.abre=0;bandeira()});
const abreGelo=()=>{S.abre=1;abreHQ(p=>{const vai=()=>{faixaT(tx('Capítulo {0}',2),tx('Gelo Azul'));depois(3.2,()=>falaGelo())};pousa(vai)},2)};
