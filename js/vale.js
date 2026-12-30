/* ---------- capítulo 3: Vale dos Cristais. Quase tudo está preso em cristal, e só a Borrachinha apaga. Numa caverna, a turma aprende engenharia ---------- */
// S.vv: versão do vale · S.so: cristalões que não dão passagem · S.rio: rios de luz · S.cav: a caverna · S.fora: o vale guardado enquanto a turma está lá dentro
const vale=()=>S.cap===3,GASTO=13,ESFREGA=2.3,RCAV=1150,LTORRE=520,longeT=(t,x,y)=>S.vv&&t==='torre'&&Math.hypot(x,y)>LTORRE,bor=()=>S.u.find(u=>u.t==='borrachinha');
const apagavel=p=>p.t==='capa'||p.t==='tampa'||(p.t==='caverna'&&!p.ab);
REGRAS.v={B:{capsula:{n:'Nave',hp:1000,makes:['explorador','batedor'],d:'A nave pousada é a nossa casa aqui. Se ela for destruída, a fase recomeça.'},
  enfermaria:{cost:{ferro:60,cristal:30},un:['cristal',60]},oficina:{cost:{ferro:90,cristal:30},un:['eng',1],d:'Aqui se montam as peças do propulsor. Também forma construtores.'},quartel:{cost:{ferro:80,cristal:20},un:['cristal',30]},laboratorio:{cost:{ferro:70,cristal:30},un:['cristal',50],d:'Forma cientistas. Só eles aplicam melhorias na turma e nas construções.'},torre:{cost:{ferro:45,cristal:12},un:['ferro',60],d:'Atira sozinha em quem chegar perto. Só funciona perto da nave, que dá energia para ela.'}},
 U:{medica:{cost:{comida:35,cristal:8}}}};
RITMO[3]={0:[2,2,3,1],1:[2,3,4,1.1],2:[3,4,4,1.2],3:[3,5,5,1.3]};

/* o que não dá passagem: cristalões no vale, paredes e tampas na caverna */
const chaoCav=(x,y,m=0)=>S.cav.sala.some(q=>Math.hypot(x-q[0],y-q[1])<q[2]-m)||S.cav.tun.some(([a,b,c,d,w])=>{const X=c-a,Y=d-b,t=clamp(((x-a)*X+(y-b)*Y)/(X*X+Y*Y),0,1);return Math.hypot(a+X*t-x,b+Y*t-y)<w-m});
const bloq=(x,y,m=0)=>S.fora?!chaoCav(x,y,m)||S.p.some(p=>p.t==='tampa'&&Math.hypot(p.x-x,p.y-y)<58+m):S.so.some(c=>Math.hypot(c.x-x,c.y-y)<c.r+m);
const muro=(x1,y1,x2,y2)=>{const n=Math.ceil(Math.hypot(x2-x1,y2-y1)/13);for(let i=1;i<n;i++)if(bloq(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,10))return true;return false};
function marcaV(G,cel,X,Y){if(S.fora){for(let i=0;i<G.length;i++)if(Math.hypot(X(i),Y(i))>R||bloq(X(i),Y(i),8))G[i]=1;return}for(const c of S.so)for(let y=c.y-c.r-45;y<=c.y+c.r+45;y+=RC)for(let x=c.x-c.r-45;x<=c.x+c.r+45;x+=RC){const i=cel(x,y);if(Math.hypot(X(i)-c.x,Y(i)-c.y)<c.r+15)G[i]=1}}
function parede(u,ox,oy){if(!bloq(u.x,u.y,8))return;if(S.fora){if(bloq(ox,oy,8)){const q=naLivre({x:ox,y:oy},10);u.x=ox+clamp(q.x-ox,-3,3);u.y=oy+clamp(q.y-oy,-3,3)}else if(!bloq(u.x,oy,8))u.y=oy;else if(!bloq(ox,u.y,8))u.x=ox;else{u.x=ox;u.y=oy}return}
 for(const c of S.so){const X=u.x-c.x,Y=u.y-c.y,d=Math.hypot(X,Y)||1;if(d<c.r+8){u.x=c.x+X/d*(c.r+8);u.y=c.y+Y/d*(c.r+8)}}}
// o lugar livre mais perto de um ponto
function naLivre(w,m=14){if(!bloq(w.x,w.y,m))return w;for(let k=1;k<260;k++){const a=k*.7,r=6+k*2.6,x=w.x+Math.cos(a)*r,y=w.y+Math.sin(a)*r;if(Math.hypot(x,y)<R-50&&!bloq(x,y,m))return{x,y}}return{x:0,y:90}}
const noRio=(x,y)=>S.rio.some(P2=>P2.some(([a,b],i)=>{if(!i)return false;const[c,d]=P2[i-1],X=a-c,Y=b-d,t=clamp(((x-c)*X+(y-d)*Y)/(X*X+Y*Y||1),0,1);return Math.hypot(c+X*t-x,d+Y*t-y)<27}));
const veloV=u=>{if(S.fora)return 1;if((tick+u.id)%8===0)u.ri=noRio(u.x,u.y)?1:0;return u.ri?1.35:1};

/* o mapa do vale */
function mundoVale(){const a=rnd(0,TAU),em=(q,r)=>[Math.cos(q)*r,Math.sin(q)*r];S.res={comida:70,ferro:0,gelo:0,cristal:0,helio:0,lenha:0,la:0,pele:0};S.tot={...S.res,comida:0};Object.assign(S,{vv:2,guia:99,avisou:1,fg:0,gd:{},so:[],rio:[],apg:0,pv:0,eng:0,evo:0,prop:0,mu:[],prI:250,nA:0,fora:null,cav:null});newB('capsula',0,0);
 // dois rios de luz atravessam o planeta, um de cada lado da base
 for(const[q,af]of[[a+.4,430],[a+3.3,820]]){const P2=[],ux=Math.cos(q),uy=Math.sin(q);for(let i=0;i<=34;i++){const t=(i/34*2-1)*(R-30),d=af+Math.sin(i*.55+q)*130,x=ux*d-uy*t,y=uy*d+ux*t;if(Math.hypot(x,y)<R-18)P2.push([Math.round(x),Math.round(y)])}S.rio.push(P2)}
 // a caverna fica na beirada, tampada por cristais
 const[cx,cy]=em(a+2.6,2170);add('p',{k:'p',t:'caverna',x:cx,y:cy,g:3,m:3,v:1});
 for(let i=0,k=0;i<30&&k<900;k++){const[x,y]=em(rnd(0,TAU),430+Math.sqrt(Math.random())*1850),r=rnd(48,112);if(livre(x,y,r,70)){S.so.push({x,y,r,v:i%3});i++}}
 // a turma desce com o mesmo nome e a mesma profissão. A Borrachinha vem sempre
 const T=(PR.trip2||[]).map((t,i)=>[t,PR.nom2?.[i]]).filter(([t])=>U[t]&&!/piloto|foguista|fazendeiro|borrachinha/.test(t)).slice(0,4);if(!T.some(q=>q[0]==='batedor'))T.push(['batedor',T.some(q=>q[1]==='Tita')?undefined:'Tita']);while(T.filter(q=>q[0]==='explorador').length<(T.length>4?2:3))T.push(['explorador']);T.push(['borrachinha','Borrachinha']);
 const NI=T.find(q=>q[1]==='Nina'&&q[0]==='explorador')||T.find(q=>q[0]==='explorador'&&!q[1])||T.find(q=>q[0]==='explorador');T.forEach((q,i)=>{const w=.35+i*.42,u=newU(q[0],Math.cos(w)*80,Math.sin(w)*74+14);if(q[1])u.nome=q[1];if(q===NI){u.nome='Nina';S.nina=u.id}if(q[0]==='borrachinha')u.en=100});
 const no=(t,x,y,q,preso)=>preso?prendeV(t,x,y,{a:q,nm:q}):newN(t,x,y,q),lugar=(r0,r1,a0,f)=>{for(let k=0;k<90;k++){const[x,y]=em(a0===undefined?rnd(0,TAU):a0+rnd(-.35,.35),rnd(r0,r1));if(livre(x,y,30,26))return f(x,y)}};
 const grupo=(t,r0,r1,n,q,preso,a0)=>lugar(r0,r1,a0,(X,Y)=>{for(let i=0;i<n;i++)for(let k=0;k<20;k++){const x=X+(i?rnd(-95,95):0),y=Y+(i?rnd(-75,75):0);if(livre(x,y,30,8)){no(t,x,y,Math.round(q*rnd(.8,1.2)),preso);break}}});
 // perto de casa sobra um pouco livre; o resto do vale está preso
 grupo('ferro',150,200,1,150,0,a+2);grupo('ferro',200,270,2,170,0);grupo('ferro',230,330,2,170,0,a+4);grupo('fruta',190,280,2,130,0);grupo('cristal',215,280,1,150,1,a+5);grupo('cristal',240,330,1,150,0,a+1);grupo('ferro',290,380,2,220,1);grupo('cristal',330,430,2,180,1);
 for(let i=0;i<8;i++)grupo('ferro',450+i*200,650+i*210,3,260,i%4!==3);for(let i=0;i<9;i++)grupo('cristal',430+i*170,640+i*190,3,220,i%4!==1);for(let i=0;i<9;i++)grupo('fruta',400+i*180,600+i*200,2,180,i%3!==0);for(let i=0;i<6;i++)grupo('helio',620+i*210,860+i*220,2,170,1);
 for(let i=0;i<3;i++)lugar(760+i*430,1060+i*450,a+.6+i*2.1,(x,y)=>prendeV('pagina',x,y));for(let i=0;i<8;i++)lugar(380+i*190,560+i*210,undefined,(x,y)=>prendeV('bau',x,y));for(let i=0;i<3;i++)lugar(560+i*450,880+i*470,undefined,(x,y)=>prendeV('mirante',x,y));for(let i=0;i<4;i++)poi('bau',500+i*300,800+i*330);
 fundaBase(a+5.7,1500,1750);cam={x:0,y:-10,z:zIni()};ver();zeraCor()}
const prendeV=(nt,x,y,o={})=>add('p',{k:'p',t:'capa',nt,x,y,g:1,m:1,v:1,...o});

/* descoberta: ninguém conta que a Borrachinha apaga. Quem tenta pegar uma coisa presa não consegue, e a Nina tem uma ideia */
const sabe=()=>!!(S.gd?.sabe||S.apg>0);
function tentaCristal(p,us){const b=bor(),L=us.filter(u=>u!==b);if(sabe()||S.gd.ideia||(us.length&&!L.length))return chamaBor(p);
 if(!L.length)L.push(perto(p,S.u,u=>U[u.t].build)||perto(p,S.u,u=>u!==b));const u=L[0];if(!u)return chamaBor(p);L.forEach((v,i)=>{ordena(v);setU(v,'move',0,8);v.tx=p.x+(i-(L.length-1)/2)*34;v.ty=p.y+40+i%2*14});S.tent={p:p.id,u:u.id,t:S.t};sfx('ok');foco(p)}
function passaTent(){const q=S.tent,p=by[q.p],u=by[q.u];if(!p||!u||!apagavel(p)){S.tent=null;return}const perto1=dist(u,p)<82;if(!perto1&&S.t-q.t<25)return;
 if(!q.bate){q.bate=S.t;u.face=p.x>u.x?1:-1;u.wk=1.6;foco(p);fala(u,'Ué, não sai!',2.4)}if(S.t-q.bate<1.7){u.wk=.4;po(p.x+rnd(-20,20),p.y-rnd(10,50),'#ffffff',3);sfx('pick');return}
 S.tent=null;S.gd.ideia=1;dialogo([{t:'Está preso! Esse cristal é tão duro que nem a picareta risca.',img:'casulo',cara:'ninaT'},{t:'Hmm... será que a Borrachinha consegue apagar?',img:'borrachinha'}],()=>{const b=bor();if(b){sheet=0;sel=[b];foco({x:(b.x+p.x)/2,y:(b.y+p.y)/2});dock()}})}
/* a Borrachinha apaga. O tamanho dela é a energia: cada apagada gasta um pedacinho */
function chamaBor(p){const u=bor();if(!u||!p)return sfx('no');u.nasc=0;u.fica=0;if(u.en<GASTO){u.ap=p.id;setU(u,'cresce',0);fala(u,'Estou pequenininha! Já volto.',3);sfx('ok');return}u.ap=0;setU(u,'apaga',p.id);po(p.x,p.y,'#ffb3c7',8);fala(u,um(['Deixa comigo!','Eu apago!','Nhec nhec nhec!']),2.6);sfx('ok')}
const quenteB=u=>perto(u,S.b,b=>b.done&&(b.t==='fogueira'||b.t==='capsula'));
function apagaU(u,o,dt,sp){if(!o||!apagavel(o))return setU(u,'idle');if(u.en<GASTO){u.ap=o.id;fala(u,'Encolhi! Vou descansar no calor.',3);return setU(u,'cresce',0)}
 const al=o.t==='tampa'?86:o.t==='caverna'?64:40;if(!u.esf&&!anda(u,o.x,o.y+(o.t==='tampa'?0:26),al,dt,sp,0))return;if(!u.esf){u.esf=1;if(!S.gd.esf){S.gd.esf=1;foco({x:o.x,y:o.y-20})}}
 u.wk=.2;if(((u.som9=(u.som9||0)-dt))<=0&&naTela(o)){u.som9=.24;sopra(.17,.03,2300,1100,'bandpass',0,1.4)}
 u.ra=(u.ra||0)+dt/ESFREGA;o.pr=clamp((o.m-o.g+Math.min(1,u.ra))/o.m,0,.98);if(u.ra<1)return;u.ra=0;u.en-=GASTO;o.g--;po(o.x,o.y-30,'#ffffff',12);sfx('drop');if(o.g<1)apagou(o,u)}
function cresceU(u,dt,sp){const b=quenteB(u);if(!b)return setU(u,'idle');const q=u.id*1.7;if(!anda(u,b.x+Math.cos(q)*(B[b.t].r+26),b.y+20+Math.abs(Math.sin(q))*20,14,dt,sp,b.id))return;u.en=Math.min(100,u.en+(b.nv>1?16:8)*dt);if(u.en<100)return;const p=by[u.ap];u.ap=0;fala(u,'Cresci de novo!',2.4);if(p&&apagavel(p))setU(u,'apaga',p.id);else setU(u,'idle')}
function apagou(o,u){const nova=!sabe();sfx('racha');shake=.2;S.apg++;S.gd.sabe=1;S.tent=null;if(nova){aplica(3);depois(1,()=>dialogo([{t:'Funcionou! A Borrachinha apaga os cristais! Quanta coisa a gente pode soltar agora...',img:'borrachinha'},{t:'Ela encolheu um pouquinho. Perto do fogo ou da nave, cresce de novo!',img:'fogueira'}]))}u.esf=0;setU(u,'idle');for(let i=0;i<4;i++)po(o.x+rnd(-30,30),o.y-14-i*14,['#8fdcd6','#f79ac4','#a99cf2','#fff'][i],8);[784,988,1318].forEach((f,i)=>nota(f,.35,'sine',.035,i*.08));
 if(o.t==='caverna'){o.ab=S.t||1;S.cavAb=1;sfx('done');return depois(.8,()=>dialogo([{t:'A caverna abriu! Está escuro lá dentro... Vamos com a Borrachinha e mais alguns amigos.',img:'caverna'},{t:'Toque na entrada quando a turma estiver pronta.',img:'escudeiro'}]))}
 rem('p',o);if(o.t==='tampa')return;
 if(o.nt==='pagina')return paginaV(++S.pv);if(o.nt==='bau'||o.nt==='mirante'){add('p',{k:'p',t:o.nt,x:o.x,y:o.y})}else{newN(o.nt,o.x,o.y,o.a);S.n.at(-1).m=o.nm;if(o.nt==='helio'&&!S.gd.helio){S.gd.helio=1;aviso('Hélio! Só mineradores sabem coletar.','helio')}}
 // continua sozinha no que estiver do lado
 const p=perto(o,S.p,p=>p.t==='capa'&&visto(p.x,p.y),190);if(p&&u.en>=GASTO)setU(u,'apaga',p.id)}

/* páginas do Beto deste mundo */
const TX_PV=['Dia 26. O Vale dos Cristais é lindo! Mas os cristais crescem por cima de tudo: das pedras, das frutas e até das minhas folhas.','Dia 29. A minha pista leva ao Lado Escuro, longe demais para este motor. Vou precisar de um propulsor mais forte.','Dia 33. Aprendi engenharia numa caverna, na beirada do vale! Deixei um caderno lá dentro, para quem vier depois.'],AP_V=['Só a Borrachinha apaga esses cristais.','Para seguir o Beto, precisamos de um propulsor novo.','A entrada da caverna ficou marcada no mapa!'];
const folhaV=i=>`<div class="folha paper"><img src="${IM['pv'+i]}" alt=""><p>${tx(TX_PV[i])}</p><i class="assina">Beto</i></div>`;
function paginaV(n){PR.pv=Math.max(PR.pv||0,n);guardaPR();sfx('done');dk='';if(n>2){const c=(S.fora?S.fora.p:S.p).find(p=>p.t==='caverna');if(c)c.sig=c.dica=1}pop1(`<h2>${tx('Página do Beto no vale: {0} de 3',n)}</h2>${folhaV(n-1)}<p class="prox"><b>${tx('O que aprendemos')}</b>${tx(AP_V[n-1])}</p><button class="go paper" data-m="ok">${tx('Guardar no caderno')}</button>`)}

/* a caverna: outro mapa, guardado dentro da partida */
function geraCav(){const sx=Math.random()<.5?1:-1,sy=Math.random()<.5?1:-1,Q={A:[0,0,175],B:[470,-70,140],C:[520,-540,180],D:[20,-660,215],E:[900,-360,115],F:[-440,170,135],G:[-450,-300,125]},sala=[],tun=[];for(const k in Q){const[x,y,r]=Q[k];Q[k]=[x*sx,y*sy,r];sala.push(Q[k]);for(let i=0;i<4;i++){const a=i*1.6+rnd(0,1);sala.push([Q[k][0]+Math.cos(a)*r*.55,Q[k][1]+Math.sin(a)*r*.5,r*rnd(.5,.66)])}}
 for(const[a,b]of['AB','BC','CD','CE','AF','FG'])tun.push([Q[a][0],Q[a][1],Q[b][0],Q[b][1],54]);
 S.cav={sala,tun,Q,b:[],n:[],p:[],e:[],w:[],f:[],ex:null};return Q}
const TROCA=['b','n','p','e','w','f'];
function trocaMapa(){by={};for(const k of['u',...TROCA])for(const x of S[k]||[])if(x.id)by[x.id]=x;tamanho(raioP());sel=[];place=null;sheet=0;fx=[];falas=[];brigas=[];pegadas.length=0;alvoCam=null;fogDirty=1;aplica(3);zeraCor();dk=rk=mk2='';ver()}
function poeTurma(L,x,y){L.forEach((u,i)=>{const a=.6+i*.5;u.x=x+Math.cos(a)*(64+i%2*22);u.y=y+Math.abs(Math.sin(a))*56+34;u.rota=null;u.pr=null;u.esf=0;u.carry=0;u.hv=0;u.nasc=0;setU(u,u.mtd?'monta':'idle',u.mtd||0);u.fica=1})}
// escurece, troca o mapa e clareia
function apagaLuz(fn){paused=true;const d=document.createElement('div');d.className='escuro';document.body.append(d);d.animate([{opacity:0},{opacity:1}],{duration:450,fill:'forwards'}).onfinish=()=>{fn();paused=false;d.animate([{opacity:1},{opacity:0}],{duration:700,fill:'forwards'}).onfinish=()=>d.remove()};sopra(1.2,.05,300,900)}
function entraCav(L){const nova=!S.cav,Q=nova&&geraCav(),c=S.p.find(p=>p.t==='caverna');S.vaiC=null;const F={u:S.u.filter(u=>!L.includes(u)),ex:Array.from(ex).join(''),ia:S.ia,iaFim:S.iaFim,cx:c.x,cy:c.y};for(const k of TROCA)F[k]=S[k]||[];S.fora=F;S.u=L;for(const k of TROCA)S[k]=S.cav[k];S.ia=null;S.iaFim=1;ex=S.cav.ex?mapaDe(S.cav.ex):new Uint8Array(N*N);
 if(nova){newB('capsula',0,0);const meio=(a,b,t=.5)=>[Q[a][0]+(Q[b][0]-Q[a][0])*t,Q[a][1]+(Q[b][1]-Q[a][1])*t],tampa=(a,b,g,t)=>{const[x,y]=meio(a,b,t);add('p',{k:'p',t:'tampa',x,y,g,m:g,v:1})};tampa('B','C',2);tampa('C','D',2);tampa('C','E',1,.52);
  const poe=(t,k,dx,dy,o)=>add('p',{k:'p',t,x:Q[k][0]+dx,y:Q[k][1]+dy,...o});poe('mural','B',0,-70,{i:0});poe('mural','G',0,-54,{i:1});poe('mural','D',110,-80,{i:2});poe('caderno','D',0,20);poe('bau','F',-30,-20);poe('bau','E',50,-20);prendeV('helio',Q.E[0]-10,Q.E[1]+44,{a:220,nm:220});prendeV('cristal',Q.C[0]+90,Q.C[1]+60,{a:240,nm:240});prendeV('bau',Q.G[0]-40,Q.G[1]+44);newN('cristal',Q.F[0]+60,Q.F[1]+40,200);
  ['borracha','robozinho','borracha'].forEach((t,i)=>{const e=nasceE(t,{x:Q.C[0],y:Q.C[1]});e.x=e.hx=Q.C[0]-70+i*56;e.y=e.hy=Q.C[1]-40+i%2*50;e.zz=1})}
 trocaMapa();poeTurma(L,0,0);ver();cam={x:0,y:40,z:zIni()};faixaT(tx('Vale dos Cristais'),tx('Dentro da caverna'));salvar();if(nova)depois(2.6,()=>dialogo([{t:'Que lugar enorme! Olha os cogumelos brilhando... O caderno do Beto deve estar lá no fundo.',img:'cogu'}]))}
function saiCav(){for(const k of TROCA)S.cav[k]=S[k];S.cav.ex=Array.from(ex).join('');const F=S.fora,L=S.u;for(const k of TROCA)S[k]=F[k];S.u=F.u.concat(L);S.ia=F.ia;S.iaFim=F.iaFim;ex=mapaDe(F.ex);S.fora=null;S.prI=Math.max(S.prI,45);trocaMapa();poeTurma(L,F.cx,F.cy+20);cam={x:F.cx,y:F.cy+30,z:zIni()};faixaT(tx('De volta ao ar livre'),tx('Vale dos Cristais'));salvar()}
// chama a turma para a porta. Quando a Borrachinha e mais alguém chegam, aparece o convite
function chamaCav(us){const c=S.p.find(p=>p.t==='caverna'),b=bor();let L=us.filter(u=>u!==b&&!u.mtd);if(!L.length)L=[...S.u.filter(u=>U[u.t].build).sort((a,q)=>dist(a,c)-dist(q,c)).slice(0,2),...exer().sort((a,q)=>dist(a,c)-dist(q,c)).slice(0,4)];L=L.slice(0,9);S.vaiC=L.map(u=>u.id);[b,...L].forEach((u,i)=>{if(!u)return;ordena(u);u.esf=0;setU(u,'move',0,8);const a=.5+i*.3,q=naLivre({x:c.x+Math.cos(a)*(70+i%3*20),y:c.y+34+Math.abs(Math.sin(a))*44});u.tx=q.x;u.ty=q.y});sfx('ok');aviso('A turma está indo para a caverna.','caverna',()=>foco(c))}
function convite(){const c=S.p.find(p=>p.t==='caverna'),L=S.u.filter(u=>dist(u,c)<230);S.vaiC=null;foco(c);sfx('done');pop1(`<img class="larga2" src="${IM.caverna}" alt=""><h2>${tx('Entrar na caverna?')}</h2><p>${tx('Vão entrar: {0}.',L.map(u=>u.nome).join(', '))}</p><p>${tx('Enquanto a turma estiver lá dentro, o vale espera por vocês.')}</p><button class="go paper" data-m="cava">${tx('Entrar')}</button><button class="go alt paper" data-m="ok">${tx('Agora não')}</button>`)}
$('pop').addEventListener('click',e=>{if(e.target.closest('[data-m=cava]')){const c=S.p.find(p=>p.t==='caverna'),L=S.u.filter(u=>dist(u,c)<230);fecha();if(L.includes(bor()))apagaLuz(()=>entraCav(L));else chamaCav(L)}});

/* desenhos na parede e o caderno de engenharia */
const TX_MU=['Um sol enorme e um vale cheio de gente. Mas metade do desenho foi apagada...','Duas pessoas de mãos dadas, e o resto sumiu. Alguém tentou apagar o vale inteiro e parou no meio.','Uma mão solta a borracha e vai embora. Quem fez isso se arrependeu!'];
function leMural(p){if(p.v)return;p.v=1;S.mu[p.i]=1;sfx('done');foco(p);dialogo([{t:TX_MU[p.i],img:'mural'+p.i,cara:p.i===1?'ninaT':undefined}])}
function achaEng(p,u){if(p.v9>S.t)return;rem('p',p);S.cad=1;for(const q of S.u)q.cad=0;u.cad=1;u.auto=0;sfx('done');dk='';[523,659,784].forEach((f,i)=>nota(f,.6,'sine',.04,i*.12));if(S.gd.cad)return aviso(tx('{0} pegou o caderno do Beto.',u.nome),'caderno',()=>foco(u));S.gd.cad=1;foco(u);dialogo([{t:'O caderno de engenharia do Beto! Mas está todo escrito em código...',img:'caderno'},{t:'Vamos levar para a nave. Lá a gente consegue decifrar!',img:'nave3'}],()=>{if(S.fora){sel=[S.b[0]];foco(S.b[0]);dock()}})}
// quem carrega o caderno chega na nave, e a turma decifra página por página
function passaCad(dt){if(S.cad===1){const u=S.u.find(u=>u.cad);if(!u&&S.fora===null&&S.cav?.p.some(p=>p.t==='caderno')){S.cad=0;return}if(!u){if(!S.p.some(p=>p.t==='caderno'))S.cad=0;return}if(S.fora||dist(u,S.b[0])>120)return;u.cad=0;S.cad=2;S.decT=.001;dk='';sfx('ok');fala(u,'Chegou o caderno!',2.6);foco(S.b[0]);aviso('Decifrando o caderno do Beto...','caderno',()=>foco(S.b[0]))}
 if(S.cad!==2)return;S.decT+=dt/12;const b=S.b[0];if(Math.random()<dt*4)txt(b.x+rnd(-46,46),b.y-rnd(40,90),um(['?','!','A','★','B','@','%']),'#9a63d6');if(S.decT<1)return;S.cad=3;S.decT=0;aprendeEng()}
function aprendeEng(){S.eng=1;PR.eng=1;guardaPR();sfx('done');dk='';[523,659,784,1046].forEach((f,i)=>nota(f,.6,'sine',.04,i*.12));pop1(`<h2>${tx('Caderno decifrado!')}</h2><div class="folha paper"><img src="${IM.caderno}" alt="" style="width:104px;margin:0 auto;display:block"><p>${tx('Dia 35. Toda construção pode evoluir! É só juntar ferro, cristal e uma boa ideia. Esta é a primeira parte. A outra vai comigo para o Lado Escuro.')}</p><i class="assina">Beto</i></div><div class="cards">${EVOV.map(t=>`<div class="card paper">${im(t+'2','p')}<b>${tx(EVO[t].n)}</b><span>${tx(EVO[t].d)}</span></div>`).join('')}</div><button class="go paper" data-m="ok">${tx('Aprender engenharia')}</button>`);depois(.6,()=>dialogo([{t:'Agora sabemos engenharia! Um cientista pode evoluir as nossas construções.',img:'cientista'},{t:'E o caderno ensina a fazer um propulsor! Vamos precisar de uma Oficina e de um construtor.',img:'propulsor'}]))}

/* engenharia: construções prontas podem evoluir uma vez */
const EVO={plantacao:{n:'Plantação na estufa',d:'Rende o dobro, e a terra não cansa mais.',cost:{ferro:60,cristal:20}},casinha:{n:'Casa de dois andares',d:'Cabem mais 4 amigos.',cost:{ferro:50,cristal:15}},fogueira:{n:'Fornalha',d:'A Borrachinha cresce duas vezes mais rápido perto dela.',cost:{ferro:30,cristal:20}},mina:{n:'Mineração a vapor',d:'Quem cava por perto trabalha bem mais rápido.',cost:{ferro:90,cristal:40}},quartel:{n:'Academia de guerreiros',d:'Os próximos soldados nascem mais fortes.',cost:{ferro:100,cristal:50}},torre:{n:'Torre tripla',d:'Atira mais forte e mais longe.',cost:{ferro:60,cristal:40}}};
const nv2=b=>b.nv>1,EVOV=Object.keys(EVO);
function painelEvo(s){const e=EVO[s.t];if(!S.eng||!e||!s.done||(s.t==='borrifador'&&S.pe<3))return'';if(nv2(s))return`<p class="nota" style="margin:0 2px 7px;font-size:17px">${tx('Nível 2, com engenharia!')}</p>`;if(s.ev)return`<p style="margin:0 2px 7px;font-size:17px">${tx('Evoluindo para {0}...',tx(e.n))}<span class="bar"><u id="evB" style="background:#9a63d6"></u></span></p>`;const ci=cnt('cientista');return`<button class="train paper${ci?'':' off'}" style="width:100%;margin-bottom:7px" data-a="evolui">${im(s.t+'2','p')}<span><b style="font-size:20px">${tx('Evoluir: {0}',tx(e.n))}</b>${custo(e.cost)}<small style="display:block;font-size:15px;line-height:1.1">${ci?tx(e.d):tx('Precisa de um cientista, formado no Laboratório.')}</small></span></button>`}
function evolui(s){const e=EVO[s.t];if(!cnt('cientista')){sfx('no');return aviso(have('laboratorio')?'Só um cientista sabe evoluir construções. Forme um no Laboratório!':'Só um cientista sabe evoluir construções. Construa um Laboratório!','cientista',null,1)}
 if(!pode(e.cost)){sfx('no');return aviso(tx('Faltam recursos para {0}',tx(e.n)),s.t+'2',null,1)}paga(e.cost);s.ev=.001;sfx('ok');dk='';const u=perto(s,S.u,u=>u.t==='cientista'&&u.st!=='evolui');if(u){u.nasc=0;u.fica=0;setU(u,'evolui',s.id);fala(u,'Já sei como melhorar isso!',2.6)}}
// o cientista vai até a construção e aplica a engenharia
function evoluiU(u,o,dt,sp){if(!o||!o.ev)return setU(u,'idle');if(!anda(u,o.x,o.y,B[o.t].r+14,dt,sp,o.id))return;u.wk=.2;u.face=o.x>u.x?1:-1;o.ev=Math.max(o.ev,.001)+dt/9;if(Math.random()<dt*3){sfx('pick');po(o.x+rnd(-30,30),o.y-rnd(10,50),'#ffd23c',2)}}
function passoEvo(b,dt){if(!b.ev)return;if(b.ev<1){if((tick+b.id)%60===0&&!S.u.some(u=>u.st==='evolui'&&u.tg===b.id)){const u=perto(b,S.u,u=>u.t==='cientista'&&u.st!=='evolui'&&!u.fica);if(u)setU(u,'evolui',b.id);else if(!cnt('cientista')&&!(S.avCi>S.t)){S.avCi=S.t+40;aviso('Falta um cientista para terminar a melhoria.','cientista',null,1)}}return}b.ev=0;b.nv=2;S.evo++;if(b.t==='plantacao'){b.seca=0;b.a=b.m||TERRA}sfx('done');dk='';for(let i=0;i<4;i++)po(b.x+rnd(-30,30),b.y-20-i*12,ARCO[i],8);aviso(tx('Evoluiu: {0}!',tx(EVO[b.t].n)),b.t+'2',()=>foco(b))}
const ritmoV=(u,o)=>o.k==='b'?nv2(o)?2:1:S.vv&&S.b.some(b=>b.t==='mina'&&nv2(b)&&dist(b,o)<420)?1.6:1;

/* o propulsor: três peças, montadas na nave */
const PROP=[{n:'Bocal reforçado',cost:{ferro:180,cristal:60}},{n:'Tanques de hélio',cost:{ferro:100,helio:80}},{n:'Ignição de cristal',cost:{cristal:150,helio:60}}];
const prontoP=()=>S.eng&&S.prop<3&&have('oficina')&&cnt('construtor')&&S.evo>2&&have('torre')>2;
const estadoV=()=>[S.fora?1:0,S.cad||0,+!!cnt('construtor'),S.eng,S.evo>2?1:0,have('oficina'),Math.min(3,have('torre')),S.prop,S.prT>0?1:0,S.venceu?1:0].join();
function painelV(){if(S.fora)return`<button class="big red paper" style="width:100%" data-a="saicav">${im('saida')}${tx('Sair da caverna')}</button>`;if(S.venceu)return`<button class="big red paper" style="width:100%;margin-bottom:8px" data-a="tripula">${im('nave3')}${tx('Escolher tripulação')}</button>`;const nota=t=>`<p class="nota" style="margin:0 2px 8px;font-size:17px">${t}</p>`;
 if(S.cad===2)return`<p style="margin:0 2px 8px;font-size:17px">${tx('Decifrando o caderno do Beto...')}<span class="bar"><u id="dcB" style="background:#9a63d6"></u></span></p>`;if(S.cad===1)return nota(tx('Traga o caderno do Beto até aqui para decifrar.'));if(S.prop>2)return nota(tx('O propulsor está pronto! Agora proteja a nave.'));if(!S.eng)return nota(tx('Este motor não chega ao Lado Escuro. Precisamos aprender engenharia.'));if(S.prT>0)return`<p style="margin:0 2px 8px;font-size:17px">${tx('Montando: {0}',tx(PROP[S.prop].n))}<span class="bar"><u id="prB" style="background:#ff8a24"></u></span></p>`;
 const F=[[tx('Oficina pronta'),have('oficina')>0],[tx('Um construtor na turma'),cnt('construtor')>0],[tx('Construções evoluídas: {0} de 3',Math.min(3,S.evo)),S.evo>2],[tx('Torres de pé: {0} de 3',Math.min(3,have('torre'))),have('torre')>2]];if(!F.every(q=>q[1]))return nota(`<b>${tx('Para montar o propulsor:')}</b> ${F.map(q=>(q[1]?'✓ ':'')+q[0]).join(' · ')}`);
 return`<button class="train paper" style="width:100%;margin-bottom:8px" data-a="propulsor">${im('propulsor','p')}<span><b style="font-size:20px">${tx('Propulsor {0} de 3: {1}',S.prop+1,tx(PROP[S.prop].n))}</b>${custo(PROP[S.prop].cost)}</span></button>`}
function montaProp(){const q=PROP[S.prop];if(!pode(q.cost)){sfx('no');return aviso(tx('Faltam recursos para {0}',tx(q.n)),'propulsor',null,1)}paga(q.cost);S.prT=.001;S.gd.pr3=1;sfx('ok');dk='';mandaCons();foco(S.b[0])}
function mandaCons(){const b=S.b[0],u=perto(b,S.u,u=>u.t==='construtor');if(!u)return false;u.nasc=0;u.fica=0;setU(u,'propu',b.id);fala(u,'Mãos à obra!',2.4);return true}
// o construtor trabalha encostado na nave
function propuU(u,dt,sp){const b=S.b[0];if(!(S.prT>0)||S.fora)return setU(u,'idle');if(!anda(u,b.x+34,b.y+26,18,dt,sp,b.id))return;u.wk=.2;u.face=-1;S.prT+=dt/13;if(Math.random()<dt*4){sfx('pick');po(b.x+rnd(-34,34),b.y-rnd(0,30),'#ffd23c',3)}}
function passaProp(dt){if(!(S.prT>0))return;const b=S.b[0];if(S.prT<1){if(!S.u.some(u=>u.st==='propu')&&!mandaCons()&&!(S.avCo>S.t)){S.avCo=S.t+30;aviso('Falta um construtor para montar o propulsor. Forme um na Oficina!','construtor',()=>{const o=S.b.find(b=>b.t==='oficina');if(o){sel=[o];foco(o);dock()}},1)}return}S.prT=0;S.prop++;dk='';sfx('done');for(let i=0;i<5;i++)po(b.x+rnd(-36,36),b.y-i*14,ARCO[i],9);aviso(tx('Peça pronta: {0}',tx(PROP[S.prop-1].n)),'propulsor',()=>foco(b));
 if(S.prop===2)depois(3,()=>dialogo([{t:'As Borrachas sentiram o cheiro do hélio! Preparem os guerreiros.',img:'borracha',cara:'ninaT'}],()=>{invadeV(5);S.prI=Math.max(S.prI,120)}));
 if(S.prop===3)depois(2,()=>dialogo([{t:'O propulsor está pronto! Mas elas querem levar tudo embora...',img:'propulsor'},{t:'Vêm vindo por dois lados! Vamos proteger a nave.',img:'borracha',cara:'ninaT'}],()=>{S.raid=1;S.levas=3;S.tL=99}))}
function pintaProp(o,h=0){for(let i=1;i<=S.prop;i++)img(SP['prop'+i],0,o.x,o.y+8-h)}

/* ninguém deixa o propulsor passar em branco: a Nina explica quando chega a hora, e depois lembra o que falta */
const faltaP=()=>!have('oficina')?['Para o propulsor, falta uma Oficina.','oficina']:!cnt('construtor')?['Para o propulsor, falta um construtor. Ele nasce na Oficina.','construtor']:!cnt('cientista')&&S.evo<3?['Falta um cientista para evoluir as construções. Ele nasce no Laboratório.','cientista']:S.evo<3?[tx('Para o propulsor, evolua mais construções: {0} de 3.',S.evo),'plantacao2']:have('torre')<3?[tx('Para o propulsor, a nave precisa de 3 torres de pé. Temos {0}.',have('torre')),'torre']:!pode(PROP[S.prop].cost)?[tx('Para a próxima peça do propulsor, falta juntar: {0}.',faltaDe(PROP[S.prop].cost).map(k=>RES[k].toLowerCase()).join(', ')),'g_'+faltaDe(PROP[S.prop].cost)[0]]:['Já dá para montar uma peça do propulsor! Toque na nave.','propulsor'];
function lembraProp(){if(!S.eng||S.prop>2||S.prT>0||S.cad===2)return;const vaiNave=()=>{sheet=0;sel=[S.b[0]];foco(S.b[0]);dock()};
 if(!S.gd.pr1&&(S.evo>2||have('oficina'))){S.gd.pr1=S.t;S.lemb=S.t+70;return dialogo([{t:'Está quase! Para seguir o Beto, falta o propulsor novo da nave.',img:'propulsor'},{t:'São 3 peças, feitas com ferro, cristal e hélio. Um construtor monta uma por uma, lá na nave.',img:'construtor'}],vaiNave)}
 if(!S.gd.pr2&&prontoP()&&pode(PROP[S.prop].cost)){S.gd.pr2=1;S.lemb=S.t+60;return dialogo([{t:'Temos tudo! Toque na nave e depois no propulsor para começar a montar.',img:'propulsor'}],vaiNave)}
 if(S.t>(S.lemb||0)&&!ondas().length){const[t,ic]=faltaP();if(S.lemb)aviso(t,ic,vaiNave);S.lemb=S.t+(prontoP()?45:85)}}
// uma chave de boca pulando em cima da nave avisa que dá para montar
function sinalNave(now){if(!V9()||S.fora)return;const b=S.b[0],y=b.y-128-(calm?0:Math.abs(Math.sin(now/300))*12);g.fillStyle='#fffaf0';g.strokeStyle=INK;g.lineWidth=2.6;g.beginPath();g.arc(b.x,y,25,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(b.x-8,y+23);g.lineTo(b.x,y+36);g.lineTo(b.x+8,y+23);g.fill();g.stroke();g.drawImage(SP.selo.f[0],b.x-22,y-22,44,44)}
const V9=()=>vale()&&prontoP()&&!(S.prT>0)&&pode(PROP[S.prop].cost);

/* a Borrachinha no cavalo do batedor: ela manda, o cavalo leva */
const batB=u=>u.t==='borrachinha'&&S.u.find(b=>b.mtd===u.id);
function monta(){const u=bor();if(!u)return;const m=batB(u)||S.u.find(b=>b.st==='monta');if(m){m.mtd=0;m.y+=14;setU(m,'idle');sfx('tap');dk='';return fala(u,'Obrigada pela carona!',2.2)}const b=sel.find(u=>u.t==='batedor')||perto(u,S.u,b=>b.t==='batedor');if(!b){sfx('no');return aviso('Precisa de um batedor com cavalo. Ele nasce na nave.','batedor',null,1)}b.auto=0;b.nasc=0;b.fica=0;setU(b,'monta',u.id);sel=[u];sfx('ok');fala(b,'Sobe aí, Borrachinha!',2.4);dk=''}
function montaU(u,o,dt,sp){if(!o||o.t!=='borrachinha'){u.mtd=0;return setU(u,'idle')}if(!u.mtd){if(!anda(u,o.x,o.y,26,dt,sp*1.2,0))return;u.mtd=o.id;sfx('done');po(o.x,o.y-20,'#ffe45c',8);fala(o,'Upa, cavalinho!',2.4);dk=''}u.x=o.x;u.y=o.y-1;u.face=o.face;u.mv=o.mv;u.wk=0;u.en=Math.max(u.en,60)}
function pintaMontada(o,now){const f=o.mv>0?2+((now/105|0)%4):(now/420|0)%2,pu=o.mv>0&&!calm?Math.abs(Math.sin(now/105))*3:0;g.fillStyle='#2a2f4a38';g.beginPath();g.ellipse(o.x+4,o.y+3,25,8,0,0,TAU);g.fill();if(sel.includes(o))anel(o.x,o.y+2,27,'#ffe45c',1);const des=(s,f,dx,dy,k)=>{g.save();g.translate(o.x+dx*o.face,o.y+dy);g.scale(o.face*k,k);g.drawImage(s.f[f]||s.f[0],-s.ax,-s.ay,s.w,s.h);g.restore()};des(SP.batedor,f,0,0,1);des(SP.borrachinha,0,-19,-19-pu,.4+.24*o.en/100)}

/* ataques: a nave e uma Base de Mineração ao mesmo tempo */
function invadeV(n){const b=baseF(),F=S.b.filter(x=>/mina|oficina|quartel|plantacao/.test(x.t)&&x.done&&dist(x,S.b[0])>150&&dist(x,S.b[0])<650),al=um(F.filter(x=>x.t==='mina'))||um(F)||S.b[0],manda=(o,k,gira)=>{const a=gira||!b?rnd(0,TAU):Math.atan2(b.y-o.y,b.x-o.x);for(let i=0;i<k;i++){let x=o.x,y=o.y;for(let j=0;j<20;j++){const q=a+(i-k/2)*.13+j*.3,r=540+i%3*40;x=o.x+Math.cos(q)*r;y=o.y+Math.sin(q)*r;if(Math.hypot(x,y)<R-60&&!bloq(x,y,20))break}const q9=S.nA||0,t=q9<3||i%2===0?'borracha':q9>5&&!gira&&i===3?'tanque':i%4===1?'robozinho':'serra',e=nasceE(t,{x,y});e.x=x;e.y=y;e.alvo=o.id}},k=n>4?Math.floor(n/2):0;
 manda(S.b[0],n-k,0);if(k)manda(al,k,.5);S.wave++;perigo();aviso(k?'As Borrachas vêm por dois lados!':'As Borrachas estão vindo para a nave!','borracha',()=>{const e=ondas()[0];e&&foco(e)},1)}
function venceV(){S.raid=2;S.venceu=S.t;PR.cap=Math.max(PR.cap,3);guardaPR();sfx('done');[523,659,784,988,1175,1318].forEach((f,i)=>nota(f,.9,'sine',.04,.3+i*.16));faixaT(tx('Vale dos Cristais'),tx('A nave está pronta!'));salvar();depois(4,()=>dialogo([{t:'Conseguimos! Com este propulsor, a gente chega até o Lado Escuro.',img:'nave3'},{t:'O Beto levou a outra parte do caderno para lá. Vamos atrás dele!',img:'caderno'}],()=>{sel=[S.b[0]];foco(S.b[0]);dock()}))}

/* roda cinco vezes por segundo */
function valeT(dt){if(dlg||hq||!$('pop').hidden)return;for(const a of agenda.slice())if(a.s!==S)agenda.splice(agenda.indexOf(a),1);else if(S.t>=a.t){agenda.splice(agenda.indexOf(a),1);a.fn();return}
 const u=bor();if(u&&u.st==='idle'&&u.en<100){const b=quenteB(u);if(b&&dist(b,u)<150)u.en=Math.min(100,u.en+(nv2(b)?12:5)*dt)}
 if(S.tent)passaTent();if(S.cad===1||S.cad===2){passaCad(dt);if(!$('pop').hidden)return}if(S.fora)return;passaProp(dt);
 {const c=S.p.find(p=>p.t==='caverna');if(!S.gd.cvi&&c&&!c.ab&&visto(c.x,c.y)&&!ondas().length){S.gd.cvi=1;return dialogo([{t:'O que é isso? Vamos explorar!',img:'caverna'}],()=>foco(c))}}
 if(tick%30<6)lembraProp();if(dlg)return;
 {const b=S.b[0];if(b.hp<b.hv9)b.ata=S.t;else if(b.hp<B.capsula.hp&&S.t-(b.ata||0)>20)b.hp=Math.min(B.capsula.hp,b.hp+4*dt);b.hv9=b.hp;const q=b.hp/B.capsula.hp;if(q>.8)S.avN9=0;for(const[i,l]of[[1,.5],[2,.25]])if(q<l&&(S.avN9||0)<i){S.avN9=i;sfx('sirene');aviso(i>1?'A nave está quase destruída! Todo mundo para lá!':'A nave está na metade da vida! Se ela for destruída, a fase recomeça.','nave3',()=>foco(b),1)}}
 if(S.vaiC){const c=S.p.find(p=>p.t==='caverna');if(u&&dist(u,c)<150&&S.vaiC.some(id=>by[id]&&dist(by[id],c)<170)&&S.vaiC.every(id=>!by[id]||by[id].st!=='move'||dist(by[id],c)<200))return convite()}
 for(const p of S.p)if(p.t==='capa'&&p.nt==='pagina')p.sig=S.u.some(q=>dist(q,p)<(q.t==='batedor'?430:300));
 if(S.raid===1){S.tL+=dt;if(S.levas>0&&(S.levas===3||S.tL>60||(S.tL>18&&!ondas().length))){S.levas--;S.tL=0;invadeV([8,7,6][S.levas])}else if(!S.levas&&S.tL>4&&!ondas().length)venceV();return}
 S.fg=Math.min(3,S.eng+(S.prop>0)+(S.prop>1));if(S.venceu||!baseF())return;if(ondas().length>9)return;S.prI-=dt;
 // na primeira vez, a Nina explica com calma; depois, só o alarme e a contagem
 if(!S.gd.def&&S.prI<150){S.gd.def=1;return dialogo([{t:'Ouviram esse barulho? Neste vale, as Borrachas aparecem toda hora para incomodar!',img:'borracha',cara:'ninaT'},{t:'Uma Torre Laser atira sozinha. A nave dá energia para ela, então tem que ficar por perto.',img:'torre'}])}
 if(S.prI<25&&!S.avA){S.avA=1;sfx('alerta');aviso(have('torre')?'Ataque chegando! Preparem as torres e os guerreiros.':'Ataque chegando, e não temos nenhuma torre!','borracha',null,1)}
 if(S.prI<=0){S.prI=[180,140,115][S.dif];S.avA=0;S.nA=(S.nA||0)+1;invadeV(Math.min(8,1+Math.ceil(S.nA*.9)))}}

/* missões, objetivo, chegada e final */
CAPS[3]={n:'Vale dos Cristais',pg:0,res:['comida','ferro','cristal','helio'],b:['fogueira','casinha','jardim','plantacao','mina','quartel','oficina','torre','enfermaria','laboratorio'],m:[
 ['Junte 40 de ferro',()=>S.tot.ferro,40,'ferro',{comida:20},1,'ferro'],
 ['Descubra como abrir os cristais',()=>S.apg?1:0,1,'capa',{comida:30},1,'solta'],
 ['Construa uma Base de Mineração',()=>have('mina'),1,'mina',{comida:30},1,'mina'],
 ['Construa 2 Torres Laser para proteger a base',()=>have('torre'),2,'torre',{comida:30,cristal:20},1,'torres'],
 ['Ache as 3 páginas do Beto presas nos cristais',()=>S.pv,3,'pagina',{ferro:40,cristal:20},2,'paginas'],
 ['Construa um Quartel',()=>have('quartel'),1,'quartel',{comida:40},2,'quartel'],
 ['Abra a caverna na beirada do vale',()=>S.cavAb?1:0,1,'caverna',{comida:30},2,'abre'],
 ['Ache o caderno do Beto dentro da caverna',()=>S.eng||S.cad?1:0,1,'caverna',{ferro:60,cristal:40},3,'caverna'],
 ['Leve o caderno até a nave para decifrar',()=>S.eng,1,'nave',{comida:40},3,'decifra'],
 ['Forme um cientista no Laboratório',()=>S.evo>0||cnt('cientista')?1:0,1,'laboratorio',{cristal:30},3,'cientista'],
 ['Evolua 3 construções',()=>S.evo,3,'evo',{comida:40},3,'evo'],
 ['Construa uma Oficina',()=>have('oficina'),1,'oficina',{cristal:30},3,'oficina'],
 ['Forme um construtor na Oficina',()=>S.prop>0||cnt('construtor')?1:0,1,'oficina',{ferro:40},4,'construtor'],
 ['Monte o propulsor novo da nave',()=>S.prop,3,'nave',{},4,'propulsor'],
 ['Proteja a nave até a última Borracha ir embora',()=>S.venceu?1:0,1,'nave',{},4,'defesa'],
 ['Escolha a tripulação e decole',()=>S.voou?1:0,1,'nave',{},4,'decola']]};
OBJ[3]={onde:'Objetivo no Vale dos Cristais',nome:'Aprender engenharia e montar um propulsor',porque:'O Beto seguiu para o Lado Escuro, longe demais para o nosso motor. O segredo da engenharia dele está escondido neste vale.',img:'q5',ic:'propulsor',
 l:()=>[['Achar 3 páginas do Beto',S.pv,3],['Achar o caderno do Beto e decifrar na nave',S.eng,1],['Evoluir 3 construções',Math.min(3,S.evo),3],['Montar o propulsor: 3 peças',S.prop,3],['Proteger a nave',S.venceu?1:0,1],['Decolar com a tripulação',S.voou?1:0,1]]};
function miraV(h){const C=S.b[0],ve=f=>perto(C,S.p,p=>f(p)&&visto(p.x,p.y));if(h==='capa')return ve(p=>p.t==='capa');if(h==='pagina')return ve(p=>p.nt==='pagina');if(h==='caverna'){if(S.fora)return S.p.find(p=>p.t==='caderno'&&visto(p.x,p.y));const c=S.p.find(p=>p.t==='caverna');return c&&(c.sig||visto(c.x,c.y))?c:null}if(h==='nave')return S.b[0];if(h==='evo')return S.b.find(b=>b.done&&EVO[b.t]&&!nv2(b)&&!b.ev);if(B[h])return S.b.find(b=>b.t===h);return perto(C,S.n,n=>n.t===h&&visto(n.x,n.y))}
const falaVale=()=>dialogo([{t:'Chegamos ao Vale dos Cristais! Olhem só: tem um monte de coisas presas dentro deles.',img:'q5'},{t:'Pedras, frutas... e parece que vi uma página do Beto! Vamos chegar mais perto para ver?',img:'casulo'},{t:'Os riscos turquesa no chão são rios de luz. Quem anda por cima vai mais rápido!',img:'batedor'}],()=>{S.abre=0;bandeira()});
const abreVale=()=>{S.abre=1;pousa(()=>{faixaT(tx('Capítulo {0}',3),tx('Vale dos Cristais'));depois(3.2,()=>falaVale())})};
function mapaVale(fim){pop1(`<img class="larga2" src="${IM.q5}" alt=""><h2>${tx(fim?'Objetivo cumprido!':'Mapa dos planetas')}</h2><p>${tx('A turma aprendeu engenharia, e a nave ganhou um propulsor novo.')}</p><p class="prox"><b>${tx('Próxima viagem')}</b>${tx('Seguir o Beto até o Lado Escuro.')}</p>${S.voou?`<button class="go paper" data-m="viaja">${tx('Seguir viagem')}</button>`:''}<button class="go paper${S.voou?' alt':''}" data-m="ok">${tx('Continuar no Vale dos Cristais')}</button><button class="go alt paper" data-m="sair">${tx('Tela inicial')}</button>`)}
// a parte do vale no caderno
function cadernoVale(){const n=PR.pv||0;return n||PR.eng?`<b class="tit">${tx('Vale dos Cristais')}</b>${folhas(3,i=>i<n,folhaV)}${PR.eng?`<b class="tit">${tx('Engenharia')}</b><div class="album">${EVOV.map(t=>`<div><img src="${IM[t+'2']}" alt=""><span>${tx(EVO[t].n)}</span></div>`).join('')}</div>`:''}`:''}
