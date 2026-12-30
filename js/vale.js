/* ---------- capítulo 3: Vale dos Cristais. Cristais fecham os caminhos, e só a Borrachinha apaga ---------- */
// S.cl: clareiras. Cada uma é um anel de cristais com um portão: x, y, r (raio), a (lado do portão), k (quanto custa apagar), ab (aberta)
const vale=()=>S.cap===3,LARG=56,HALO=320,APAGA={portao:1,capa:1,rabisco:1,betoP:1},GASTO=30;
REGRAS.v={B:{capsula:{n:'Nave',d:'A nave pousada é a nossa casa aqui. Se ela cair, acabou.'},fogueira:{d:'Descanso para a turma. Perto dela, a Borrachinha volta ao tamanho normal.'},
  estufa:{cost:{ferro:40,cristal:15},un:['ferro',60]},enfermaria:{cost:{ferro:60,cristal:30},un:['cristal',60]},oficina:{cost:{ferro:80,cristal:20},un:['ferro',150]},quartel:{cost:{ferro:80,cristal:20},un:['cristal',30]},torre:{cost:{ferro:50,cristal:25}}},
 U:{fazendeiro:{cost:{comida:25,ferro:5}},medica:{cost:{comida:35,cristal:8}},borrachinha:{d:'Só ela apaga cristais e rabiscos. Encolhe quando apaga e cresce de novo no calor.'}}};
RITMO[3]={0:[1,2,2,.8],1:[2,2,3,.9],2:[2,3,3,1],3:[3,4,4,1.1]};
SERVE.farol=['A Torre de Luz está pronta! Dentro da roda colorida, os cristais não crescem mais.','Ela também acorda as luzes do vale. As Borrachas odeiam isso, então vale proteger!'];
PARA.farol='Uma roda de luz onde os cristais não crescem.';

const noPort=(c,x,y,w=LARG)=>{const d=Math.atan2(y-c.y,x-c.x)-c.a;return Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))*c.r<w};
const fechado=(x,y)=>S.cl.some(c=>!c.ab&&Math.hypot(x-c.x,y-c.y)<c.r-14);
const corta1=(c,r,w,x1,y1,x2,y2)=>{const X=x2-x1,Y=y2-y1,p=x1-c.x,q=y1-c.y,A=X*X+Y*Y,b=2*(p*X+q*Y),D=b*b-4*A*(p*p+q*q-r*r);if(!A||D<=0)return false;const s=Math.sqrt(D);return[(-b-s)/(2*A),(-b+s)/(2*A)].some(t=>t>=0&&t<=1&&!(c.ab&&noPort(c,x1+X*t,y1+Y*t,w)))};
const muro=(x1,y1,x2,y2)=>S.cl.some(c=>corta1(c,c.r,LARG-12,x1,y1,x2,y2));
// mais folgado, para as curvas do caminho não rasparem na parede
const muroF=(x1,y1,x2,y2)=>S.cl.some(c=>corta1(c,c.r-19,LARG-20,x1,y1,x2,y2)||corta1(c,c.r+19,LARG-20,x1,y1,x2,y2));
// ninguém atravessa a parede: volta para o lado de onde veio
function parede(u,ox,oy){for(const c of S.cl){const X=u.x-c.x,Y=u.y-c.y,d=Math.hypot(X,Y)||1;if(Math.abs(d-c.r)>17||(c.ab&&noPort(c,u.x,u.y)))continue;const k=(Math.hypot(ox-c.x,oy-c.y)>=c.r?c.r+17:c.r-17)/d;u.x=c.x+X*k;u.y=c.y+Y*k}}
const portaDe=c=>S.p.find(p=>p.t==='portao'&&p.cl===c.i),bor=()=>S.u.find(u=>u.t==='borrachinha'),boca=c=>({x:c.x+Math.cos(c.a)*c.r,y:c.y+Math.sin(c.a)*c.r});
function fechaC(c){c.ab=0;add('p',{k:'p',t:'portao',...boca(c),cl:c.i,g:c.k,m:c.k,v:1})}

/* o mapa */
function mundoVale(){const a=rnd(0,TAU),em=(q,r)=>[Math.cos(q)*r,Math.sin(q)*r];S.res={comida:70,ferro:0,gelo:0,cristal:0,helio:0,lenha:0,la:0,pele:0};S.tot={...S.res,comida:0};S.guia=99;S.avisou=1;S.fg=0;S.gd={};S.cl=[];S.apg=0;S.rab=0;S.prI=460;S.prC=170;newB('capsula',0,0);
 const cl=(q,r,raio,k,tipo,gira=0)=>{const[x,y]=em(q,r),c={i:S.cl.length,x,y,r:raio,a:Math.atan2(-y,-x)+gira,k,tipo,ab:0,d:[]};S.cl.push(c);fechaC(c);return c},luzeiro=c=>add('p',{k:'p',t:c.tipo==='mae'?'mae':'luzeiro',x:c.x,y:c.y,cl:c.i,v:1});
 const L1=cl(a,640,170,1,'luz'),L2=cl(a+2.2,1330,200,2,'luz',.7),L3=cl(a+4.1,1620,235,3,'luz',-.6),MA=cl(a+3.15,2020,255,5,'mae');[L1,L2,L3,MA].forEach(luzeiro);add('p',{k:'p',t:'betoP',x:MA.x+112,y:MA.y+40,g:2,m:2,cl:MA.i,v:1});
 // clareiras de tesouro: ninguém é obrigado a abrir
 for(const[q,r]of[[a+1,960],[a+5.2,1060],[a+1.45,1900],[a+5.3,1980]]){const c=cl(q,r,120,r>1500?2:1,'bau',rnd(-1,1));add('p',{k:'p',t:'bau',x:c.x-30,y:c.y+6,cl:c.i});if(r>1500)add('p',{k:'p',t:'mirante',x:c.x+36,y:c.y-20,cl:c.i});c.d.push(['cristal',c.x+(r>1500?0:34),c.y+(r>1500?44:-8),r>1500?520:300,1])}
 L2.d.push(['cristal',L2.x-90,L2.y+60,260],['ferro',L2.x+95,L2.y-50,260]);
 ['borracha','robozinho','borracha','serra','robozinho'].forEach((t,i)=>{const q=i/5*TAU+.4,e=nasceE(t,L3);e.x=e.hx=L3.x+Math.cos(q)*96;e.y=e.hy=L3.y+Math.sin(q)*74;e.zz=1});
 // a turma desce com o mesmo nome e a mesma profissão. A Borrachinha vem sempre
 const T=(PR.trip2||[]).map((t,i)=>[t,PR.nom2?.[i]]).filter(([t])=>U[t]&&!/piloto|foguista|borrachinha/.test(t)).slice(0,4);if(!T.some(q=>q[0]==='batedor'))T.push(['batedor',T.some(q=>q[1]==='Tita')?undefined:'Tita']);while(T.filter(q=>q[0]==='explorador').length<(T.length>4?2:3))T.push(['explorador']);T.push(['borrachinha','Borrachinha']);
 const NI=T.find(q=>q[1]==='Nina'&&q[0]==='explorador')||T.find(q=>q[0]==='explorador'&&!q[1])||T.find(q=>q[0]==='explorador');T.forEach((q,i)=>{const w=.35+i*.42,u=newU(q[0],Math.cos(w)*80,Math.sin(w)*74+14);if(q[1])u.nome=q[1];if(q===NI){u.nome='Nina';S.nina=u.id}if(q[0]==='borrachinha')u.en=100});
 const spot=(t,r0,r1,n,amt,a0)=>{for(let i=0;i<n;i++)for(let k=0;k<60;k++){const an=a0!==undefined&&i===0?a0:rnd(0,TAU),r=rnd(r0,r1),x=Math.cos(an)*r,y=Math.sin(an)*r;if(livre(x,y,26,24)){newN(t,x,y,Math.round(amt*rnd(.8,1.2)));break}}};
 spot('ferro',150,190,1,160,a+2);spot('ferro',200,280,2,160);spot('fruta',190,280,2,140);spot('cristal',270,360,2,140);
 spot('ferro',380,1100,11,260);spot('ferro',1100,2250,18,300);spot('cristal',400,1100,12,230);spot('cristal',1100,2250,24,280);spot('fruta',360,1100,9,170);spot('fruta',1100,2250,16,200);
 for(let i=0;i<4;i++){const p=poi('rabisco',430+i*330,700+i*360,0,a+.9+i*1.7);if(p){p.i=i;p.g=p.m=1;p.v=1}}
 for(let i=0;i<9;i++)poi('bau',360+i*150,600+i*180);poi('mirante',600,900,0,a+3.4);poi('mirante',1300,1600,0,a+.6);poi('mirante',1500,1900,0,a+4.9);
 fundaBase(a+5.9,1500,1750);cam={x:0,y:-10,z:zIni()};ver();zeraCor()}

/* a Borrachinha apaga. O tamanho dela é a energia: cada apagada gasta um pedacinho */
function chamaBor(p){const u=bor(),c=S.cl[p.cl];if(!u||!p)return sfx('no');if(c?.tipo==='mae'&&p.t==='portao'&&S.fg<3){sfx('no');return aviso('Esses cristais são duros demais. Acorde as 3 luzes do vale primeiro!','luzeiro',null,1)}
 u.nasc=0;u.fica=0;if(u.en<GASTO){u.ap=p.id;setU(u,'cresce',0);fala(u,'Estou pequenininha! Já volto.',3);sfx('ok');return}u.ap=0;setU(u,'apaga',p.id);po(p.x,p.y,'#ffb3c7',8);fala(u,um(p.t==='rabisco'?['Que rabiscão! Deixa comigo!','Tem coisa aí embaixo!']:['Deixa comigo!','Eu apago!','Nhec nhec nhec!']),2.6);sfx('ok')}
const quenteB=u=>perto(u,S.b,b=>b.done&&(b.t==='fogueira'||b.t==='capsula'));
function apagaU(u,o,dt,sp){if(!o||!APAGA[o.t])return setU(u,'idle');if(u.en<GASTO){u.ap=o.id;fala(u,'Encolhi! Vou descansar no calor.',3);return setU(u,'cresce',0)}
 if(!anda(u,o.x,o.y,34,dt,sp,0))return;u.wk=.2;u.face=o.x>u.x?1:-1;if(Math.random()<dt*10)po(o.x+rnd(-30,30),o.y-rnd(4,60),um(['#ffb3c7','#efe4ff','#c6a6f7']),2);if(Math.random()<dt*3)sfx('pick');
 if((u.ra=(u.ra||0)+dt)<1.7)return;u.ra=0;u.en-=GASTO;o.g--;po(o.x,o.y-30,'#ffffff',12);sfx('drop');if(o.g<1){setU(u,'idle');apagou(o,u)}}
function cresceU(u,dt,sp){const b=quenteB(u);if(!b)return setU(u,'idle');const q=u.id*1.7;if(!anda(u,b.x+Math.cos(q)*(B[b.t].r+26),b.y+20+Math.abs(Math.sin(q))*20,10,dt,sp,b.id))return;u.en=Math.min(100,u.en+6*dt);if(u.en<100)return;const p=by[u.ap];u.ap=0;fala(u,'Cresci de novo!',2.4);if(p&&APAGA[p.t])setU(u,'apaga',p.id);else setU(u,'idle')}
function apagou(o,u){const c=S.cl[o.cl];sfx('racha');shake=.25;S.apg++;rem('p',o);
 if(o.t==='betoP')return soltaBeto(o);if(o.t==='capa'){newN(o.nt,o.x,o.y,o.a);const n=S.n.at(-1);n.m=o.nm;if(o.rico)n.rico=1;return fala(u,'Prontinho, pode pegar!',2.4)}
 if(o.t==='rabisco'){S.rab++;return limpou(o)}
 c.ab=S.t||1;c.volta=S.t+110;for(const[t,x,y,q,r]of c.d){newN(t,x,y,q);if(r)S.n.at(-1).rico=1}c.d=[];revela(c.x,c.y,c.r+30);fogDirty=1;for(let i=0;i<4;i++)po(o.x+rnd(-40,40),o.y-20-i*14,['#c6a6f7','#f7a6d8','#9fc8fa','#fff'][i],10);[659,784,988,1318].forEach((f,i)=>nota(f,.4,'sine',.04,i*.09));
 if(!S.gd.abriu&&c.tipo==='luz'){S.gd.abriu=1;depois(1.4,()=>dialogo([{t:'Ela conseguiu! Mas cuidado: aqui os cristais crescem de novo e fecham a passagem.',img:'portao'},{t:'Uma Torre de Luz ali dentro segura os cristais. E olha, tem um cristalzão dormindo lá no meio!',img:'farol'}]))}
 else if(c.tipo==='mae')depois(1.2,()=>dialogo([{t:'O Cristal-Mãe! E tem alguém preso do lado dele... aquele chapéu... é o Beto!',img:'beto',cara:'ninaT'}]))}
// o que estava embaixo de cada rabisco
const TX_RB=['Um recado do Beto: "Os cristais crescem à noite. Durma perto de uma luz!"','Era um mapa! O Beto desenhou este pedaço do vale.','Tinha um baú escondido embaixo do rabisco!','Um desenho do Beto diante de um cristal enorme. Ele foi para lá!'];
function limpou(o){sfx('done');if(o.i===1)revela(o.x,o.y,620);if(o.i===2){const q={ferro:80,cristal:40,comida:40};paga(q,1);for(const k in q)S.tot[k]+=q[k]}if(o.i===3){const m=S.cl.find(c=>c.tipo==='mae'),b=boca(m);revela(b.x,b.y,170)}dialogo([{t:TX_RB[o.i],img:['pagina','mirante','bau','mae'][o.i]}])}

/* luzes do vale: uma Torre de Luz por perto acorda cada uma */
const TX_LV=[[{t:'A luz acordou! Olha quanta cor... e tem um desenho na pedra, só que metade dele foi apagada.',img:'luzeiro'}],[{t:'Outro desenho pela metade! Alguém tentou apagar este vale inteiro e parou no meio. Por quê?',img:'luzeiro',cara:'ninaT'}],[{t:'Neste desenho, uma mão enorme solta a borracha e vai embora. Quem fez isso se arrependeu!',img:'luzeiro'},{t:'As três luzes amoleceram os cristais do Cristal-Mãe. Agora a Borrachinha consegue apagar!',img:'mae'}]];
function acordaLuz(p){p.luz=S.t;const n=++S.fg;sfx('done');shake=.3;foco(p);[523,659,784,988,1175,1568].forEach((f,i)=>nota(f,.8,'sine',.04,i*.12));for(let i=0;i<6;i++)po(p.x+rnd(-40,40),p.y-30-i*12,ARCO[i],8);faixaT(tx('{0} de 3',n),tx('Uma luz do vale acordou!'));for(const u of S.u)if(dist(u,p)<260)fala(u,um(['Uau!','Um arco-íris!','Bom dia, cristal!']),2.6);depois(3.4,()=>dialogo(TX_LV[n-1]));salvar()}

/* o Beto e a última defesa */
function soltaBeto(o){add('p',{k:'p',t:'betoL',x:o.x,y:o.y,v:1});S.beto=S.t;sfx('done');foco(o);const F=[{t:'Ufa! Achei que ninguém ia me encontrar aqui. Vocês seguiram as minhas páginas?',img:'mae',cara:'beto',nome:'Beto'},{t:'Todas elas! E esta é a Borrachinha. Foi ela que abriu o caminho até você.',img:'borrachinha'},{t:'Uma borracha que ajuda... então nem todas querem apagar! Descobri que quem apagou o vale se arrependeu e foi para o Lado Escuro.',img:'luzeiro',cara:'beto',nome:'Beto'}];
 dialogo([...F,{t:'Essa barulheira... As Borrachas vêm vindo, por dois lados! Vamos proteger as torres e a nave.',img:'borracha',cara:'ninaT'}],()=>{S.raid=1;S.levas=2;S.tL=99});salvar()}
function venceV(){S.raid=2;S.venceu=S.t;const m=S.p.find(p=>p.t==='mae');m.luz=S.t;foco(m);sfx('done');[523,659,784,988,1175,1318].forEach((f,i)=>nota(f,.9,'sine',.04,.3+i*.16));faixaT(tx('Vale dos Cristais'),tx('O Cristal-Mãe acordou!'));for(const c of S.cl)if(!c.ab){const p=portaDe(c);p&&rem('p',p);c.ab=S.t;for(const[t,x,y,q,r]of c.d){newN(t,x,y,q);if(r)S.n.at(-1).rico=1}c.d=[]}PR.cap=Math.max(PR.cap,3);guardaPR();salvar();depois(6,()=>dialogo([{t:'O vale inteiro acordou! Os cristais abriram todos os caminhos.',img:'mae'},{t:'Quando a turma quiser, a nave está pronta para seguir a pista do Beto.',img:'nave3'}],()=>{sel=[S.b[0]];foco(S.b[0]);dock()}))}
// as Borrachas atacam dois lugares ao mesmo tempo: a nave e uma Torre de Luz
function invadeV(n){const b=baseF(),F=S.b.filter(x=>x.t==='farol'&&x.done),al=F.length?um(F):null,manda=(o,k,gira)=>{const a=(b?Math.atan2(b.y-o.y,b.x-o.x):rnd(0,TAU))+gira;for(let i=0;i<k;i++){let x=o.x,y=o.y;for(let j=0;j<20;j++){const q=a+(i-k/2)*.13+j*.3,r=540+i%3*40;x=o.x+Math.cos(q)*r;y=o.y+Math.sin(q)*r;if(Math.hypot(x,y)<R-60&&!S.cl.some(c=>Math.hypot(c.x-x,c.y-y)<c.r+30))break}const e=nasceE(tipoSoldado(),{x,y});e.x=x;e.y=y;e.alvo=o.id}},k=al?Math.ceil(n/2):0;
 manda(S.b[0],n-k,0);if(al)manda(al,k,.5);S.wave++;perigo();aviso(al?'As Borrachas vêm por dois lados: a nave e uma Torre de Luz!':'As Borrachas estão vindo para a nave!','borracha',()=>{const e=ondas()[0];e&&foco(e)},1)}

/* roda cinco vezes por segundo */
function valeT(dt){if(dlg||hq)return;for(const a of agenda.slice())if(a.s!==S)agenda.splice(agenda.indexOf(a),1);else if(S.t>=a.t){agenda.splice(agenda.indexOf(a),1);a.fn();return}
 const F=S.b.filter(b=>b.t==='farol'&&b.done),luzP=(o,r=HALO)=>F.some(b=>dist(b,o)<r),u=bor();if(u&&u.st==='idle'&&u.en<100){const b=quenteB(u);if(b&&dist(b,u)<150)u.en=Math.min(100,u.en+4*dt)}
 for(const p of S.p)if(p.t==='luzeiro'&&!p.luz&&S.cl[p.cl].ab&&luzP(p,230))return acordaLuz(p);
 // sem luz por perto, a passagem fecha de novo. Nunca com alguém lá dentro
 if(!S.venceu)for(const c of S.cl){if(!c.ab||c.tipo==='mae'||S.t<c.volta)continue;if(luzP(boca(c))||luzP(c)){c.volta=S.t+60;continue}if(S.u.some(q=>dist(q,c)<c.r+46)||S.e.some(q=>!q.zz&&dist(q,c)<c.r+46)||S.b.some(b=>dist(b,c)<c.r)){c.volta=S.t+15;continue}fechaC(c);const p=portaDe(c);po(p.x,p.y-20,'#c6a6f7',14);if(c.tipo==='luz'||naTela(p))aviso('Os cristais cresceram e fecharam uma passagem!','portao',()=>foco(p));break}
 // de vez em quando, cristais cobrem um minério perto de casa
 if(!S.venceu&&S.apg>0&&(S.prC-=dt)<=0){S.prC=rnd(120,180);if(S.p.filter(p=>p.t==='capa').length<3){const n=um(S.n.filter(n=>n.t!=='fruta'&&n.a>40&&visto(n.x,n.y)&&Math.hypot(n.x,n.y)<1200&&Math.hypot(n.x,n.y)>200&&!luzP(n)&&!S.p.some(p=>dist(p,n)<60)));if(n){rem('n',n);const p=add('p',{k:'p',t:'capa',x:n.x,y:n.y,nt:n.t,a:n.a,nm:n.m,rico:n.rico,g:1,m:1,v:1});po(p.x,p.y-20,'#f7a6d8',14);sfx('racha');aviso(S.gd.capa?'Os cristais cobriram um minério.':'Os cristais cobriram um minério! A Borrachinha apaga, e uma Torre de Luz evita.','capa',()=>foco(p));S.gd.capa=1}}}
 if(S.raid===1){S.tL+=dt;if(S.levas>0&&(S.levas===2||S.tL>45||(S.tL>10&&!ondas().length))){S.levas--;S.tL=0;invadeV(S.levas?7:9)}else if(!S.levas&&S.tL>4&&!ondas().length)venceV();return}
 if(S.venceu||S.beto||!baseF())return;if((S.prI-=dt)<=0&&!ondas().length){S.prI=[400,330,280][S.dif];invadeV([2,4,6,7][S.fg])}}
// Torre de Luz e clareira aberta entram na conta da cor
const luzesV=()=>vale()?S.p.filter(p=>p.luz).map(p=>[p.x,p.y,p.t==='mae'?Math.min(R*2.2,200+(S.t-p.luz)*150):Math.min(620,150+(S.t-p.luz)*60)]):[];

/* missões, objetivo, chegada e final */
CAPS[3]={n:'Vale dos Cristais',pg:0,res:['comida','ferro','cristal'],b:['fogueira','casinha','farol','jardim','plantacao','mina','quartel','torre','estufa','enfermaria','oficina','laboratorio'],m:[
 ['Junte 40 de ferro',()=>S.tot.ferro,40,'ferro',{comida:20},1,'ferro'],
 ['Peça para a Borrachinha abrir uma passagem nos cristais',()=>S.cl.some(c=>c.ab)||S.fg?1:0,1,'portao',{comida:30,ferro:20},1,'abre'],
 ['Construa uma Torre de Luz',()=>have('farol'),1,'farol',{cristal:15},1,'farol'],
 ['Acorde uma luz do vale com uma Torre de Luz',()=>S.fg,1,'luz',{comida:30,ferro:30},1,'l1'],
 ['Construa um Quartel',()=>have('quartel'),1,'quartel',{comida:40},2,'quartel'],
 ['Acorde a segunda luz do vale',()=>S.fg,2,'luz',{ferro:40,cristal:20},2,'l2'],
 ['Tenha 6 soldados',()=>exer().length,6,'quartel',{comida:40},3,'soldados'],
 ['Acorde a terceira luz do vale',()=>S.fg,3,'luz',{comida:40,cristal:30},3,'l3'],
 ['Abra o caminho até o Cristal-Mãe',()=>S.cl?.find(c=>c.tipo==='mae').ab?1:0,1,'mae',{comida:40},4,'mae'],
 ['Solte o Beto',()=>S.beto?1:0,1,'beto',{ferro:40,cristal:40},4,'beto'],
 ['Proteja o vale até a última Borracha ir embora',()=>S.venceu?1:0,1,'',{},4,'defesa'],
 ['Escolha a tripulação e decole',()=>S.voou?1:0,1,'nave',{},4,'decola']]};
OBJ[3]={onde:'Objetivo no Vale dos Cristais',nome:'Achar o Beto e acordar o Cristal-Mãe',porque:'O Beto seguiu uma pista até aqui e sumiu. Os cristais fecharam os caminhos, e só a Borrachinha consegue apagar.',img:'q5',ic:'mae',
 l:()=>[['Acordar as 3 luzes do vale',S.fg,3],['Abrir o caminho até o Cristal-Mãe',S.cl.find(c=>c.tipo==='mae').ab?1:0,1],['Soltar o Beto',S.beto?1:0,1],['Proteger o vale',S.venceu?1:0,1],['Decolar com a tripulação',S.voou?1:0,1]]};
function miraV(h){const C={x:0,y:0},ve=f=>perto(C,S.p,p=>f(p)&&visto(p.x,p.y));if(h==='portao')return ve(p=>p.t==='portao');if(h==='luz')return ve(p=>(p.t==='luzeiro'&&!p.luz)||(p.t==='portao'&&S.cl[p.cl].tipo==='luz'));if(h==='mae')return ve(p=>p.t==='portao'&&S.cl[p.cl].tipo==='mae');if(h==='beto')return ve(p=>p.t==='betoP');if(h==='nave')return S.b[0];if(B[h])return S.b.find(b=>b.t===h);return perto(C,S.n,n=>n.t===h&&visto(n.x,n.y))}
const falaVale=()=>dialogo([{t:'Chegamos ao Vale dos Cristais! O Beto disse que vinha para cá, mas não estou vendo ninguém...',img:'q5'},{t:'Os cristais fecharam os caminhos, e nem picareta quebra. Mas a Borrachinha apaga! Toque num cristal fechado para ela ir.',img:'borrachinha'},{t:'Cada vez que apaga, ela encolhe um pouquinho. É só descansar perto do fogo ou da nave para crescer de novo.',img:'fogueira'}],()=>{S.abre=0;bandeira()});
const abreVale=()=>{S.abre=1;pousa(()=>{faixaT(tx('Capítulo {0}',3),tx('Vale dos Cristais'));depois(3.2,()=>falaVale())})};
function mapaVale(fim){pop1(`<img class="larga2" src="${IM.q5}" alt=""><h2>${tx(fim?'Objetivo cumprido!':'Mapa dos planetas')}</h2><p>${tx('O Cristal-Mãe acordou, e o Beto agora viaja com a turma.')}</p><p class="prox"><b>${tx('Próxima viagem')}</b>${tx('Seguir quem apagou o vale até o Lado Escuro.')}</p><p>${tx('O Lado Escuro vem no capítulo 4, que ainda está sendo desenhado.')}</p><button class="go paper" data-m="ok">${tx('Continuar no Vale dos Cristais')}</button><button class="go alt paper" data-m="sair">${tx('Tela inicial')}</button>`)}
