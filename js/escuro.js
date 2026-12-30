/* ---------- capítulo 4: Lado Escuro. O planeta foi coberto de giz preto. O desafio é o próprio planeta: comida só nasce em chão limpo, e o escuro volta ---------- */
// S.mz: pedaços limpos pela Borrachinha {x,y,r,v} · b.rb: até onde um borrifador limpa · S.ped: pedido do cientista (1 juntando, 2 testando, 3 pronto) · S.mat: materiais juntados
const lado=()=>S.cap===4,LIMPA=14,RMZ=165,VMZ=140,RBOR=[880,1120],JUNTO=640,RPARA=430,PRECISA=[3,3,3],METAE=40,NMAT=['Cogumelos que brilham','Potinhos de água do lago escuro','Punhados de pó de cristal'],IMAT=['m_cogu','m_agua','m_po'];
REGRAS.e={B:{capsula:{n:'Nave',hp:1000,makes:['explorador','batedor'],d:'A nossa casa aqui. Perto dela, a Borrachinha volta ao tamanho normal.'},plantacao:{cost:{ferro:15},d:'Só cresce em chão limpo. Cabem 2 trabalhadores, e a terra daqui nunca cansa.'},
  fogueira:{un:['ferro',10],d:'Luz e descanso. Perto dela, a Borrachinha volta ao tamanho normal.'},enfermaria:{cost:{ferro:60,cristal:20},un:['cristal',50]},oficina:{cost:{ferro:70,cristal:20},un:['cristal',30]},laboratorio:{cost:{ferro:60,cristal:25},un:['ideia',1],d:'Forma cientistas, que inventam coisas novas e melhoram as construções.'}},
 U:{medica:{cost:{comida:35,cristal:8}},cientista:{cost:{comida:25,cristal:10},d:'Inventa coisas novas, pesquisa no laboratório e evolui construções.'},minerador:{d:'Cava bem mais rápido que os outros.'},borrachinha:{d:'Só ela limpa o giz preto do chão. Encolhe quando limpa e cresce de novo no calor.'}}};
Object.assign(PARA,{borrifador:'Mantém o chão limpo e colorido por uma área enorme.',pararaio:'Atrai os raios e protege o que está dentro da roda.'});

/* chão limpo: o pedaço nasce grande e o escuro vai comendo pelas beiradas */
const raioMz=m=>m.v>.55?m.r:m.r*Math.max(0,m.v/.55),pintaE=b=>b.t==='borrifador'?b.rb||0:0,limpoEm=(x,y)=>vidaEm(x,y)>42,noLimpo=t=>/plantacao|borrifador/.test(t);
const manchas=()=>{const F=(S.mz||[]).map(m=>[m.x,m.y,Math.round(raioMz(m)/6)*6]).filter(f=>f[2]>10);if(S.venceu)F.push([0,0,Math.min(R*2.4,(S.t-S.venceu)*420)]);return F};
// dois borrifadores perto demais limpariam o mesmo lugar
const jaTem=(t,x,y)=>lado()&&t==='borrifador'&&S.b.some(b=>b.t==='borrifador'&&Math.hypot(b.x-x,b.y-y)<JUNTO);
function limpaEm(us,w){const b=us[0];if(!lado()||us.length!==1||b.t!=='borrachinha'||S.venceu||Math.hypot(w.x,w.y)>R-40||vidaEm(w.x,w.y)>62)return false;mandaLimpar(w);return true}
function mandaLimpar(w){const b=bor();if(!b)return sfx('no');w=naLivre(w,12);for(const o of S.b)if(!B[o.t].flat){const r=B[o.t].r+16,X=w.x-o.x,Y=w.y-o.y,d=Math.hypot(X,Y)||1;if(d<r)w={x:o.x+X/d*r,y:o.y+(d>1?Y/d:1)*r}}b.nasc=0;b.fica=0;b.pa=null;b.lx=w.x;b.ly=w.y;if(b.en<LIMPA){setU(b,'cresce',0);b.vol=1;fala(b,'Estou pequenininha! Já volto.',3);return sfx('ok')}b.vol=0;setU(b,'limpa',0);po(w.x,w.y,'#ffb3c7',8);fala(b,um(['Deixa comigo!','Vou limpar!','Nhec nhec nhec!']),2.4);sfx('ok')}
// se não der para pisar bem no lugar, limpa de onde conseguiu chegar
function limpaU(u,dt,sp){if(!u.ra&&!anda(u,u.lx,u.ly,8,dt,sp,0)){const q=u.pa;if(!q||Math.hypot(q[0]-u.x,q[1]-u.y)>14){u.pa=[u.x,u.y,S.t];return}if(S.t-q[2]<2.5)return;u.pa=null;if(Math.hypot(u.lx-u.x,u.ly-u.y)>110){if(S.t-(u.des||0)>30){u.des=S.t;const n=naLivre({x:u.x+rnd(-60,60),y:u.y+rnd(-60,60)},16);u.x=n.x;u.y=n.y;u.rota=null;return}fala(u,'Não consigo chegar lá!',2.6);return setU(u,'idle')}}u.wk=.2;u.ra=(u.ra||0)+dt/2.4;if(((u.som9=(u.som9||0)-dt))<=0&&naTela(u)){u.som9=.24;sopra(.17,.03,2300,1100,'bandpass',0,1.4)}if(Math.random()<dt*9)po(u.x+rnd(-60,60),u.y+rnd(-30,30),um(['#2c3257','#ff9fcb','#ffe06a','#8fdc8a','#7cc9f2']),2);
 if(u.ra<1)return;u.ra=0;u.en-=LIMPA;S.lim++;const m=S.mz.find(m=>Math.hypot(m.x-u.x,m.y-u.y)<70);if(m){m.v=1;m.r=Math.min(RMZ*1.15,m.r+12)}else S.mz.push({x:u.x,y:u.y,r:RMZ,v:1});for(let i=0;i<6;i++)po(u.x+rnd(-70,70),u.y+rnd(-40,40),ARCO[i],7);[784,988,1318].forEach((f,i)=>nota(f,.35,'sine',.035,i*.08));sfx('drop');setU(u,'idle');
 if(S.lim===1)depois(2.4,()=>dialogo([{t:'Olhem! Debaixo do preto, a terra é fofinha e colorida!',img:'solo'},{t:'Aqui dá para plantar! Mas o escuro volta devagar pelas beiradas...',img:'plantacao'}]));else if(S.lim===2&&!S.gd.enc){S.gd.enc=1;fala(u,'Encolhi um pouquinho!',3)}}
// descansa perto da nave ou do fogo e, se tinha um pedido, volta para ele
function cresceE(u,dt,sp){const b=quenteB(u);if(!b)return setU(u,'idle');const q=u.id*1.7;if(!anda(u,b.x+Math.cos(q)*(B[b.t].r+26),b.y+20+Math.abs(Math.sin(q))*20,14,dt,sp,b.id))return;u.en=Math.min(100,u.en+(nv2(b)?16:8)*dt);if(u.en<100)return;fala(u,'Cresci de novo!',2.4);if(u.vol){u.vol=0;setU(u,'limpa',0)}else setU(u,'idle')}

/* o mapa */
function mundoEscuro(){const a=rnd(0,TAU),em=(q,r)=>[Math.cos(q)*r,Math.sin(q)*r];S.res={comida:60,ferro:0,gelo:0,cristal:0,helio:0,lenha:0,la:0,pele:0};S.tot={...S.res,comida:0};Object.assign(S,{vv:4,guia:99,avisou:1,iaFim:1,fg:0,gd:{},so:[],rio:[],mz:[],mat:[0,0,0],ped:0,sol:0,tst:0,lim:0,pe:0,eng:1,evo:0,prop:3,rai:null,prR:95,nR:0,fora:null,cav:null});newB('capsula',0,0);
 for(let i=0,k=0;i<74&&k<2600;k++){const[x,y]=em(rnd(0,TAU),260+Math.sqrt(Math.random())*2330),r=rnd(17,26);if(livre(x,y,r,60)){S.so.push({x,y,r,v:i%3});i++}}
 // três viajantes: Nina, Borrachinha e quem o jogador escolheu
 const i3=(PR.trip3||[]).findIndex((t,i)=>U[t]&&t!=='borrachinha'&&PR.nom3?.[i]!=='Nina'&&!/piloto|foguista|fazendeiro/.test(t)),T=[['explorador','Nina'],['borrachinha','Borrachinha'],i3<0?['explorador']:[PR.trip3[i3],PR.nom3?.[i3]]];T.forEach((q,i)=>{const w=.5+i*.75,u=newU(q[0],Math.cos(w)*82,Math.sin(w)*74+14);if(q[1])u.nome=q[1];if(!i)S.nina=u.id;if(i===1)u.en=100;if(i===2)u.via=1});
 const lugar=(r0,r1,a0,f,g=34)=>{for(let k=0;k<120;k++){const[x,y]=em(a0===undefined?rnd(0,TAU):a0+rnd(-.4,.4),rnd(r0,r1));if(livre(x,y,30,g))return f(x,y)}},grupo=(t,r0,r1,n,q,a0)=>lugar(r0,r1,a0,(X,Y)=>{for(let i=0;i<n;i++)for(let k=0;k<20;k++){const x=X+(i?rnd(-95,95):0),y=Y+(i?rnd(-75,75):0);if(livre(x,y,30,8)){newN(t,x,y,Math.round(q*rnd(.8,1.2)));break}}});
 // perto de casa há minério e poucos cogumelos; longe, um pouco de tudo
 grupo('ferro',160,215,1,170,a);grupo('ferro',220,300,2,190,a+2.4);grupo('fruta',230,300,1,55,a+1.2);grupo('fruta',330,430,1,60,a+4);grupo('cristal',250,340,1,170,a+3.4);grupo('ferro',360,470,2,240,a+5);grupo('cristal',430,560,2,200,a+.8);
 for(let i=0;i<12;i++)grupo('ferro',520+i*160,720+i*165,3,300);for(let i=0;i<11;i++)grupo('cristal',560+i*170,760+i*175,3,250);for(let i=0;i<14;i++)grupo('fruta',480+i*140,680+i*145,2,60);
 // materiais do cientista: sobra um de cada, para ninguém travar
 for(let m=0;m<3;m++)for(let i=0;i<6;i++)lugar(320+i*130,480+i*150,a+m*2.1+i*1.3,(x,y)=>add('p',{k:'p',t:'mat',m,x,y,v:1}));
 for(let i=0;i<3;i++)lugar(720+i*480,1020+i*520,a+1+i*2.1,(x,y)=>add('p',{k:'p',t:'pagina',x,y}));for(let i=0;i<9;i++)poi('bau',420+i*200,620+i*215);for(let i=0;i<4;i++)poi('mirante',620+i*420,900+i*450);
 cam={x:0,y:-10,z:zIni()};ver();zeraCor()}

/* ninguém passa fome: a comida serve para chamar novos amigos */
function cogumelos(dt){// eles nascem no escuro, para nunca faltar uma saída
 if((S.prC=(S.prC??40)-dt)<=0){S.prC=38;if(S.n.filter(q=>q.t==='fruta'&&Math.hypot(q.x,q.y)<800).length<5)for(let k=0;k<60;k++){const q=rnd(0,TAU),r=rnd(190,620),x=Math.cos(q)*r,y=Math.sin(q)*r;if(livre(x,y,26,14)&&!limpoEm(x,y)){newN('fruta',x,y,Math.round(rnd(45,65)));po(x,y-10,'#8ff0e4',10);break}}}}
// a horta dorme quando o escuro cobre a terra e acorda quando o chão volta a ficar limpo
function hortas(){for(const b of S.b)if(b.t==='plantacao'&&b.done){const e=vidaEm(b.x,b.y)<30?2:0;if((b.seca||0)===e)continue;if(e){b.seca=2;S.dormiu=(S.dormiu||0)+1;b.quem=S.u.filter(u=>u.tg===b.id&&/gather|ret/.test(u.st)).map(u=>u.id);if(S.ideia&&!(S.avHo>S.t)){S.avHo=S.t+25;aviso('O escuro cobriu a horta! Limpe o chão para ela acordar.','plantacao',()=>{sheet=0;sel=[b];foco(b);dock()},1)}}
  else{b.seca=0;po(b.x,b.y-14,'#4fbf57',14);const L=(b.quem||[]).map(i=>by[i]).filter(u=>u&&!u.fica&&(u.st==='idle'||u.st==='fogo'||(u.st==='gather'&&u.cr==='comida')));L.slice(0,2).forEach(u=>colher(u,b));b.quem=null}dk=''}}

/* raios: mostram o mapa por um instante. Um para-raios por perto engole a descarga */
function passaRaio(dt){const r=S.rai;if(r){r.l-=dt;if(r.l<=0){S.rai=null;caiRaio(r)}return}if(S.venceu||(S.prR-=dt)>0)return;S.nR++;S.prR=rnd(24,40);const A=S.b.filter(b=>b.done&&b.t!=='capsula'&&b.t!=='pararaio'&&b.t!=='plantacao'),q=Math.random(),bo=A.filter(b=>b.t==='borrifador'&&!b.off);let x,y;
 if(S.nR>3&&A.length>2&&q<.5){const b=bo.length&&Math.random()<.65?um(bo):um(A);x=b.x;y=b.y}else{const u=um(S.u);for(let k=0;k<30;k++){const a=rnd(0,TAU),d=rnd(150,520);x=u.x+Math.cos(a)*d;y=u.y+Math.sin(a)*d;if(Math.hypot(x,y)<R-80&&(!visto(x,y)||k>18)&&!S.b.some(b=>Math.hypot(b.x-x,b.y-y)<110))break}}
 S.rai={x,y,l:2.1,m:2.1};if(naTela({x,y}))sopra(1.8,.03,900,2600,'bandpass',0,3)}
function caiRaio(r){const p=perto(r,S.b,b=>b.t==='pararaio'&&b.done,RPARA),x=p?p.x:r.x,y=p?p.y-86:r.y;fx.push({k:'z',x,y,s:Math.random()*9,l:.55,m:.55});clarE=1;const v=naTela(r)||p&&naTela(p);sopra(1.7,v?.17:.06,240,55,'lowpass',v?.05:.5);nota(58,.9,'sawtooth',v?.05:.02,v?.05:.5,30);revela(r.x,r.y,p?200:460);
 if(p){po(p.x,p.y-80,'#ffe45c',14);S.res.cristal+=6;S.tot.cristal+=6;txt(p.x,p.y-104,'+6 '+RES.cristal.toLowerCase(),INK);S.peg=(S.peg||0)+1;if(!S.gd.par){S.gd.par=1;aviso('O para-raios engoliu o raio, e sobrou até cristal!','pararaio',()=>foco(p))}return}
 if(v)shake=.35;po(x,y,'#fff6b8',16);for(const u of S.u)if(dist(u,r)<70){u.hp=Math.max(6,u.hp-14);u.hit=.2;fala(u,um(['Ai, que susto!','Meu cabelo!','Zzzap!']),2.6)}
 const b=perto(r,S.b,b=>b.done&&b.t!=='capsula',80);if(!b)return;if(b.t==='borrifador'){b.off=1;b.hp=Math.min(b.hp,B.borrifador.hp*.35);dk='';aviso('Um raio desligou o borrifador! Mande alguém consertar.','borrifador',()=>{sheet=0;sel=[b];foco(b);dock()},1);if(!S.gd.raB){S.gd.raB=1;S.raP=1}}else if(b.t!=='plantacao')b.hp=Math.max(20,b.hp*.6)}
// borrifador: a área limpa cresce aos poucos; desligado, o escuro volta
function passaBorr(dt){for(const b of S.b)if(b.t==='borrifador'&&b.done){if(b.rb===undefined){b.rb=150;S.nB=(S.nB||0)+1;if(S.nB===1){S.prR=Math.max(S.prR,50);depois(5,()=>dialogo([{t:'Funciona! Agora a Borrachinha não precisa limpar o mesmo lugar toda hora.',img:'borrifador'},{t:'Vamos espalhar vários! A Borrachinha abre o caminho mais longe, e eles cuidam do resto.',img:'borrachinha'}]))}}
  if(b.off&&b.hp>=B.borrifador.hp){b.off=0;dk='';sfx('done');aviso('Borrifador consertado!','borrifador',()=>foco(b))}const m=RBOR[nv2(b)?1:0];b.rb=b.off?Math.max(0,b.rb-9*dt):Math.min(m,b.rb+22*dt)}}

/* o cientista tem uma ideia, pede materiais e testa a mistura em três etapas */
const labE=()=>S.b.find(b=>b.t==='laboratorio'&&b.done),faltaM=()=>PRECISA.map((n,i)=>Math.max(0,n-S.mat[i]));
// na primeira horta perdida, ou na segunda vez que o chão volta a ficar preto, a Nina pensa num cientista. Quem limpa sem parar também chega lá
function ideiaNina(){const h=S.dormiu>0,p=S.pretos>1,tem=cnt('cientista');if(S.ideia||!(h||p||S.lim>4))return false;S.ideia=1;S.idT=S.t+(tem?4:0);dk='';sfx('done');
 dialogo([{t:h?'Ah, não! O escuro cobriu a nossa horta.':p?'O chão ficou preto de novo! Assim não dá.':'A Borrachinha não para de limpar, e o escuro sempre volta!',img:h?'hortaS':'solo',cara:'ninaT'},{t:tem?'Já sei! O nosso cientista pode inventar um jeito.':'Já sei! Se a gente tivesse um cientista, ele inventava um jeito.',img:'cientista'},{t:'Vamos construir um Laboratório!',img:'laboratorio'}],()=>{sel=[];sheet=1;dock()});return true}
// busca demorada: o cientista sente o cheiro do material que falta, e o lugar pisca no escuro
function pistaMat(dt){if(S.ped!==1||!faltaM().some(Boolean)){S.bus=0;return}if((S.bus=(S.bus||0)+dt)<75)return;S.bus=25;const m=faltaM().findIndex(Boolean);if(S.p.some(p=>p.t==='mat'&&p.sig))return;const p=perto(S.b[0],S.p,p=>p.t==='mat'&&!p.v&&p.m===m);if(!p)return;p.sig=1;if(visto(p.x,p.y))revela(p.x,p.y,90);aviso('O cientista tem um palpite: olhem o sinal no mapa!',IMAT[m],()=>foco(p))}
function passaIdeia(dt){pistaMat(dt);if((S.ped||have('laboratorio'))&&!S.ideia)S.ideia=1;if(ideiaNina())return;if(!S.ped&&S.ideia&&S.t>(S.idT||0)&&cnt('cientista')){S.ped=1;for(const p of S.p)if(p.t==='mat')p.v=0;const c=S.u.find(u=>u.t==='cientista');foco(c);dk='';sfx('done');return dialogo([{t:'Coitada da Borrachinha, limpando o mesmo chão toda hora! O cientista teve uma ideia.',img:'cientista'},{t:'Um borrifador que limpa sozinho! Ele precisa de cogumelos que brilham, água do lago escuro e pó de cristal.',img:'borrifador'}],()=>{const l=labE();if(l){sel=[l];foco(l);dock()}})}
 if(S.ped===1&&!faltaM().some(Boolean)){if(!labE()){if(!(S.avLa>S.t)){S.avLa=S.t+50;aviso('Temos os materiais! Falta um Laboratório para testar a mistura.','laboratorio')}return}S.ped=2;S.tst=0;dk='';sfx('done');const l=labE();return dialogo([{t:'Temos tudo! O cientista vai testar a mistura. Vai demorar um pouco...',img:'laboratorio'}],()=>foco(l))}
 if(S.ped!==2)return;const l=labE();if(!l)return;const L=S.u.filter(u=>u.t==='cientista');if(!L.length){if(!(S.avCi>S.t)){S.avCi=S.t+45;aviso('Falta um cientista para testar a mistura.','cientista',()=>{sel=[l];foco(l);dock()},1)}return}
 for(const u of L)if(u.st==='idle'||(u.st==='fogo'&&u.en>60)){u.fica=0;setU(u,'lab',l.id)}if(!L.some(u=>u.st==='lab'&&dist(u,l)<95))return;const a=Math.floor(S.tst);S.tst+=dt/38;if(Math.random()<dt*2)po(l.x+rnd(-20,20),l.y-60,um(ARCO),3);if(Math.floor(S.tst)===a)return;const c=L[0];
 if(a===0){sfx('boom');shake=.2;for(let i=0;i<6;i++)po(l.x+rnd(-40,40),l.y-30-i*8,'#ff9fcb',9);for(const u of S.u)if(dist(u,l)<170)u.rosa=S.t+22;foco(l);return depois(1.2,()=>dialogo([{t:'Bum! A primeira mistura deixou todo mundo cor-de-rosa. Não era bem isso...',img:'laboratorio',cara:'ninaT'}]))}
 if(a===1){foco(l);sfx('drop');for(let i=0;i<5;i++)po(l.x+rnd(-40,40),l.y-20-i*9,'#c9f6ff',8);return aviso('A segunda mistura limpou, mas virou bolha e voou. Falta pouco!','laboratorio',()=>foco(l))}
 S.ped=3;S.sol=1;dk='';sfx('done');foco(l);fala(c,'Consegui!',3);[523,659,784,1046].forEach((f,i)=>nota(f,.6,'sine',.04,i*.12));depois(1.2,()=>dialogo([{t:'Deu certo! Agora podemos construir borrifadores.',img:'borrifador'},{t:'Eles ficam em chão limpo pela Borrachinha e cuidam de uma área enorme.',img:'solo'}]))}
function achaMat(p,u){if(S.ped<1||S.mat[p.m]>=PRECISA[p.m])return;rem('p',p);S.mat[p.m]++;S.bus=0;po(p.x,p.y-16,ARCO[p.m*2],14);sfx('done');dk='';aviso(tx('{0}: {1} de {2}',tx(NMAT[p.m]),S.mat[p.m],PRECISA[p.m]),IMAT[p.m],()=>foco(p));if(S.mat[p.m]>=PRECISA[p.m])for(const q of S.p)if(q.t==='mat'&&q.m===p.m)q.v=1}
function painelLabE(){if(S.ped===1)return`<div class="cards" style="margin-top:8px">${PRECISA.map((n,i)=>`<div class="card paper"><img src="${IM[IMAT[i]]}" alt="" class="p"><b>${S.mat[i]}/${n}</b><span>${tx(NMAT[i])}</span></div>`).join('')}</div>`;if(S.ped===2)return`<p style="margin:7px 2px 0;font-size:17px">${tx('Testando a mistura: {0} de 3',Math.min(3,Math.floor(S.tst)+1))}<span class="bar"><u id="tsB" style="background:#9a63d6"></u></span></p>`;return''}
const estadoE=()=>[S.ped,S.mat,Math.floor(S.tst||0),S.venceu?1:0,S.pe>2?1:0].join();
function painelE(){return S.venceu?`<button class="big red paper" style="width:100%;margin-bottom:8px" data-a="tripula">${im('nave3')}${tx('Escolher tripulação')}</button>`:''}

/* páginas e gravações do Beto */
const TX_BE=['Dia 43. Raspei um pedacinho do preto com a unha. Embaixo tem cor! Este planeta foi o desenho mais bonito de todos.','Dia 47. Quem cobriu tudo de preto não estava com raiva. Acho que estava com vergonha do próprio desenho.','Dia 52. Um jato mais forte limpa mais longe! Deixei a ideia desenhada aqui, para quem tiver as peças.'],AP_E=['O chão limpo mostra pedaços de um desenho gigante.','Alguém quis esconder este planeta.','O borrifador agora pode evoluir!'];
const folhaE=i=>`<div class="folha paper"><img src="${IM['pe'+i]}" alt=""><p>${tx(TX_BE[i])}</p><i class="assina">Beto</i></div>`;
function paginaE(n){PR.pe=Math.max(PR.pe||0,n);guardaPR();sfx('done');dk='';pop1(`<h2>${tx('Página do Beto no escuro: {0} de 3',n)}</h2>${folhaE(n-1)}<p class="prox"><b>${tx('O que aprendemos')}</b>${tx(AP_E[n-1])}</p><button class="go paper" data-m="ok">${tx('Guardar no caderno')}</button>`)}
EVO.borrifador={n:'Borrifador de longo alcance',d:'O jato chega bem mais longe.',cost:{ferro:90,cristal:50}};
const cadernoEscuro=()=>PR.pe||PR.gE?`<b class="tit">${tx('Lado Escuro')}</b>${folhas(3,i=>i<(PR.pe||0),folhaE)}`:'';
const TX_G=['Krrr... gravação do dia 42. Este já foi o planeta mais colorido de todos. Alguém cobriu tudo com giz preto, e eu não consegui limpar sozinho.','Se alguém me ouvir, por favor: recuperem este planeta! O que der certo aqui pode dar certo lá em casa também.','Krrr... gravação do dia 60. Se você achou isto, é porque o preto saiu. Vocês conseguiram!','Eu voltei para o nosso planeta. Lá, a cor também foi embora, e quero limpar tudo. Mas preciso de vocês... e da receita do borrifador!'];
function gravacao(i,botao,fn){PR.gE=1;guardaPR();fimG=fn;pop1(`<img src="${IM.gravador}" alt="" style="width:120px;margin:0 auto;display:block"><h2>${tx(i?'Outra gravação do Beto!':'Uma gravação do Beto!')}</h2><div class="folha paper"><p>${tx(TX_G[i])}</p><p>${tx(TX_G[i+1])}</p><i class="assina">Beto</i></div><button class="go paper" data-m="ouviu">${tx(botao)}</button>`);sopra(.6,.05,2400,1700,'bandpass',.1,2);vozinha('beto',tx(TX_G[i]).slice(0,70),.5)}
let fimG=null;$('pop').addEventListener('click',e=>{if(!e.target.closest('[data-m=ouviu]'))return;fecha();const f=fimG;fimG=null;f&&f()});

/* roda cinco vezes por segundo */
function escuroT(dt){if(dlg||hq||!$('pop').hidden)return;for(const a of agenda.slice())if(a.s!==S)agenda.splice(agenda.indexOf(a),1);else if(S.t>=a.t){agenda.splice(agenda.indexOf(a),1);a.fn();return}
 const u=bor();if(u&&u.st==='idle'&&u.en<100){const b=quenteB(u);if(b&&dist(b,u)<150)u.en=Math.min(100,u.en+(nv2(b)?12:5)*dt)}
 for(const m of S.mz)m.v-=dt/VMZ;{const n=S.mz.length;S.mz=S.mz.filter(m=>m.v>0);S.pretos=(S.pretos||0)+n-S.mz.length}passaBorr(dt);if(S.venceu){if(S.t-S.venceu<9)revela(0,0,(S.t-S.venceu)*420);return festaE()}cogumelos(dt);hortas();passaRaio(dt);
 if(S.lim<1){if(S.t>(S.avLi??=S.t+45)){S.avLi=S.t+60;aviso('Escolha a Borrachinha e toque num pedaço escuro do chão.','borrachinha',()=>{const b=bor();sel=[b];foco(b);dock()})}}
 if(S.nR===1&&!S.gd.ra&&!S.rai){S.gd.ra=1;return dialogo([{t:'Que raio! Pelo menos ele clareou um pedaço do mapa.',img:'raio'}])}
 if(S.raP&&!S.gd.raP){S.gd.raP=1;return dialogo([{t:'Os raios adoram o borrifador! Um para-raios por perto resolve.',img:'pararaio'}])}
 passaIdeia(dt);if(dlg)return;if(corPct>=METAE&&!ondas().length)venceE()}

/* final: o preto sai do planeta inteiro */
function venceE(){S.venceu=S.t;S.rai=null;PR.cap=Math.max(PR.cap,4);guardaPR();sel=[];place=null;sheet=0;sfx('done');[523,659,784,988,1175,1318].forEach((f,i)=>nota(f,1,'sine',.04,.2+i*.2));faixaT(tx('Lado Escuro'),tx('A cor voltou!'));salvar();setTimeout(()=>{if(lado()&&S.venceu&&!glb)abreGlobo()},900)}
function festaE(){if(S.gd.fes||S.t-S.venceu<13)return;S.gd.fes=1;if(glb)fechaGlobo({x:0,y:0});depois(1.5,()=>dialogo([{t:'O planeta inteiro era um desenho! Uma borrachinha de mãos dadas com um boneco de palito.',img:'gig4'},{t:'E, debaixo do último pedaço de preto, tinha outro gravador!',img:'gravador'}],()=>gravacao(2,'Vamos para casa!',()=>{salvar();sheet=0;sel=[S.b[0]];foco(S.b[0]);dock()})))}

/* missões, objetivo, chegada */
CAPS[4]={n:'Lado Escuro',pg:0,res:['comida','ferro','cristal'],b:['plantacao','fogueira','casinha','mina','laboratorio','borrifador','pararaio','oficina','enfermaria'],m:[
 ['Limpe um pedaço do chão com a Borrachinha',()=>S.lim>0?1:0,1,'bor',{comida:20},1,'limpa'],
 ['Junte 30 de ferro',()=>S.tot.ferro,30,'ferro',{comida:15},1,'ferro'],
 ['Faça uma Plantação no chão limpo',()=>have('plantacao'),1,'plantacao',{ferro:20},1,'horta'],
 ['Junte 40 de cristal',()=>S.tot.cristal,40,'cristal',{comida:20},1,'cristal'],
 ['Descubra quanto tempo o chão fica limpo',()=>S.ideia?1:0,1,'bor',{comida:20},1,'ideia'],
 ['Construa um Laboratório',()=>have('laboratorio'),1,'laboratorio',{cristal:15},2,'lab'],
 ['Forme um cientista no Laboratório',()=>S.ped>0||cnt('cientista')?1:0,1,'laboratorio',{comida:20},2,'cientista'],
 ['Junte os materiais do cientista',()=>S.mat.reduce((a,b)=>a+b,0),9,'mat',{ferro:40},2,'mat'],
 ['Espere o cientista testar a mistura',()=>S.sol,1,'laboratorio',{ferro:30,cristal:20},2,'teste'],
 ['Construa um Borrifador no chão limpo',()=>have('borrifador'),1,'borrifador',{cristal:20},3,'borrifa'],
 ['Proteja o borrifador com um Para-raios',()=>have('pararaio'),1,'pararaio',{ferro:30},3,'para'],
 ['Traga a cor de volta para 15% do planeta',()=>corPct,15,'borrifador',{comida:40},3,'cor15'],
 ['Ache as 3 páginas do Beto',()=>S.pe,3,'pagina',{ferro:40,cristal:40},4,'paginas'],
 ['Traga a cor de volta para 40% do planeta',()=>S.venceu?METAE:corPct,METAE,'borrifador',{},4,'cor40'],
 ['Escolha a tripulação e decole',()=>S.voou?1:0,1,'nave',{},4,'decola']]};
OBJ[4]={onde:'Objetivo no Lado Escuro',nome:'Recuperar as cores do planeta',porque:'O Beto pediu ajuda: alguém cobriu este planeta com giz preto. O que der certo aqui pode dar certo lá em casa também.',img:'q6',ic:'borrifador',
 l:()=>[['Fazer uma horta em chão limpo',Math.min(1,have('plantacao')),1],[S.ped?'Inventar o borrifador':'???',S.sol,1],['Achar 3 páginas do Beto',S.pe,3],['Colorir 40% do planeta',S.venceu?1:0,1],['Decolar com a tripulação',S.voou?1:0,1]]};
function miraE(h){const C=S.b[0];if(h==='bor')return bor();if(h==='nave')return C;if(h==='mat')return perto(C,S.p,p=>p.t==='mat'&&!p.v&&visto(p.x,p.y));if(h==='pagina')return perto(C,S.p,p=>p.t==='pagina'&&(p.sig||visto(p.x,p.y)));if(B[h])return S.b.find(b=>b.t===h);return perto(C,S.n,n=>n.t===h&&visto(n.x,n.y))}
const falaEscuro=()=>dialogo([{t:'Nossa, que escuro! Está tudo coberto de giz preto.',img:'q6'},{t:'Olhem, alguém deixou um gravador aqui!',img:'gravador'}],()=>gravacao(0,'Vamos ajudar!',()=>{bandeira();depois(3,()=>dialogo([{t:'Somos só três, e a comida é pouca. Será que a Borrachinha limpa esse preto?',img:'borrachinha'},{t:'Toque num pedaço escuro do chão, perto da nave.',img:'solo'}],()=>{S.abre=0;const b=bor();sheet=0;sel=[b];foco(b);dock()}))}));
const abreEscuro=()=>{S.abre=1;pousa(()=>{faixaT(tx('Capítulo {0}',4),tx('Lado Escuro'));depois(3.2,()=>falaEscuro())})};
function mapaEscuro(fim){pop1(`<img class="larga2" src="${IM.q6}" alt=""><h2>${tx(fim?'Objetivo cumprido!':'Mapa dos planetas')}</h2><p>${tx('O Lado Escuro voltou a ser o planeta mais colorido de todos.')}</p><p class="prox"><b>${tx('Próxima viagem')}</b>${tx('Voltar para o nosso planeta e ajudar o Beto a limpar tudo.')}</p><p>${tx('A volta para casa vem no capítulo 5, que ainda está sendo desenhado.')}</p><button class="go paper" data-m="ok">${tx('Continuar no Lado Escuro')}</button><button class="go alt paper" data-m="sair">${tx('Tela inicial')}</button>`)}
const MARCOS4=[[8,'As borboletas voltaram para o planeta!'],[18,'Coelhinhos apareceram! Toque neles para fazer carinho'],[30,'Os vaga-lumes dançam no chão colorido!']];
