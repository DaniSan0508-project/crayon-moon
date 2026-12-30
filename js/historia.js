/* ---------- história ---------- */
const TX_PG=['Dia 1. Eu sou o Beto! Saí para descobrir quem desenhou os mundos, mas meu foguete congelou. Aprendi: o casco precisa de duas camadas, com pó de cristal no meio.','Dia 9. Fiz o calor do motor passar por dentro das paredes. Ficou quentinho! A Lua tem riscos de giz enormes. De quem será essa mão?','Dia 12. Falta o cachecol, para o bico não virar gelo. As Borrachas estão apagando as pistas! Vou procurar outra no Vale dos Cr'];
const APRENDI=['Casco forrado: o pó de cristal no meio não deixa o frio entrar.','Motor que aquece: o calor passa por dentro das paredes.','Asas e cachecol: o bico é a parte que mais congela.'];
const ETAPAS=['Casco forrado','Motor que aquece','Asas e cachecol'],CUSTO_ET={1:{ferro:60,cristal:40},2:{cristal:60,comida:80}};
const CAPS={1:{n:'O primeiro risco',pg:3,res:['comida','ferro','cristal'],b:['nave','jardim','fogueira','casinha','plantacao','mina','quartel'],m:[

 ['Toque num explorador e depois numa pedra de ferro. Junte 15',()=>S.tot.ferro,15,'ferro',{comida:20},1,'ferro'],
 ['Toque na Cápsula e crie um Batedor',()=>cnt('batedor'),1,'capsula',{comida:15},1,'batedor'],
 ['Cumpra a promessa: plante um Jardim e veja a cor voltar',()=>have('jardim'),1,0,{comida:20},1,'jardim'],
 ['Construa uma Casinha para caber mais gente',()=>have('casinha'),1,0,{comida:20},1,'casinha'],
 ['Selecione o batedor e toque em Explorar sozinho. Descubra 20% da Lua',()=>S.desc,20,0,{ferro:20},2,'desc'],
 ['O batedor está procurando! Ache uma página do Beto',()=>livresPg(),1,'pagina',{comida:30},2,'pag1'],
 ['Acenda uma Fogueira para todo mundo descansar',()=>have('fogueira'),1,0,{comida:20},2,'fogueira'],
 ['Construa a Base de Mineração (libera com 60 de ferro)',()=>have('mina'),1,'ferro',{comida:30},2,'mina'],
 ['Toque na Base de Mineração e crie um Minerador',()=>cnt('minerador'),1,'mina',{comida:20},2,'minerador'],
 ['Ache a segunda página, em outra beirada da Lua',()=>livresPg(),2,'pagina',{comida:30,ferro:20},2,'pag2'],
 ['Ache cristal cor-de-rosa e junte 30',()=>S.tot.cristal,30,'cristal',{ferro:40},2,'cristal'],
 ['A última página está presa com as Borrachas. Construa um Quartel para formar soldados',()=>have('quartel'),1,0,{comida:40,cristal:10},3,'quartel'],
 ['Tenha 2 tipos diferentes de guerreiro',()=>new Set(exer().map(u=>u.t)).size,2,'quartel',{comida:40},3,'guerreiros'],
 ['Defenda a base: derrote as Borrachas',()=>S.treino===2?1:0,1,0,{ferro:20,cristal:10},3,'treino'],
 ['Deixe 4% da Lua colorida com jardins',()=>S.cor,4,0,{comida:30,ferro:20},3,'cor'],
 ['Junte 5 guerreiros para enfrentar os seguranças',()=>exer().length,5,'quartel',{comida:40,ferro:20},3,'exercito'],
 ['Vença os seguranças e abra a jaulinha',()=>S.solta?1:0,1,'jaula',{cristal:40,comida:30},3,'jaula'],
 ['O projeto está completo! Toque em Construir e comece a nave',()=>etapa(),1,0,{cristal:20},4,'casco'],
 ['Toque na nave e monte o motor que aquece',()=>etapa(),2,'nave',{comida:40},4,'motor'],
 ['Agora as asas e o cachecol',()=>etapa(),3,'nave',{comida:20},4,'asas'],
 ['Toque na nave, escolha a tripulação e decole',()=>S.voou,1,'nave',{},4,'decola']]}};
function mundoCap(spot){if(S.longa)return mundoLua(spot);const a=rnd(0,TAU);poi('pagina',1090,1150,0,a);poi('pagina',1090,1150,0,a+2.2); // nas beiradas da Lua, uma longe da outra

 spot('cristal',330,420,1,200,a+.8);spot('cristal',430,700,4,220);spot('cristal',700,1100,4,240);spot('ferro',380,1100,12,250);spot('fruta',340,1050,7,170);
 for(let i=0;i<8;i++)poi('bau',320+i*45,480+i*80);poi('mirante',430,560,0,a+3.1);poi('mirante',700,900,0,a+1);poi('mirante',700,900,0,a+5.2);poi('bau',520,640,0,a+5.1);fundaBase(a+4.24,840,940);prende(add('p',{k:'p',t:'pagina',x:0,y:0}));{const b=baseF();if(b)jazidas(Math.atan2(b.y,b.x),470,580,['ferro','cristal'])}cam={x:0,y:-10,z:zIni()};ver();zeraCor()}
/* a última página fica presa numa jaulinha, na casa das Borrachas, com dois seguranças na porta */
function prende(p){const b=baseF()||{x:p.x||600,y:p.y||0},c=Math.atan2(-b.y,-b.x),d=baseF()?205:0;for(let k=0;k<60;k++){const a=c+(k%2?1:-1)*k*.05,x=b.x+Math.cos(a)*(d+k),y=b.y+Math.sin(a)*(d+k);p.x=x;p.y=y;const S0=S.p;S.p=S0.filter(q=>q!==p);const ok=livre(x,y,46,12);S.p=S0;if(ok)break}
 p.jaula=1;for(const i of[-1,1]){const e=nasceE('seguranca',p);e.x=e.hx=p.x+i*70;e.y=e.hy=p.y+9;e.seg=p.id;e.face=i}return p}
const presaJ=()=>S.p.find(p=>p.jaula),segs=()=>S.e.filter(e=>e.seg),livresPg=()=>S.pg-(S.solta?1:0);
const DIZ_SEG=['Seu nome não está na lista.','Circulando, circulando!','Sem crachá, não entra.','Evento fechado, amigo.','Tira a mão da grade!','Meu chefe não gosta de giz.'],DIZ_PAG=['Me tirem daqui!','Eu sou só um papel!','Alguém traz uma lixa?','Psiu! Aqui!'];
// um pouco de conversa na porta da jaula
function papoJ(){const p=presaJ();if(!p||!visto(p.x,p.y)||!naTela(p)||(S.pj||0)>S.t)return;S.pj=S.t+4.5+Math.random()*4;const G=segs().filter(e=>e.cd<=0);if(Math.random()<.35||!G.length)fala(p,um(DIZ_PAG),2.6);else fala(um(G),um(DIZ_SEG),2.6)}
// partidas salvas antes da jaulinha: as páginas soltas perdem os guardas e a mais longe vai para a jaula
function mudaPaginas(era){S.mv=4;if(S.cap!==1)return;for(const p of S.p)if(p.t==='pagina')S.e=S.e.filter(e=>!(e.zz&&e.hx!==undefined&&!e.casa&&dist(e,p)<200)||(delete by[e.id],0));
 const P2=S.p.filter(p=>p.t==='pagina').sort((a,b)=>Math.hypot(b.x,b.y)-Math.hypot(a.x,a.y));if(P2[0])prende(P2[0]);else S.solta=1;const m=missoes(),de=id=>m.findIndex(q=>q[6]===id);
 if(era){const id=S.voou?'fim':['ferro','batedor','jardim','casinha','desc','pag1','fogueira','mina','minerador','cristal','quartel','guerreiros','treino','cor','pag2','pag3','casco','motor','asas','decola'][S.mis]||'fim',meio=['cristal','quartel','guerreiros','treino','cor','pag2','pag3'].includes(id);
  S.mis=id==='fim'?m.length:meio&&livresPg()<2?de('pag2'):/^pag[23]/.test(id)?de('exercito'):de(id)}
 S.gm='';if(S.guia>=14)S.fase=m[S.mis]?.[5]||4}

// o que o jogador já descobriu, em todas as partidas
const chavePR='crayonmoon-caderno'+(DEMO?'-demo':'');let PR={pg:0,v:{},cap:0};try{PR=Object.assign(PR,JSON.parse(localStorage.getItem(chavePR)))}catch(e){}
const guardaPR=()=>{try{localStorage.setItem(chavePR,JSON.stringify(PR))}catch(e){}};
// coisas do mapa que ninguém pegou ainda aparecem como ???
const conhece=p=>p.t==='mat'?S.ped>0:p.t==='capa'||p.t==='tampa'?sabe()||!!S.gd?.ideia:!!PR.v['p_'+p.t],conheceR=k=>k==='comida'||S.tot[k]>0||!!PR.v[k];
const viu=t=>{if(on&&!PR.v[t]){PR.v[t]=1;guardaPR()}};
const folha=i=>`<div class="folha paper"><img src="${IM['pg'+i]}" alt=""><p>${tx(TX_PG[i])}${i===2?'<span class="apagado">...</span>':''}</p><i class="assina">Beto</i></div>`;
// quanto do projeto da nave já foi achado
const projeto=n=>`<div class="projeto">${ETAPAS.map((t,i)=>`<div class="${i<n?'':'nao'}"><img src="${IM['nave'+(i+1)]}" alt=""><span>${i<n?tx(t):'?'}</span></div>`).join('')}</div>`;
function acharPagina(n){PR.pg=Math.max(PR.pg,n);guardaPR();sfx('done');momento(n>2?'jaula':'pag');pop1(`<h2>${tx('Página {0} do Beto',n)}</h2>${folha(n-1)}<p class="prox"><b>${tx('O que aprendemos')}</b>${tx(APRENDI[n-1])}</p>${projeto(n)}<button class="go paper" data-m="ok">${tx('Guardar no caderno')}</button>`)}
function caderno(){const G=[['Bonecos',Object.keys(U)],['Máquinas',Object.keys(E)],['Construções',Object.keys(B)],['Riquezas',Object.keys(pedra)]],nome=t=>U[t]?.n||B[t]?.n||RES[t]||tx({fruta:'Frutinhas',sugadora:'Sugadora',borracha:'Borracha',robozinho:'Robozinho',serra:'Serra',tanque:'Tanque',robozao:'Robozão',seguranca:'Segurança'}[t]);
 pop1(`<h2>${tx('Caderno')}</h2>${PR.pg?`<div class="cards">${TX_PG.map((_,i)=>i<PR.pg?folha(i):`<div class="folha paper vazia">?</div>`).join('')}</div>${projeto(PR.pg)}`:`<p>${tx('As páginas do Beto que você achar aparecem aqui.')}</p>`}${DEMO?'':cadernoGelo()+cadernoVale()+cadernoEscuro()}${(DEMO?[]:G).map(([n,L])=>`<b class="tit">${tx(n)} ${L.filter(t=>PR.v[t]).length}/${L.length}</b><div class="album">${L.map(t=>`<div class="${PR.v[t]?'':'nao'}"><img src="${IM['g_'+t]}" alt=""><span>${PR.v[t]?nome(t):'?'}</span></div>`).join('')}</div>`).join('')}<button class="go alt paper" data-m="gibi">${tx('Ver a abertura de novo')}</button><button class="go paper" data-m="${on?'ok':'fecha'}">${tx('Fechar')}</button>`)}
const abreCap=()=>S.cap===4?abreEscuro():S.cap===3?abreVale():S.cap===2?abreGelo():abreHQ(p=>{const vai=()=>{faixaT(tx('Capítulo {0}',1),tx(CAPS[1].n));espera=2.8};pousa(vai)});
function fimCap(){PR.cap=Math.max(PR.cap,S.cap);guardaPR();salvar()}

// tripulação: até 4 lugares, um toque coloca e outro tira
const LUGARES=4;let trip=[];
// o propulsor do Vale ocupa espaço: Nina, Borrachinha e mais uma pessoa
const tres=()=>vale()||lado();
const lugares=()=>tres()?2:LUGARES;
function tripula(t=trip){if(tres()&&by[S.nina])t=[S.nina,...t.filter(id=>id!==S.nina)].slice(0,lugares());const bo=S.u.find(u=>u.t==='borrachinha');trip=t.filter(id=>by[id]&&id!==bo?.id);const g={};S.u.filter(u=>!trip.includes(u.id)&&u!==bo).forEach(u=>(g[u.t]??=[]).push(u.id));
 pop1(`<h2>${tx('Quem vai na nave?')}</h2><p>${tres()?tx('O propulsor ocupa espaço, e só cabem três. A Nina e a Borrachinha já vão. Quem é a terceira pessoa?'):tx('Escolha até {0}. Vale misturar coletores, batedores e guerreiros.',LUGARES)+(bo?' '+tx('A Borrachinha vai sempre!'):'')}</p><div class="bancos"${bo?` style="grid-template-columns:repeat(${lugares()+1},1fr);max-width:${tres()?300:900}px;margin-inline:auto"`:''}>${bo?`<div class="paper">${im('borrachinha')}</div>`:''}${Array.from({length:lugares()},(_,i)=>{const u=by[trip[i]];return u&&tres()&&u.id===S.nina?`<div class="paper">${im(u.t)}</div>`:u?`<button class="paper" data-m="tira" data-id="${u.id}">${im(u.t)}</button>`:'<div class="paper vago"></div>'}).join('')}</div><div class="album esc">${Object.keys(g).map(k=>`<button data-m="poe" data-id="${g[k][0]}">${im(k)}<span>${U[k].n} x${g[k].length}</span></button>`).join('')}</div><button class="go paper${faltaTrip()?' off':''}" data-m="decola">${tx('Decolar!')}</button><button class="go alt paper" data-m="ok">${tx('Voltar')}</button>`)}
const faltaTrip=()=>tres()?trip.length<Math.min(lugares(),S.u.length-1):!trip.length;
function decola(){if(faltaTrip())return sfx('no');fecha();if(!S.voou)(PR.via??={})[S.cap+1]=Date.now();const b=naveV();sel=[];sheet=0;{const bo=S.u.find(u=>u.t==='borrachinha');if(bo&&!trip.includes(bo.id))trip.push(bo.id)}S.voo={t:0,f:0,h:0,ids:trip.slice()};for(const id of trip)setU(by[id],'idle');if(tres()){const bo=S.u.find(u=>u.t==='borrachinha');trip=[S.nina,bo?.id,...trip.filter(id=>id!==S.nina&&id!==bo?.id)].filter(id=>by[id])}{const k=S.cap>1?S.cap:'';PR['trip'+k]=trip.map(id=>by[id].t);PR['nom'+k]=trip.map(id=>by[id].nome)}guardaPR();$('hud').hidden=true;foco(b);sfx('done')}
const naveV=()=>neve2()||vale()||lado()?S.b[0]:nave();
function fimVoo(){S.voo=null;const b=naveV();S.emb.forEach((u,i)=>{u.x=b.x-45+i*30;u.y=b.y+70;u.st='idle';u.carry=0;u.hv=0;S.u.push(u);by[u.id]=u});S.emb=[];S.voou=1;PR.cap=Math.max(PR.cap,1);guardaPR();salvar();$('hud').hidden=false;foco(b);sfx('done');if(vale()||lado())return abreHQ(()=>cuidado(),lado()?6:5);if(neve2()){PR.cap=Math.max(PR.cap,2);guardaPR();return abreHQ(()=>cuidado(),3)}abreHQ(()=>cuidado(),4)}
function mapaGelo(fim){const Q=[['Lua',43,89,'Sua casa'],['Gelo Azul',77,88.5,'Descongelado!'],['Vale dos Cristais',66,60,'Próxima viagem'],['?',75.6,53],['?',25.6,38],['?',75,19.5]];
 pop1(`<h2>${tx(fim?'Objetivo cumprido!':'Mapa dos planetas')}</h2><div class="mapa paper"><img src="${IM.cartaz}" alt="">${Q.map(([n,x,y,s])=>`<span style="left:${x}%;top:${y}%">${n==='?'?n:tx(n)}${s?`<small>${tx(s)}</small>`:''}</span>`).join('')}</div><p>${tx('O gelo virou água, a água virou jardim, e a Borrachinha ganhou uma turma.')}</p><p class="prox"><b>${tx('Objetivo no Vale dos Cristais')}</b>${tx('Encontrar o Beto e abrir caminho até o Cristal-Mãe.')}</p>${S.voou&&neve2()?`<button class="go paper" data-m="viaja">${tx('Seguir viagem')}</button>`:''}<button class="go paper${S.voou?' alt':''}" data-m="ok">${tx('Continuar no Gelo Azul')}</button><button class="go alt paper" data-m="sair">${tx('Tela inicial')}</button>`)}
// a demo termina aqui: a nave decolou e o próximo mundo fica para o jogo completo
const PAGINA='https://claude.ai/artifact/RfttpdVZjmnixUMQ9kT8Js';
function fimDemo(fim){pop1(`<img class="larga2" src="${IM.q4}" alt=""><h2>${tx(fim?'Fim da demo!':'A próxima viagem')}</h2><p>${tx(fim?'A nave decolou rumo ao Vale dos Cristais. Mas, no meio do caminho, uma tempestade de gelo espera por ela...':'A nave ainda não está pronta. Quando ela decolar, a viagem começa!')}</p>${fim?`<p><b style="font-size:21px">${tx('Cor da Lua: {0}%. Jardins: {1}.',Math.round(S.cor*10)/10,have('jardim'))}</b></p>`:''}<p class="prox"><b>${tx('A viagem continua no jogo completo')}</b>${tx('Em breve para PC.')}</p><button class="go paper" data-m="amigo">${tx('Mandar para um amigo')}</button><button class="go alt paper" data-m="ok">${tx('Voltar para a Lua')}</button>${fim?`<button class="go alt paper" data-m="sair">${tx('Tela inicial')}</button>`:''}`)}
async function mandaAmigo(b){let ok=1;try{await navigator.clipboard.writeText(PAGINA)}catch(e){const t=document.createElement('textarea');t.value=PAGINA;document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}b.textContent=ok?tx('Link copiado!'):PAGINA;if(!ok)b.style.cssText='font-size:17px;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text'}
function mapa(fim){if(DEMO)return fimDemo(fim);if(S.cap===4)return mapaEscuro(fim);if(S.cap===3)return mapaVale(fim);if(S.cap===2)return mapaGelo(fim);const Q=[['Lua',43,89,'Sua casa'],['?',77,88.5],['Vale dos Cristais',66,60,'Próxima viagem'],['?',75.6,53],['?',25.6,38],['?',75,19.5]];
 pop1(`<h2>${tx(fim?'Objetivo cumprido!':'Mapa dos planetas')}</h2><div class="mapa paper"><img src="${IM.cartaz}" alt="">${Q.map(([n,x,y,s])=>`<span style="left:${x}%;top:${y}%">${n==='?'?n:tx(n)}${s?`<small>${tx(s)}</small>`:''}</span>`).join('')}</div><p class="prox"><b>${tx('Próxima viagem')}</b>${tx('Seguir o rastro do Beto até o Vale dos Cristais.')}</p><p>${tx(fim?'A blindagem funcionou! O Beto foi para o Vale dos Cristais, atrás de quem desenhou os mundos.':'As páginas do Beto apontam para o Vale dos Cristais. Falta a nave para chegar lá.')}</p>${fim?`<p>${tx('Agora a colônia pode crescer em outros planetas, com a Lua como casa.')}</p>`:''}${S.voou?`<button class="go paper" data-m="viaja">${tx('Seguir viagem')}</button>`:''}<button class="go paper${S.voou?' alt':''}" data-m="ok">${tx('Voltar para a Lua')}</button>${fim?`<button class="go alt paper" data-m="sair">${tx('Tela inicial')}</button>`:''}`)}
