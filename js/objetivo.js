/* ---------- objetivo de cada lugar e aulas do capítulo 1 ---------- */
// Todo planeta tem um objetivo só, claro, dividido em passos. Ele fica no botão abaixo do minimapa.
const OBJ={
 1:{onde:'Objetivo na Lua',nome:'Blindar uma nave contra o frio',porque:'O céu é tão frio que congela qualquer nave no caminho. As páginas que o Beto deixou ensinam a blindar a nossa.',img:'q3',
  l:()=>[['Achar 2 páginas com o batedor',Math.min(2,livresPg()),2],['Libertar a página da jaulinha',S.solta?1:0,1],['Montar o casco forrado',+(etapa()>0),1],['Montar o motor que aquece',+(etapa()>1),1],['Fazer as asas e o cachecol',+(etapa()>2),1],['Decolar com a tripulação',S.voou?1:0,1]]},
 0:{onde:'Objetivo da Colônia livre',nome:'Derrubar a Base das Borrachas',porque:'Ela cresce sozinha e manda soldados. Fique forte antes que ela fique!',img:'fab1',
  l:()=>[['Construir um Quartel',Math.min(1,have('quartel')),1],['Juntar 8 guerreiros',Math.min(8,exer().length),8],['Derrubar a base delas',S.won?1:0,1]]}};
const metasDe=()=>neve2()?METAS_N():longa()?METAS():OBJ[S.cap].l(),quanto=()=>{const L=metasDe();return[L.reduce((s,q)=>s+q[1],0),L.reduce((s,q)=>s+q[2],0)]};
const objD=()=>neve2()?OBJ_N:OBJ[S.cap];
function objetivo(inicio){const o=objD();sfx('done');pop1(`<img class="larga2" src="${IM[o.img]}" alt=""><div class="alvo"><small>${tx(o.onde)}</small><h2>${tx(o.nome)}</h2></div><p>${tx(o.porque)}</p><ul class="metas">${metasDe().map(([t,v,m])=>`<li class="${v>=m?'feita':''}"><i>${v>=m?`<img src="${IM.certo}" alt="">`:''}</i><span>${tx(t)}</span>${m>1?`<b>${v}/${m}</b>`:''}</li>`).join('')}</ul><button class="go paper" data-m="ok">${tx(inicio?'Vamos lá!':'Voltar ao jogo')}</button>`)}
// o objetivo é anunciado por cima do jogo e depois mora no botão
function bandeira(){const o=objD();espera=2.6;sfx('done');faixaT(`<img src="${IM[S.cap?o.ic||'nave3':o.img]}" alt="">${tx(o.onde)}`,tx(o.nome));document.querySelector('.faixa').classList.add('obj');const e=$('meta');setTimeout(()=>{e.classList.remove('up');void e.offsetWidth;e.classList.add('up')},2700)}
function pintaMeta(){const e=$('meta'),[v,m]=quanto(),k=S.cap+'|'+v+'|'+lang;if(e.dataset.k===k)return;const nova=e.dataset.k&&e.dataset.k[0]===k[0]&&+e.dataset.k.split('|')[1]<v;e.dataset.k=k;const i=objD().ic||(S.cap?'nave3':'fab1'),q=100-Math.round(v/m*100);
 e.innerHTML=`<span class="sil"><img src="${IM[i]}" alt=""><img src="${IM[i]}" alt="" style="clip-path:inset(${q}% 0 0 0)"></span><span><small>${tx('Objetivo')}</small>${v}/${m}</span>`;if(nova){e.classList.remove('up');void e.offsetWidth;e.classList.add('up')}}

/* para onde a mãozinha aponta em cada missão */
const faltaDe=c=>Object.keys(c).filter(k=>S.res[k]<c[k]);
const daCapsula=(t,n=1)=>cnt(t)>=n||S.b[0].q.includes(t);
const miraB=b=>b&&{x:b.x,y:b.y-(B[b.t].flat?0:26),w:1};
function miraExplora(){if(!cnt('batedor'))return S.b[0].q.includes('batedor')?null:miraTreina('capsula','batedor');if(S.u.some(u=>u.auto))return null;return noDock('[data-a=auto]')?{el:'#dock [data-a=auto]'}:miraU(S.u.find(u=>u.t==='batedor'))}
// falta recurso: aponta alguém livre e depois onde buscar
function miraColeta(k){const sabe=u=>U[u.t].rate?.[k],pega=S.u.filter(u=>u.cr===k&&(u.st==='gather'||u.st==='ret'||(u.st==='fogo'&&u.dep))),livreU=u=>sabe(u)&&(u.st==='idle'||(u.st==='fogo'&&!u.dep));if(pega.length>2)return null;
 const o=(k==='comida'&&S.b.find(b=>B[b.t].farm&&b.done&&!b.seca&&naFazenda(b)<2))||perto({x:0,y:0},S.n,n=>rec(n)===k&&visto(n.x,n.y)&&!S.e.some(e=>!e.tr&&dist(e,n)<170));if(!o)return pega.length?null:miraExplora();
 if(sel.some(u=>u.k==='u'&&sabe(u)&&!pega.includes(u)))return{x:o.x,y:o.y-10,w:1};
 return miraU(perto(o,S.u,livreU)||(pega.length&&passoT<12?null:perto(o,S.u,u=>u.t==='minerador'&&sabe(u)&&!pega.includes(u))||perto(o,S.u,u=>sabe(u)&&!pega.includes(u)&&u.st!=='build'&&u.cr!=='comida')))}
function miraFaz(t,c=B[t].cost){if(S.b.some(b=>b.t===t&&!b.done))return null;const k=faltaDe(c)[0];return k?miraColeta(k):miraObra(t)}
function miraTreina(bt,t){const b=S.b.find(b=>b.t===bt&&b.done);if(!b||S.b.some(b=>b.q.includes(t)))return null;if(pop()>=cap())return miraFaz('casinha');const k=faltaDe(U[t].cost)[0];if(k)return miraColeta(k);return sel[0]===b?{el:`#dock [data-t=${t}]`}:miraB(b)}
const miraTropa=()=>dk==='d'?{el:'#dock [data-a=army]'}:sel.length&&noDock('[data-a=close]')?{el:'#dock [data-a=close]'}:sheet?{el:'#dock [data-a=close]'}:null;
// página vigiada: tem Borracha ou robô de guarda em volta, e aí só soldado resolve
const vigias=p=>S.e.filter(e=>!e.tr&&dist(e,p)<190);
const paginaAlvo=()=>presaJ()||null;
const soldados=()=>exer().length+S.b.reduce((s,b)=>s+b.q.filter(t=>U[t].war).length,0),preciso=()=>5;
function miraSoldado(){if(have('quartel'))return miraTreina('quartel',['escudeiro','guarda','lancador'][exer().length%3]);return S.tot.cristal<30?miraColeta('cristal'):miraFaz('quartel')}
function miraPagina(){const p=paginaAlvo();if(!p)return null;p.dica=p.sig=1;const v=segs().length?segs():vigias(p),guerra=v.length>0;
 if(guerra&&exer().length<preciso(p))return soldados()<preciso(p)?miraSoldado():null;
 const G=guerra?exer():S.u.filter(u=>u.t==='batedor');if(!G.length)return miraExplora();
 if(G.some(u=>u.st==='attack'||(u.st==='move'&&Math.hypot(u.tx-p.x,u.ty-p.y)<140)))return null;
 if(!sel.some(u=>G.includes(u)))return guerra?miraTropa():miraU(G[0]);
 const e=guerra&&perto(p,v,e=>visto(e.x,e.y));return e?{x:e.x,y:e.y-14,w:1}:{x:p.x,y:p.y,w:1}}
// páginas livres: o batedor procura; quando a onda amarela aparece, dá para mandar ele direto
function miraLivre(){const p=S.p.filter(p=>p.t==='pagina'&&!p.jaula).sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y)),o=p.find(p=>p.sig);if(!o){if(passoT>240&&p[0])p[0].dica=p[0].sig=1;return miraExplora()}
 const G=S.u.filter(u=>u.t==='batedor');if(!G.length)return miraExplora();if(G.some(u=>u.st==='move'&&Math.hypot(u.tx-o.x,u.ty-o.y)<60))return null;return sel.some(u=>G.includes(u))?{x:o.x,y:o.y,w:1}:miraU(G[0])}
const sinalPg=()=>S.p.some(p=>p.t==='pagina'&&!p.jaula&&p.sig)?'Onda amarela! Selecione o batedor e toque nela.':'';
function miraEtapa(c){const b=nave();if(!b||!b.done)return null;const k=c&&faltaDe(c)[0];if(k)return miraColeta(k);return sel[0]===b?{el:`#dock [data-a=${c?'etapa':'tripula'}]`}:miraB(b)}
// lição do laço: aparece uma vez, quando já existe uma turma para juntar
const semTurma=()=>S.aulaL||S.lacou||exer().length<3;
function reune(){const c={x:30,y:250};exer().forEach((u,i)=>{setU(u,'move');u.tx=c.x-34+i%3*34;u.ty=c.y+(i/3|0)*30-8});sel=[];sheet=0;foco({x:c.x,y:c.y-70})}
const AULA_LACO=[
 {pula:semTurma,antes:reune,d:()=>[{t:PC?'Quer chamar só alguns? Segure o botão direito do mouse e desenhe um laço em volta deles.':'Quer chamar só alguns? Segure o dedo na tela e, sem soltar, desenhe um laço em volta deles.',img:'n7'}]},
 {pula:semTurma,get t(){return PC?'Segure o botão direito e desenhe um laço em volta dos guerreiros.':'Segure o dedo e desenhe um laço em volta dos guerreiros.'},mira(){const E=exer();if(!E.length)return null;const x=E.reduce((s,u)=>s+u.x,0)/E.length,y=E.reduce((s,u)=>s+u.y-20,0)/E.length;return{laco:Math.max(50,...E.map(u=>Math.hypot(u.x-x,u.y-20-y)+32)),x,y}},ok(){const f=S.lacou||passoT>45;if(f)S.aulaL=1;return f}}];
const temG=t=>cnt(t)||S.b.some(b=>b.q.includes(t)),atacando=()=>exer().some(u=>u.st==='attack'),selG=()=>sel.some(u=>u.k==='u'&&U[u.t].war);
function treino(){S.treino=1;const b=baseF()||{x:0,y:-900},a=Math.atan2(b.y,b.x);S.viuInv=0;for(let i=0;i<3;i++){const e=nasceE('borracha',{x:Math.cos(a)*600,y:Math.sin(a)*600});e.hp=e.mh=26}anuncia()}

// o cartão da Nina diz sempre o próximo toque
const falta=k=>{const a=miraColeta(k);return a?tx(sel.some(u=>u.k==='u'&&U[u.t].rate?.[k])?'Falta {0}. Agora toque onde tem!':'Falta {0}. Toque em alguém para ir buscar.',RES[k].toLowerCase()):tx('Estamos juntando {0}. Já já dá!',RES[k].toLowerCase())};
function falaObra(t,c=B[t].cost){if(S.b.some(b=>b.t===t&&!b.done))return tx('Construindo: {0}. Falta pouco!',B[t].n);if(place)return place.rato?'Leve o mouse até o lugar e clique.':'Escolha o lugar e toque em Construir aqui.';const k=faltaDe(c)[0];if(k)return falta(k);return sheet?tx('Agora escolha: {0}.',B[t].n):tx('Já dá para fazer: {0}. Toque em Construir!',B[t].n)}
function falaTreina(bt,t){const b=S.b.find(b=>b.t===bt&&b.done);if(!b)return'';if(S.b.some(b=>b.q.includes(t)))return tx('Treinando: {0}. Falta pouco!',U[t].n);if(pop()>=cap())return'Não cabe mais ninguém. Vamos fazer outra Casinha!';const k=faltaDe(U[t].cost)[0];if(k)return falta(k);return sel[0]===b?tx('Agora escolha: {0}.',U[t].n):tx('Toque aqui: {1}. Depois, crie: {0}.',U[t].n,B[bt].n)}
function falaEtapa(c,s){const b=nave();if(!b||!b.done)return'Estão montando a nave. Já já fica pronta!';const k=c&&faltaDe(c)[0];if(k)return falta(k);return sel[0]===b?s:'Toque na nave para continuar a montagem.'}
// d: conversa que abre a missão · p: passinhos antes dela · mira: mãozinha · custo: mostra o que falta
const GUIAS={
 desc:{p:[{pula:()=>S.viuMini,d:()=>[{t:'Esta bolinha é o minimapa. Ela mostra a Lua inteira, e o azul-escuro é o que falta descobrir.',img:'batedor',luz:'#mini'}]},
   {t:'Toque no minimapa para ver a Lua inteira!',mira:()=>({el:'#mini'}),ok:()=>S.viuMini},
   {pula:()=>!glb,d:()=>[{t:'Esta é a nossa Lua todinha! As bolinhas brancas são os nossos amigos, e o quadrado mostra onde você estava.',img:'capsula'},{t:'Toque num lugar para ir até lá, ou no minimapa de novo para voltar.',luz:'#mini'}]}],mira:miraExplora},
 pag1:{d:()=>[{t:'O vento levou as páginas para as beiradas da Lua! Perto de uma, aparecem ondas amarelas.',img:'pagina'}],t:sinalPg,mira:miraLivre},
 pag2:{d:()=>[{t:'A segunda página está em outra beirada, longe da primeira. Veja no minimapa o que ainda está escuro!',img:'batedor'}],t:sinalPg,mira:miraLivre},
 fogueira:{d:()=>[{t:'Uma página já é nossa! Mas repare: quem trabalha muito cansa, fica com soninho e anda devagar.',img:'n6'},{t:'Uma fogueira resolve. O cansado vai até ela, se esquenta e volta sozinho ao trabalho!',img:'fogueira'},{t:'É igual ao jardim: escolha alguém, toque em Construir e marque o lugar. Fica melhor perto de onde trabalham!',img:'martelo'}],t:()=>falaObra('fogueira'),mira:()=>miraFaz('fogueira'),custo:()=>B.fogueira.cost},
 mina:{d:()=>[{t:'A nave vai gastar muito ferro, e só com exploradores demora. Precisamos de uma Base de Mineração!',img:'mina'},{t:'Ela custa 50 de ferro. Construa perto das pedras, que o caminho fica curtinho.',img:'g_ferro'}],t:()=>S.b.some(b=>b.t==='mina')||S.tot.ferro>=60?falaObra('mina'):falta('ferro'),mira:()=>S.tot.ferro<60?miraColeta('ferro'):miraFaz('mina'),custo:()=>B.mina.cost},
 minerador:{d:()=>[{t:'Cada base ensina uma profissão. Vamos criar o nosso primeiro minerador!',img:'minerador'}],t:()=>falaTreina('mina','minerador'),mira:()=>miraTreina('mina','minerador')},
 cristal:{d:()=>[{t:'O motor da nave usa cristal. Aqui tudo acaba, pedra, frutinha e até a terra, por isso a gente explora!',img:'g_cristal'}],mira:()=>miraColeta('cristal')},
 quartel:{t:()=>S.tot.cristal<30&&!S.b.some(b=>b.t==='quartel')?falta('cristal'):falaObra('quartel'),mira:()=>S.tot.cristal<30?miraColeta('cristal'):miraFaz('quartel'),custo:()=>B.quartel.cost},
 guerreiros:{antes(){const b=S.b.find(b=>b.t==='quartel'&&b.done);b&&foco(b)},d:()=>[{t:'Comece pelo Escudeiro. Ele vai na frente e aguenta muita pancada!',img:'escudeiro'}],
  p:[{get t(){return falaTreina('quartel','escudeiro')},mira:()=>miraTreina('quartel','escudeiro'),custo:()=>U.escudeiro.cost,ok:()=>temG('escudeiro')},
   {d:()=>[{t:'Ele já está treinando! Agora o Guarda: ele fica atrás e atira rápido, de longe.',img:'guarda'}]},
   {get t(){return falaTreina('quartel','guarda')},mira:()=>miraTreina('quartel','guarda'),custo:()=>U.guarda.cost,ok:()=>temG('guarda')}],
  t:()=>temG('escudeiro')&&temG('guarda')?'Os dois estão treinando. Já já ficam prontos!':'',mira(){const t=['escudeiro','guarda','lancador'].find(t=>!cnt(t)&&!S.b.some(b=>b.q.includes(t)));return t?miraTreina('quartel',t):null}},
 treino:{d:()=>[{t:'Atenção: as Borrachas vêm aí! Toda vez que elas invadem, o alarme toca e um sinal vermelho pisca no minimapa.',img:'borracha'},{t:'Vou te mostrar como a gente se defende. Fique calmo, a cápsula aguenta!',img:'guarda'}],depois:treino,
  pausas:[{k:'t1',se:()=>S.treino===1&&S.viuInv&&!selG()&&!atacando(),d:()=>[{t:'Lá vêm elas! O botão Defesa chama todos os guerreiros de uma vez.',img:'escudeiro'}]},
   {k:'t2',se:()=>S.treino===1&&selG()&&!atacando(),d:()=>[{t:'Quem tem um círculo em volta espera a sua ordem. Agora toque numa Borracha, e eles atacam!',img:'borracha'}]}],
  mira(){const e=perto({x:0,y:0},ondas(),()=>1);if(!e)return null;if(!S.viuInv)return{el:'#wave'};if(exer().some(u=>u.st==='attack'))return null;return sel.some(u=>u.k==='u'&&U[u.t].war)?{x:e.x,y:e.y-14,w:1}:miraTropa()},
  t:()=>!S.viuInv?'Toque no aviso vermelho para ver onde elas estão.':sel.some(u=>u.k==='u'&&U[u.t].war)?'Agora toque numa Borracha para atacar!':'Toque em Defesa para chamar todos os guerreiros.'},
 cor:{d:()=>[{t:'Vencemos! Quem se machucou sara sozinho perto da Cápsula.',img:'capsula'},{t:'Por onde passam, as Borrachas apagam a cor. Vamos plantar mais jardins e trazer tudo de volta!',img:'jardim'}],mira:()=>S.b.some(b=>b.t==='jardim'&&(!b.done||S.t-b.nasc<14))||have('jardim')>13?null:miraFaz('jardim'),custo:()=>B.jardim.cost},
 exercito:{d:()=>[{t:'As Borrachas crescem com as riquezas que sugam da Lua. Derrote as sugadoras, e elas demoram mais para evoluir!',img:'sugadora'},{t:'Para buscar a página da jaulinha, precisamos de 5 guerreiros. Falta conhecer o Lançador!',img:'jaula'},{t:'Ele joga bolas de giz de bem longe e acerta vários de uma vez.',img:'lancador'}],
  p:[{get t(){return falaTreina('quartel','lancador')},mira:()=>miraTreina('quartel','lancador'),custo:()=>U.lancador.cost,ok:()=>temG('lancador')},
   {t:'Muito bem! Agora chegue a 3 guerreiros.',v:()=>exer().length,m:3,mira:()=>soldados()<3?miraSoldado():null,ok:()=>exer().length>2},...AULA_LACO],mira:()=>soldados()<5?miraSoldado():null},
 jaula:{d:()=>[{t:'Chegou a hora! Os dois seguranças se acham muito importantes, mas nós temos um exército.',img:'seguranca'},{t:'Vou te ensinar a atacar. Cuidado só com uma coisa: quem cair não volta.',img:'escudeiro'}],mira:miraPagina,p:AULA_LACO,
  pausas:[{k:'j1',se:()=>presaJ()&&segs().length&&exer().length>=5&&selG()&&!atacando(),antes:()=>foco(presaJ()),d:()=>[{t:'Todos prontos, e aqui estão os seguranças. Toque num deles, e a turma toda vai atacar!',img:'seguranca'}]},
   {k:'j2',se:()=>segs().some(s=>exer().some(u=>u.st==='attack'&&dist(u,s)<230)),d:()=>[{t:'Começou! O Escudeiro segura a pancada, e os outros atiram lá de trás.',img:'escudeiro'}]},
   {k:'j3',se:()=>presaJ()&&!segs().length,antes:()=>foco(presaJ()),d:()=>[{t:'Vencemos os seguranças! Agora leve alguém até a jaulinha para soltar a página.',img:'jaula'}]}],
  t:()=>!segs().length?'Caminho livre! Leve alguém até a jaulinha para abrir.':atacando()?'A turma está enfrentando os seguranças!':exer().length<5?'Precisamos de 5 guerreiros para vencer os seguranças.':sel.some(u=>u.k==='u'&&U[u.t].war)?'Agora toque num segurança!':'Exército pronto! Toque em Defesa para chamar todos.',cont:()=>segs().length&&exer().length<5?[exer().length,5]:null},
 casco:{t:()=>falaObra('nave'),mira:()=>miraFaz('nave'),custo:()=>B.nave.cost},
 motor:{d:()=>[{t:'O casco está pronto! É ele que protege a tripulação lá no espaço.',img:'nave1'},{t:'Agora o motor, que leva a nave para longe. Ele gasta ferro e cristal.',img:'g_cristal'}],t:()=>falaEtapa(CUSTO_ET[1],'Agora toque em Montar o motor que aquece.'),mira:()=>miraEtapa(CUSTO_ET[1]),custo:()=>CUSTO_ET[1]},
 asas:{d:()=>[{t:'O motor está pronto! Faltam só as asas, que ajudam a nave a pousar com calma.',img:'nave2'}],t:()=>falaEtapa(CUSTO_ET[2],'Agora toque em Fazer as asas e o cachecol.'),mira:()=>miraEtapa(CUSTO_ET[2]),custo:()=>CUSTO_ET[2]},
 decola:{d:()=>[{t:'A nave está pronta, conseguimos juntos! Escolha quem vai e aperte Decolar.',img:'nave3'}],mira:()=>miraEtapa()}};
const missaoG=()=>S.cap===1&&!guiando()&&missoes()[S.mis],guiaM=()=>GUIAS[missaoG()?.[6]];
// perdeu gente demais: antes de seguir, a colônia se refaz
function reforco(m){if(S.voou||S.treino!==2||m[5]<3)return null;const mao=S.u.filter(u=>U[u.t].rate?.ferro).length,q=ondas().length?1:m[5]>3?2:0;
 if(mao<2)return{t:'Falta gente para trabalhar! Crie outro explorador na Cápsula.',v:()=>mao,m:2,mira:()=>miraTreina('capsula','explorador'),custo:()=>U.explorador.cost,mis:1,cara:'ninaT'};
 if(exer().length<q)return{t:have('quartel')?'Ficamos sem soldados! Vamos formar outros no Quartel.':'Ficamos sem soldados! Vamos construir outro Quartel.',v:()=>exer().length,m:q,mira:()=>soldados()<q?miraSoldado():null,mis:1,cara:'ninaT'};return null}
// sem ninguém para enfrentar, elas pegam o que querem e vão embora: perder não vira castigo sem fim
// com soldados, elas só desistem depois de muito tempo sem ninguém ir enfrentar
let semEx=0;
function cansam(dt){const w=ondas(),ex=exer().length;if(!(S.cap===1||S.cap===3)||!w.length||(ex&&!(longa()||S.cap===3))||S.u.some(u=>u.st==='attack'&&w.includes(by[u.tg]))){semEx=0;return}if((semEx+=dt)<(ex?100:S.cap===3?75:25))return;semEx=0;const b=baseF();for(const e of ondas())if(b){const a=Math.random()*TAU;e.hx=b.x+Math.cos(a)*130;e.hy=b.y+Math.sin(a)*130;e.casa=1;e.vai=1;e.tg=0}else rem('e',e);aviso('As Borrachas se cansaram e foram embora.','borracha')}
// o Quartel é a única aula depois do começo: sem ele, a colônia não se defende
const liQ=()=>longa()&&S.cap===1&&!guiando()&&!S.voou&&!S.tevQ&&abre('quartel')&&!have('quartel')&&!ondas().length;
function aulaQ(dt){if(have('quartel')&&!S.tevQ){S.tevQ=1;mk2=''}if(!liQ())return;passoT+=dt;if(S.avLQ)return;S.avLQ=1;passoT=0;mk2='';sel=[];sheet=0;dialogo([{t:'Já dá para fazer o Quartel! Precisamos dele antes que as Borrachas cheguem.',img:'quartel'},{t:'É lá que os amigos treinam e viram guerreiros. Vamos construir agora: siga a mãozinha!',img:'escudeiro'}])}
// o passo que está valendo agora, com texto e mira
function passoVale(){if(guiando()){const p=PASSOS[S.guia];return typeof p.t==='function'?{...p,t:p.t()}:p}if(longa())return liQ()?{t:falaObra('quartel'),mira:()=>miraFaz('quartel'),custo:S.b.some(b=>b.t==='quartel')?null:()=>B.quartel.cost,mis:1}:null; // daqui em diante, o jogador vai sozinho, menos para fazer o primeiro Quartel
 const m=missaoG();if(!m)return null;const inv=ondas().length&&exer().length,g=inv?GUIAS.treino:guiaM(); // invasão passa na frente de tudo
 if(inv)return{t:g.t(),mira:g.mira,mis:1};const rf=reforco(m);if(rf)return rf;const s0=S.gm===m[6]&&g?.p?.[S.gp],s=s0&&!s0.d&&!s0.pula?.()&&s0;const c=g?.cont?.();return s||{t:g?.t?.()||m[0],v:c?()=>c[0]:m[1],m:c?c[1]:m[2],mira:g?.mira,custo:S.b.some(b=>!b.done&&!B[b.t].foe)?null:g?.custo,mis:1}}
function aulas(dt){if(longa())return aulaQ(dt);const m=missaoG();if(S.treino===1&&!ondas().length)S.treino=2;if(!m)return;const g=GUIAS[m[6]];
 if(S.fila?.length&&!ondas().length)return; // antes de seguir, conta para que serve o que ficou pronto
 if(S.gm!==m[6]){S.gm=m[6];S.gp=0;passoT=0;mk2=''}passoT+=dt;S.gd??={};
 if(g?.d&&!S.gd[m[6]]&&!ondas().length){g.antes?.();return dialogo(g.d(),()=>{S.gd[m[6]]=1;g.depois?.()})}
 for(const q of g?.pausas||[])if(!S.gd[q.k]&&q.se()){S.gd[q.k]=1;q.antes?.();return dialogo(q.d())} // uma pausa para cada coisa nova
 // alguém chegou perto da jaulinha antes da hora
 if(!S.avVig&&!ondas().length&&m[5]<3){const p=presaJ();if(p&&S.u.some(u=>dist(u,p)<290)){S.avVig=1;foco(p);return dialogo([{t:'Olha só! As Borrachas prenderam uma página numa jaulinha, com dois seguranças de óculos escuros.',img:'jaula'},{t:'O batedor não luta, então melhor sair de fininho. A gente volta com um exército!',img:'seguranca'}])}}
 const s=g?.p?.[S.gp];if(s&&s.pula?.()){S.gp++;passoT=0;mk2='';return}if(s?.d){if(ondas().length)return;s.antes?.();return dialogo(s.d(),()=>{S.gp++;passoT=0;mk2=''})}if(s&&s.ok()){S.gp++;passoT=0;mk2='';sfx('ok')}}

/* alarme de invasão: sirene, borda vermelha e sinal no minimapa */
let tAlarme=0,nAlarme=0;
function perigo(){tAlarme=0;nAlarme=0;S.viuInv=0;sfx('sirene');try{navigator.vibrate?.([180,90,180])}catch(e){}const p=$('perigo');p.hidden=false;p.style.animation='none';void p.offsetWidth;p.style.animation='';setTimeout(()=>p.hidden=true,3600)}
function vigia(dt){cansam(dt);const o=ondas();if(!o.length)return;if((tAlarme+=dt)>7&&nAlarme<5){tAlarme=0;const e=perto({x:0,y:0},o,()=>1);if(Math.hypot(e.x,e.y)>230){nAlarme++;sfx('alerta')}}}
/* pedido de socorro: qualquer boneco ou construção atacada avisa, uma vez por briga */
let brigas=[];
/* quem cai morre de verdade. No lugar fica uma caveirinha de giz, que some sozinha */
const TUMBA=18;let ultM=null;
const tumbas=()=>S.cv=(S.cv||[]).filter(c=>S.t-c.t<TUMBA),apagaT=c=>Math.min(1,(TUMBA-(S.t-c.t))/5);
function morre(o){if(o.cad){S.cad=0;add('p',{k:'p',t:'caderno',x:o.x,y:o.y,v:1,v9:S.t+1.5});aviso(tx('{0} deixou o caderno do Beto cair!',o.nome),'caderno',()=>foco(o),1)}po(o.x,o.y-20,U[o.t].cor,14);po(o.x,o.y-8,'#fffaf0',8);rem('u',o);tumbas().push({x:o.x,y:o.y,t:S.t});S.mortes=(S.mortes||0)+1;if(!on)return;sfx('morreu');$('toasts').querySelector(`[data-u="${o.id}"]`)?.remove();
 const ja=ultM&&ultM.s===S&&S.t-ultM.t<5&&ultM.el.isConnected,n=ja?ultM.n+1:1;if(ja)ultM.el.remove();aviso(n>1?tx('Perdemos {0} bonecos. Toque para ver onde.',n):tx('{0} morreu. Toque para ver onde.',o.nome||U[o.t].n),'caveira',()=>foco({x:o.x,y:o.y}),1);ultM={s:S,t:S.t,n,el:$('toasts').firstChild}}
// na primeira vez, e só depois da briga, a Nina explica
function explicaMorte(){if(!S.cap||!S.mortes||S.avMorte||dlg||guiando()||ondas().length||vivas().length||!$('pop').hidden)return;S.avMorte=1;dialogo([{t:'Perdemos um amigo. Para ter outro no lugar, vamos precisar de comida e minério.',img:'caveira',cara:'ninaT'}])}
function pintaTumbas(vis){for(const c of tumbas())if(vis(c.x,c.y,40)){const e=calm?1:Math.min(1,(S.t-c.t)*3);g.globalAlpha=Math.max(0,apagaT(c));img(SP.caveira,0,c.x,c.y,e);g.globalAlpha=1}}
function miniTumbas(){for(const c of tumbas()){mg.globalAlpha=Math.max(0,apagaT(c));mg.drawImage(SP.caveira.f[0],c.x-150,c.y-160,300,300);mg.globalAlpha=1}}
function sobAtaque(o,de){let b=brigas.find(b=>Math.hypot(b.x-o.x,b.y-o.y)<280);const nova=!b;if(nova)brigas.push(b={});b.x=o.x;b.y=o.y;b.t=S.t;if(!nova||o.t==='capsula'||!on)return;
 const guerra=o.k==='u'&&U[o.t].war&&o.st==='attack',onda=de&&de.hx===undefined&&!de.casa&&Math.hypot(o.x,o.y)<520;if(o.k==='u'&&!U[o.t].war)fala(o,'Socorro!',2.6);if((guerra&&naTela(o))||onda)return; // luta que a pessoa já está vendo ou invasão que já tocou a sirene
 sfx('socorro');try{navigator.vibrate?.(120)}catch(e){}aviso(o.k==='u'?tx('{0} está em perigo! Toque para ver.',o.nome||U[o.t].n):tx('Estão atacando: {0}. Toque para ver.',B[o.t].n),o.t,()=>{foco(by[o.id]||b);if(by[o.id])sel=[o]},1);$('toasts').firstChild.dataset.u=o.id}
// o batedor não luta: corre para longe e depois continua o passeio
function foge(u,e){const c=S.b[0],d=Math.hypot(u.x-e.x,u.y-e.y)||1,h=Math.hypot(c.x-u.x,c.y-u.y)||1;let x=u.x+(u.x-e.x)/d*170+(c.x-u.x)/h*170,y=u.y+(u.y-e.y)/d*170+(c.y-u.y)/h*170;const q=Math.hypot(x,y);if(q>R-60){x*=(R-60)/q;y*=(R-60)/q}u.st='move';u.tx=x;u.ty=y;u.rota=null;naBeira(u)}
const vivas=()=>brigas.filter(b=>S.t-b.t<5);
// seta na borda apontando para a briga que está fora da tela
function pintaBrigas(now){brigas=brigas.filter(b=>S.t>=b.t&&S.t-b.t<9);const z=cam.z;for(const b of vivas()){const x=(b.x-cam.x)*z+W/2,y=(b.y-cam.y)*z+H/2,base=W>=900?40:topoDock();if(x>20&&x<W-20&&y>70&&y<(W>=900?H-20:base))continue;const a=Math.atan2(y-H/2,x-W/2),px=clamp(x,34,W-34),py=clamp(y,W>=900?90:210,W>=900?H-130:base-26),k=1+(calm?0:Math.sin(now/130)*.13);g.save();g.translate(px,py);g.scale(k,k);g.fillStyle='#ff8a24';g.strokeStyle='#fffaf0';g.lineWidth=4;g.lineJoin='round';g.beginPath();g.arc(0,0,19,a+.55,a-.55+TAU);g.lineTo(Math.cos(a)*33,Math.sin(a)*33);g.closePath();g.stroke();g.fill();g.fillStyle='#fff';g.font='30px "Gochi Hand",cursive';g.textAlign='center';g.fillText('!',0,10);g.textAlign='left';g.restore()}}
function miniBrigas(){const V=vivas();mc.classList.toggle('briga',!!V.length);const q=calm?.5:performance.now()/800%1;for(const b of V){mg.fillStyle='#ff8a24';mg.beginPath();mg.arc(b.x,b.y,62,0,TAU);mg.fill();mg.strokeStyle='#ff8a24';mg.lineWidth=34;mg.globalAlpha=1-q;mg.beginPath();mg.arc(b.x,b.y,70+q*230,0,TAU);mg.stroke();mg.globalAlpha=1}}
function sinalMini(){miniBrigas();const o=ondas();mc.classList.toggle('invade',!!o.length);if(!o.length)return;const e=perto({x:0,y:0},o,()=>1),q=calm?.5:performance.now()/900%1,d=Math.hypot(e.x,e.y)||1;
 mg.setLineDash([70,55]);mg.lineDashOffset=calm?0:-performance.now()/9;mg.strokeStyle='#ff2a1a';mg.lineWidth=26;mg.beginPath();mg.moveTo(e.x,e.y);if(d>220)mg.lineTo(e.x/d*150,e.y/d*150);mg.stroke();mg.setLineDash([]);
 for(const k of[q,(q+.5)%1]){mg.globalAlpha=1-k;mg.lineWidth=34;mg.beginPath();mg.arc(e.x,e.y,60+k*230,0,TAU);mg.stroke()}mg.globalAlpha=1;
 for(const x of o){mg.fillStyle='#fff';mg.beginPath();mg.arc(x.x,x.y,62,0,TAU);mg.fill();mg.fillStyle='#ff2a1a';mg.beginPath();mg.arc(x.x,x.y,44,0,TAU);mg.fill()}}
const artesObj=()=>{SP.seguranca=spr(84,92,42,80,4,(p,f)=>{p.c.scale(.92,.92);arteSeg(p,f)});IM.seguranca=IM.g_seguranca=recorte(SP.seguranca.f[0]);
 // a página espia assustada por trás das grades
 SP.caveira=spr(60,60,30,34,1,p=>{for(const[a,b,c,d]of[[-21,8,21,20],[21,8,-21,20]]){p.line(L(a,b,c,d),INK,9);p.line(L(a,b,c,d),'#fffaf0',5)}for(const[x,y]of[[-22,6],[-23,11],[22,6],[23,11],[-22,18],[-20,22],[22,18],[20,22]])p.shape(p.oval(x,y,2.6),'#fffaf0',1.6);p.shape([[-17,-10],[-14,-22],[0,-28],[14,-22],[17,-10],[13,0],[9,3],[9,11],[-9,11],[-9,3],[-13,0]],'#fffaf0',2.8);p.shape(p.oval(-7,-9,4.6,5.2),INK,1);p.shape(p.oval(7,-9,4.6,5.2),INK,1);p.line([[-2,0],[0,-3],[2,0]],INK,2);p.line(L(-3,5,-3,11),INK,1.8);p.line(L(3,5,3,11),INK,1.8)});IM.caveira=recorte(SP.caveira.f[0]);
 SP.jaula=spr(104,112,52,94,2,(p,f)=>{const s=f?1:-1;p.shape(p.oval(0,2,42,11),'#5d6780',2.6);p.line([[-34,-4],[-34,-58],[-20,-76],[0,-82],[20,-76],[34,-58],[34,-4]],'#8d96aa',3);
  p.shape(p.poly([-17+s,-6],[-19+s,-54],[17+s,-56],[19+s,-7]),'#fffaf0',2.4);for(let i=0;i<3;i++)p.line(L(-12+s,-18+i*5,13+s,-18+i*5),'#9cc4ea',1.4);p.shape(p.oval(-6+s,-42,4.6,5.4),'#fff',1.6);p.shape(p.oval(8+s,-42,4.6,5.4),'#fff',1.6);p.dot(-5+s*2,-41,2);p.dot(9+s*2,-41,2);p.line([[-4+s,-30],[1+s,-33],[6+s,-30]],INK,1.8);p.shape([[16+s,-52],[13+s,-46],[17+s,-43],[20+s,-47]],'#8fd3f5',1.3);
  for(const x of[-34,-20,-7,7,20,34]){const y=x%34?-78+Math.abs(x)*.12:-58;p.line(L(x,2,x,y),INK,5.4);p.line(L(x,2,x,y),'#aab2c4',2.6)}p.line([[-34,-58],[-20,-74],[0,-82],[20,-74],[34,-58]],INK,6);p.line([[-34,-58],[-20,-74],[0,-82],[20,-74],[34,-58]],'#aab2c4',3);p.line(L(-34,-30,34,-30),INK,5);p.line(L(-34,-30,34,-30),'#aab2c4',2.4);
  p.dot(-7,-30,4,'#fffaf0');p.dot(7,-30,4,'#fffaf0');p.line([[14,-26],[14,-33],[20,-36],[26,-33],[26,-26]],INK,3);p.shape(p.rect(11,-27,18,15),'#ffd23c',2.2);p.dot(20,-20,2.2);p.line(p.oval(0,-87,4,4),INK,2.4,1)});IM.jaula=recorte(SP.jaula.f[0]);IM.certo=spr(36,36,18,18,1,p=>p.line([[-11,1],[-3,10],[12,-10]],'#2f9e4f',5.5)).f[0].toDataURL()};
