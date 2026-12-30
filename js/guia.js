/* ---------- guia: a primeira fase do capítulo 1, com a Nina ---------- */
// Cada passo tem um texto curto, para onde a mãozinha aponta e quando ele termina.
// Nada fica bloqueado: se a pessoa já fez, o passo passa sozinho.
let dlg=null,passoT=0,espera=0;
const dom=q=>document.querySelector(q),noDock=q=>dom('#dock '+q);
const nina=()=>by[S.nina]||S.u.find(u=>u.t==='explorador');
const miraU=u=>u&&{x:u.x,y:u.y-24,w:1};
const garante=(k,n)=>{if(S.res[k]<n)S.res[k]=n};
// caminho até construir algo: abre o menu, escolhe e confirma
const miraObra=t=>place?place.t===t&&{el:'#okb'}:sheet?{el:`#dock [data-b=${t}]`}:noDock('[data-a=build]')?{el:'#dock [data-a=build]'}:{el:'#dock [data-a=close]'};
const comeca=t=>S.b.some(b=>b.t===t);
const queroU=(f=()=>1)=>{const E=S.u.filter(u=>u.t==='explorador'&&u.st!=='build'&&f(u));return E.find(u=>u.st==='idle'&&u.id!==S.nina)||E.find(u=>u.st==='idle')||E.find(u=>u.id!==S.nina)||E[0]};
const temTrab=()=>trab().length>0,frutinha=()=>perto({x:0,y:0},S.n,n=>n.t==='fruta'&&visto(n.x,n.y)),naFruta=()=>S.u.some(u=>u.cr==='comida'&&u.st!=='idle'&&S.n.some(n=>n.id===u.tg&&n.t==='fruta'));
const PASSOS=[
 {fim:()=>bandeira(),d:()=>[
   {t:'Ufa, chegamos! Eu sou a Nina, e a nossa cápsula quebrou no pouso.',img:'q1'},
   {t:'Ela não voa mais, e nenhum de nós sabe fazer outra.',img:'q1',cara:'ninaT'},
   {t:'Mas o Beto, um aventureiro, explorou tudo isto antes de nós. Ele queria descobrir quem desenhou os mundos!',img:'n4'},
   {t:'Por onde passa, ele deixa páginas do caderno. Com elas, a gente pode fazer uma nave nova!',img:'pagina'},
   {t:'Agora, a nossa casa. Vem comigo!',img:'q2'}]},
 {d:()=>[{t:'Esta é a Cápsula, o coração da colônia. Aqui nascem os amigos e fica guardado tudo o que a gente junta.',img:'capsula'},{t:'Vou te ensinar uma coisa de cada vez, e o jogo espera enquanto eu falo. Pronto?',img:'explorador'}]},
 // escolher e mandar
 {id:'escolhe',t:'Toque em mim para me escolher!',mira:()=>miraU(nina()),ok:()=>sel.some(u=>u.t==='explorador')||S.u.some(u=>u.cr==='ferro')},
 {pula:()=>S.u.some(u=>u.cr==='ferro'),d:()=>[{t:'Isso! O círculo amarelo mostra quem está escolhido, esperando a sua ordem.',img:'explorador'},{t:'Está vendo aquela pedra vermelha? É ferro, e eu sei cavar!',img:'g_ferro'}]},
 {t:'Agora toque na pedra de ferro, e eu vou buscar.',mira(){if(!sel.some(u=>u.t==='explorador'))return miraU(nina());const n=perto({x:0,y:0},S.n,n=>n.t==='ferro');return n&&{x:n.x,y:n.y-12,w:1}},ok:()=>S.u.some(u=>u.cr==='ferro'&&(u.st==='gather'||u.st==='ret'))},
 {t:'Olha eu cavando! Depois eu levo tudo para a Cápsula.',ok:()=>S.tot.ferro>0,mira(){const u=nina();return passoT>8&&u&&u.st==='idle'?miraU(u):null}},
 {d:()=>[{t:'Eu cavo, levo para a Cápsula e volto sozinha. Não precisa mandar de novo!',img:'explorador'},{t:'Aqui em cima aparece o que já juntamos. O ferro serve para construir.',img:'g_ferro',luz:'#r_ferro'}]},
 {get t(){return PC?'Enquanto eu cavo, passeie pela Lua com as teclas WASD ou arrastando com o botão esquerdo.':'Enquanto eu cavo, arraste a tela para passear pela Lua.'},entra(){S.gx=[cam.x,cam.y]},mira:()=>PC?null:{arrasta:1},ok:()=>S.gx&&Math.hypot(cam.x-S.gx[0],cam.y-S.gx[1])>90},
 // comida
 {antes:()=>foco({x:0,y:40}),d:()=>[{t:'Muito bem! Mas ninguém vive só de pedra: a comida serve para chamar novos amigos.',img:'comida',luz:'#r_comida'},{t:'A plantação já tem alguém cuidando. Vamos mandar outro amigo colher frutinhas?',img:'plantacao'}]},
 {pula:()=>!frutinha(),t:'Toque num amigo que está parado.',mira:()=>miraU(queroU(u=>u.id!==S.nina)),ok:()=>sel.some(u=>u.t==='explorador')||naFruta()},
 {pula:()=>!frutinha(),t:'Agora toque nas frutinhas.',mira(){if(!temTrab())return miraU(queroU(u=>u.id!==S.nina));const n=frutinha();return n&&{x:n.x,y:n.y-12,w:1}},ok:()=>naFruta()},
 {t:'Isso! Enquanto eles trabalham, vamos juntar 15 de ferro.',entra:()=>foco({x:0,y:40}),v:()=>S.tot.ferro,m:15,ok:()=>S.tot.ferro>=15,mira(){const u=S.u.find(u=>u.st==='idle'&&u.t==='explorador');return passoT>5&&u&&!S.u.some(u=>u.cr==='ferro'&&u.st!=='idle')?miraU(u):null}},
 // batedor
 {id:'capsula',d:()=>[{t:'Está tudo escuro em volta, e a gente não sabe o que tem lá.',img:'n8'},{t:'O batedor serve para isso: ele galopa no cavalinho, enxerga longe e vai abrindo o mapa.',img:'batedor'}]},
 {t:'Toque na Cápsula para ver quem ela pode chamar.',entra(){garante('comida',20);sel=[];foco({x:0,y:20})},mira:()=>({x:0,y:-46,w:1}),ok:()=>sel[0]?.t==='capsula'||cnt('batedor')||S.b[0].q.includes('batedor')},
 {t:'O preço fica embaixo de cada um. Escolha o Batedor!',mira:()=>noDock('[data-t=batedor]')?{el:'#dock [data-t=batedor]'}:{x:0,y:-46,w:1},ok:()=>cnt('batedor')||S.b[0].q.includes('batedor')},
 {t:'Ele está se arrumando. A barrinha mostra quanto falta.',ok:()=>cnt('batedor'),v:()=>S.b[0].qt*10,m:10},
 {t:'Ele chegou! Toque no batedor para escolher.',entra(){sel=[];foco(S.u.find(u=>u.t==='batedor'))},mira:()=>miraU(S.u.find(u=>u.t==='batedor')),ok:()=>sel.some(u=>u.t==='batedor')||S.u.some(u=>u.auto)},
 {t:'Agora toque em Explorar sozinho, e ele passeia sem você mandar.',mira:()=>noDock('[data-a=auto]')?{el:'#dock [data-a=auto]'}:miraU(S.u.find(u=>u.t==='batedor')),ok:()=>S.u.some(u=>u.auto)},
 {d:()=>[{t:'Olha ele indo! Se aparecerem ondas amarelas no escuro, tem um segredo por ali.',img:'batedor'},{t:'Viu como a Lua está cinza? No outro planeta, a gente gastou tudo, e a cor foi embora.',img:'n5'},{t:'As árvores trazem a cor de volta. Vamos plantar o nosso primeiro jardim!',img:'jardim'}]},
 // construir, passo por passo
 {id:'planta',pula:()=>comeca('jardim'),t:'Primeiro, toque num amigo: é ele que vai plantar.',entra(){garante('comida',20);S.tot.comida=Math.max(5,S.tot.comida);sel=[];sheet=0;foco({x:0,y:40})},mira:()=>miraU(queroU()),ok:()=>temTrab()||sheet||place},
 {pula:()=>comeca('jardim')||place||sheet,t:'Com ele escolhido, toque em Construir.',mira:()=>miraObra('jardim'),ok:()=>sheet||place||comeca('jardim')},
 {pula:()=>!sheet,d:()=>[{t:'Aqui ficam todas as construções. Embaixo de cada uma tem o preço e para que ela serve.',img:'martelo'}]},
 {pula:()=>place||comeca('jardim'),get t(){return sheet?'Escolha o Jardim.':'Toque em Construir e escolha o Jardim.'},mira:()=>miraObra('jardim'),ok:()=>place?.t==='jardim'||comeca('jardim')},
 {pula:()=>!place,d:()=>[{t:'O círculo verde mostra que cabe ali. Se ficar vermelho, é só levar para outro lugar.',img:'jardim'}]},
 {get t(){return place?(place.rato?'Leve o mouse até o lugar e clique.':'Arraste, se quiser, e depois toque em Construir aqui.'):'Toque em Construir e escolha o Jardim.'},mira:()=>comeca('jardim')?null:miraObra('jardim'),ok:()=>comeca('jardim')},
 {t:'Ele já está plantando. Espere a cor chegar!',ok:()=>have('jardim'),mira(){const b=S.b.find(b=>b.t==='jardim');return passoT>6&&b&&!S.u.some(u=>u.st==='build')?{x:b.x,y:b.y-10,w:1}:null},v:()=>(S.b.find(b=>b.t==='jardim')?.p||0)*10,m:10},
 {antes(){const b=S.b.find(b=>b.t==='jardim');b&&foco(b)},d:()=>[...conta('jardim'),{t:'Agora, uma casinha. Ela custa 25 de ferro, e do resto você já sabe!',img:'casinha'}]},
 {id:'casinha',get t(){return comeca('casinha')?'Estão construindo a casinha. Já já fica pronta!':S.res.ferro<25?'Junte 25 de ferro para a Casinha.':place?(place.rato?'Leve o mouse até o lugar e clique.':'Escolha o lugar e toque em Construir aqui.'):sheet?'Agora escolha a Casinha.':temTrab()?'Agora toque em Construir.':'Já temos ferro! Escolha quem vai construir.'},v:()=>comeca('casinha')?(S.b.find(b=>b.t==='casinha').p||0)*25:Math.min(25,S.res.ferro),m:25,
  mira:()=>comeca('casinha')?null:S.res.ferro>=25?(place||sheet||temTrab()?miraObra('casinha'):miraU(queroU())):passoT>8?miraColeta('ferro'):null,ok:()=>have('casinha')},
 {antes(){const b=S.b.find(b=>b.t==='casinha');b&&foco(b)},d:()=>[...conta('casinha'),...(S.longa?[]:[{t:'Você já sabe o principal: escolher, coletar, explorar e construir. A nossa casa está pronta!',img:'capsula'}])]},
 // a última lição: calor. Depois dela, a Nina para de ajudar
 {pula:()=>!S.longa,antes:()=>foco({x:0,y:0}),d:()=>[{t:'Falta só uma coisa, e é importante: longe do fogo, a Lua é muito fria!',img:'n6',cara:'ninaT'},{t:'Está vendo a roda de luz no chão? Fora dela e longe dos jardins, os passos ficam bem lentos.',img:'fogueira'},{t:'E quem sente frio quase não trabalha. Por isso, cada lugar novo precisa da sua fogueira!',img:'fogueira'}]},
 {id:'fogueira',pula:()=>!S.longa||have('fogueira'),entra(){garante('ferro',15);garante('comida',10);S.tot.ferro=Math.max(15,S.tot.ferro);sel=[];sheet=0},t:()=>falaObra('fogueira'),mira:()=>place||sheet?miraObra('fogueira'):S.b.some(b=>b.t==='fogueira')?null:miraFaz('fogueira'),ok:()=>have('fogueira')},
 {pula:()=>!S.longa,antes(){const b=S.b.find(b=>b.t==='fogueira');b&&foco(b)},d:()=>[{t:'Acendeu! Quem cansa vem sozinho, se esquenta e depois volta ao trabalho.',img:'fogueira'},{t:'Pronto, você já sabe tudo. Agora a colônia é sua, e eu vou trabalhar com os outros!',img:'explorador'},{t:'Mas o céu é ainda mais frio que a Lua. Sem proteção, qualquer nave congela no caminho!',img:'n6',cara:'ninaT'},{t:'As páginas do Beto ensinam a blindar a nave contra o frio. Ache todas, cumpra os objetivos e tire a gente daqui!',img:'nave3'}],fim:()=>objetivo(1)}
];
const passoI=id=>PASSOS.findIndex(p=>p.id===id);
/* para que serve cada construção: a Nina conta quando a primeira de cada tipo fica pronta */
const SERVE={
 borrifador:['Ele limpa sozinho, e a área colorida cresce aos poucos em volta dele.','Só não pode apanhar de raio! Aí alguém precisa consertar.'],
 pararaio:['Todo raio que cair dentro da roda vem para ele.','E cada raio engolido vira um pouquinho de cristal!'],
 jardim:['O jardim cresceu, e o chão ganhou cor! Perto dele, todo mundo anda mais rápido.','As pedras ao lado também rendem mais. Quanto mais jardins, mais viva a Lua fica!'],
 casinha:['A casinha está pronta! Cada uma abre lugar para mais 5 amigos.',{t:'Este número mostra quantos somos e quantos cabem. Quando encher, faça outra casinha.',luz:'#r_pop'}],
 fogueira:['A fogueira está acesa! Quem cansa vem sozinho, se esquenta e depois volta ao trabalho.','Olha, já tem alguém indo descansar. Ninguém precisa mandar!'],
 plantacao:['A plantação está pronta! Ela dá comida, e cabem dois amigos trabalhando.','A terra cansa com o tempo. Com um jardim por perto, ela dura mais.'],
 mina:['A Base de Mineração está pronta! Aqui nascem os mineradores, que cavam bem mais rápido.','Ela também guarda minério. Perto das pedras, ninguém precisa andar até a Cápsula!'],
 atelie:['O Ateliê está pronto! Toque nele para ver o que dá para costurar.',{t:'As roupas prontas ficam guardadas aqui na base. Depois, escolha um amigo e toque em Vestir.',img:'roupa'}],
 quartel:['O Quartel está pronto! É aqui que os amigos treinam e viram guerreiros.','São três tipos, e cada um luta de um jeito. Misturados, eles ficam bem mais fortes!'],
 torre:['A torre está pronta! Ela atira sozinha em qualquer Borracha que chegar perto.'],
 estufa:['A estufa está pronta! Aqui nascem os fazendeiros, e ela também guarda comida.'],
 enfermaria:['A enfermaria está pronta! Quem se machucou sara perto dela, e aqui nascem as médicas.'],
 oficina:['A oficina está pronta! Aqui nascem os construtores, que levantam tudo mais rápido.'],
 laboratorio:['O laboratório está pronto! Com um cientista aqui dentro, a gente descobre melhorias.'],
 hangar:['O hangar está pronto! Aqui nascem os pilotos de disco voador.']};
function conta(t){(S.exp??={})[t]=1;PR.exp={...PR.exp,[t]:1};guardaPR();return SERVE[t].map(q=>q.t?{img:t,...q}:{t:q,img:t})}
function ficouPronta(o){if((longa()&&!guiando()&&o.t!=='quartel')||!S.cap||!SERVE[o.t]||S.exp?.[o.t]||(S.cap>1&&PR.exp?.[o.t])||(guiando()&&(o.t==='jardim'||o.t==='casinha')))return;S.fila=[...(S.fila||[]).filter(q=>q.t!==o.t),{t:o.t,id:o.id}]}
function explicaObra(){if(!S.fila?.length||dlg||espera>0||guiando()||ondas().length||!$('pop').hidden||hq||S.voo)return;const q=S.fila.shift(),b=by[q.id];if(!b||S.exp?.[q.t])return;if(q.t==='fogueira'){const u=perto(b,S.u,u=>U[u.t].rate?.ferro&&!u.hv&&u.st!=='build');if(u){u.en=22;vaiFogo(u,u.st==='gather'?u.tg:0)}}foco(b);dialogo(conta(q.t))}
// conversa que abre cada fase; a fase 1 é o próprio passeio
const FASES={1:{n:'Primeiros passos'},
 2:{n:'Explorar a Lua',d:()=>[{t:'Tenho uma ótima notícia! O Beto passou por aqui e desenhou como se faz uma nave, em 3 páginas do caderno.',img:'projeto'},{t:'Ele deixa páginas por onde passa. É só achar, e a gente constrói igualzinho!',img:'q3'},{t:'Duas estão soltas nas beiradas da Lua, e o batedor vai achar. No caminho também há baús e mirantes!',img:'bau'}]},
 3:{n:'Enfrentar as Borrachas',antes(){const p=presaJ();if(p){revela(p.x,p.y,170);foco(p)}},depois:()=>foco({x:0,y:0}),d:()=>[{t:'Achei a última página! As Borrachas trancaram a coitada numa jaulinha, com dois seguranças na porta.',img:'jaula'},{t:'O batedor não sabe lutar, e os exploradores também não. Precisamos de guerreiros!',img:'escudeiro'},{t:'Eles treinam no Quartel. Vamos construir um, e eu te ensino o resto passo a passo.',img:'quartel'}]},
 4:{n:'A nave nova',d:()=>[{t:'Conseguimos as 3 páginas do Beto! Está tudo desenhado aqui.',img:'projeto'},{t:'A nave tem três partes: o casco, o motor e as asas. Vamos montar uma de cada vez.',img:'nave3'},{t:'Com ela, a colônia cresce: levamos gente e sementes para outros planetas e trazemos o que falta aqui. A Lua continua sendo a nossa casa.',img:'q2'}]}}; // a última conversa de cada fase lembra o objetivo
const guiando=()=>S.cap===1&&S.guia<PASSOS.length;
// roda algumas vezes por segundo, só com o jogo andando
function guia(dt){if(S.cap!==1||dlg||paused||hq||S.voo)return;if(espera>0){espera-=dt;return} // deixa ler o nome da fase
 if(S.falta){const f=S.falta;S.falta=0;if(longa())return faseNova(f);FASES[f].antes?.();return dialogo(FASES[f].d(),FASES[f].depois)}
 if(guiando()){const p=PASSOS[S.guia];if(p.pula?.())return avanca();if(p.d){p.antes?.();return dialogo(p.d(),()=>{avanca();p.fim?.()})}if(!passoT&&p.entra)p.entra();passoT+=dt;if(p.ok()){sfx('ok');avanca()}return}
 const f=ondas().length?S.fase:missoes()[S.mis]?.[5]||S.fase;if(f>S.fase){S.fase=f;S.falta=f;faixa(f);return}aulas(dt)}
function avanca(){S.guia++;passoT=0;mk2='';dk='';if(S.guia>=PASSOS.length){S.guia=99;$('hud').dataset.g=9}}
// o que já foi apresentado aparece na tela; o resto espera a vez
const nivelG=()=>!guiando()?9:S.guia<passoI('capsula')?1:S.guia<passoI('planta')?2:3;
function dialogo(T,fim,i=0){const q=T[i];dlg={T,fim,i,em:performance.now()};paused=true;const gr=/^[qn]\d/.test(q.img||''),pic=q.img==='projeto'?projeto(S.pg):q.img?`<img src="${IM[q.img]}" alt="">`:'';
 $('dlg').innerHTML=`<div class="fala" data-g="vai">${pic?`<div class="mostra paper${gr?' gr':''}">${pic}</div>`:''}<img class="busto" src="${IM[q.cara||'nina']}" alt=""><div class="bal paper" role="status"><b>${tx(q.nome||'Nina')}</b><p>${tx(q.t)}</p><i></i></div></div>${guiando()?`<button class="pula3" data-g="pula">${tx('Já sei jogar')}</button>`:''}`;$('dlg').hidden=false;const L=q.luz&&dom(q.luz)?.getBoundingClientRect();if(L?.width){const d=document.createElement('div');d.className='luzinha';d.style.cssText=`left:${L.left-9}px;top:${L.top-9}px;width:${L.width+18}px;height:${L.height+18}px`;$('dlg').append(d)}sfx('tap');tocaFala(q)}
// um toque em qualquer lugar segue a conversa
// a gravação toca com chiado e a voz do Beto
const tocaFala=q=>{if(/^Gravação/.test(q?.nome||'')){sopra(3.2,.045,2400,1700,'bandpass',0,2);vozinha('beto',tx(q.t),.25)}};
function segueDlg(){if(!dlg||performance.now()-dlg.em<250)return;if(dlg.i<dlg.T.length-1)return dialogo(dlg.T,dlg.fim,dlg.i+1);const f=dlg.fim;fechaDlg();f&&f()}
$('dlg').addEventListener('click',e=>{if(!dlg)return;wake();if(e.target.closest('[data-g=pula]')){S.guia=99;S.semMao=1;$('hud').dataset.g=9;return fechaDlg()}segueDlg()});
function fechaDlg(){dlg=null;$('dlg').hidden=true;$('dlg').innerHTML='';paused=!$('pop').hidden;mk2=''}
// faixa grande com o nome da fase
function faixa(n){espera=2.6;$('toasts').innerHTML='';document.querySelectorAll('.faixa').forEach(e=>e.remove());const d=document.createElement('div');d.className='faixa';d.innerHTML=`<small>${tx('Fase {0}',n)}</small>${tx(FASES[n].n)}`;$('hud').append(d);setTimeout(()=>d.remove(),3400)}
// mãozinha: acompanha o alvo a cada quadro
const topoDock=()=>$('dock').getBoundingClientRect().top-22||H-150; // o painel de baixo muda de altura
function mostraMao(now){const m=$('mao');if(place?.rato){m.hidden=true;return}const mis=!guiando(),p=on&&!glb&&!paused&&!hq&&!(espera>0)&&!S.voo&&S.cap===1&&(!mis||((!S.semMao||liQ())&&passoT>(S.gp||ondas().length?1:3.5)))&&passoVale(),a0=p&&p.mira&&p.mira();let a=a0;
 if(p&&mis&&place&&a?.el!=='#okb')a={el:'#dock [data-a=cancel]'}; // ficou um desenho aberto que não é o da vez
 if(a&&a.w&&mis&&!P.size){const x=(a.x-cam.x)*cam.z+W/2,y=(a.y-cam.y)*cam.z+H/2;if(x<24||x>W-24||y<150||y>topoDock()||[[0,0],[20,0],[-20,0],[0,20],[0,-20]].some(([i,j])=>document.elementFromPoint(x+i,y+j)!==cv))a={el:'#mis'}} // longe: o cartão da Nina leva até lá
 if(!a||a.el&&!dom(a.el)){m.hidden=true;return}
 let x,y,r=30;if(a.laco){const q=now/420,z=cam.z;x=(a.x-cam.x)*z+W/2+Math.cos(q)*a.laco*z;y=(a.y-cam.y)*z+H/2+Math.sin(q)*a.laco*z;r=0}else if(a.arrasta){x=W/2+Math.sin(now/650)*70;y=H*.52;r=0}else if(a.el){const e=dom(a.el);let b=e.getBoundingClientRect();if(b.right>W-4||b.left<4){e.scrollIntoView({inline:'center',block:'nearest'});b=e.getBoundingClientRect()}x=b.left+b.width/2;y=b.top+b.height*.55;r=0}
 else{x=(a.x-cam.x)*cam.z+W/2;y=(a.y-cam.y)*cam.z+H/2;const fora=x<30||x>W-30||y<150||y>topoDock();if(fora&&!P.size&&!alvoCam)foco({x:a.x,y:a.y+20})}
 m.hidden=false;const s=calm?0:Math.sin(now/190)*5;const vira=y>H-105;m.style.transform=`translate(${x-10}px,${y+(vira?-4:a.el?4:6)+s}px)`+(vira?' scaleY(-1)':'');m.firstElementChild.style.display=r?'':'none'}
const arteMao=p=>{p.shape([[-4,0],[0,-6],[5,-1],[9,20],[14,16],[20,19],[25,18],[31,22],[37,22],[42,30],[42,44],[36,55],[17,56],[4,42],[-6,33],[-3,27],[4,29]],'#ffe3c4',2.8);p.line([[14,18],[16,30]],INK,1.8);p.line([[25,20],[26,31]],INK,1.8);p.line([[36,24],[36,32]],INK,1.8);p.shape(p.poly([12,56],[40,54],[42,64],[12,66]),'#e4452c',2.4)};
// rachadura e curativo da cápsula
const fenda=p=>{p.line([[-6,-74],[2,-64],[-5,-56],[5,-46],[-1,-38]],INK,2.4);for(const s of[-.5,.5]){p.c.save();p.c.translate(17,-30);p.c.rotate(s);p.shape(p.rect(-13,-4,26,8),'#ffd9b0',1.8);p.c.restore()}};
// o Beto: aventureiro de chapéu, bigode, lenço e mochila cheia de páginas
function artePara(p){p.shape(p.rect(-20,-26,13,20),'#d98a3c',2.4);p.shape(p.rect(-20,-32,13,7),'#fffaf0',2);p.line(L(-17,-28,-10,-28),'#7cc4f0',1.4);p.line(L(-4,-8,-5,1),INK,3);p.line(L(4,-8,5,1),INK,3);p.shape(p.poly([-7,-22],[7,-22],[9,-6],[-9,-6]),'#2f9e8f',2.4);p.line(L(-6,-17,-12,-10),INK,2.6);p.line(L(6,-17,15,-22),INK,2.6);p.shape(p.poly([12,-34],[25,-33],[24,-18],[12,-19]),'#fffaf0',2);p.line(L(15,-29,22,-28),'#7cc4f0',1.5);p.line(L(15,-25,21,-24),'#7cc4f0',1.5);
 p.shape(p.oval(0,-34,14,13),'#a9dcf5',2.4);p.dot(-5,-35,2.1);p.dot(5,-35,2.1);p.dot(-10,-30,2.2,'#ff9fa8');p.dot(10,-30,2.2,'#ff9fa8');p.shape([[0,-30],[-5,-31],[-10,-27],[-5,-26],[0,-28],[5,-26],[10,-27],[5,-31]],'#8a5230',1.6);p.shape([[-9,-24],[0,-20],[9,-24],[7,-18],[0,-16],[-7,-18]],'#e4452c',1.8);
 p.shape([[-12,-43],[-10,-56],[0,-54],[10,-56],[12,-43]],'#a86a3c',2.4);p.line(L(-11,-45,11,-45),'#ffd23c',3.4);p.line([[-23,-40],[-12,-43],[0,-44],[12,-43],[23,-40]],INK,6);p.line([[-22,-40],[-12,-43],[0,-44],[12,-43],[22,-40]],'#a86a3c',3)}
function artesGuia(){
 IM.mao=spr(64,70,14,8,1,arteMao).f[0].toDataURL();$('mao').lastElementChild.src=IM.mao;
 // rostinho triste, para as notícias ruins: sobrancelha caída, boca para baixo e uma lágrima
 SP.ro_exploradortriste=spr(36,32,18,16,1,p=>{p.c.fillStyle=mix(U.explorador.cor,.22);p.path(p.oval(0,1.5,10.4,8));p.c.fill();p.line([[-8,-2.4],[-5,-4.6],[-2.6,-5.4]],INK,1.5);p.line([[8,-2.4],[5,-4.6],[2.6,-5.4]],INK,1.5);for(const x of[-4.6,4.6]){p.dot(x,0,1.9);p.dot(x-.6,-.7,.6,'#fff')}p.line([[-3.6,7.2],[-1.8,5.2],[0,4.6],[1.8,5.2],[3.6,7.2]],INK,1.7);p.shape([[6.4,2.2],[4.9,5],[6.4,6.6],[7.9,5]],'#8fd3f5',.9,'#3b8fd9')});
 const busto=h=>recorte((()=>{const a=SP.explorador,c=mk(a.f[0].width,a.f[0].height),q=c.getContext('2d');q.drawImage(a.f[0],0,0);q.drawImage(SP['ro_explorador'+h].f[0],(39-18)*Q,(72-33.5-16)*Q);return c})());IM.nina=busto('feliz');IM.ninaT=busto('triste');
 const plan=(p,x,y,r,c,f)=>{p.shape(p.oval(x,y,r),c,2.6);f&&f()};
 // por que a nave: cápsula vazia, colônia em vários planetas, nave que vai e volta
 SP.fenda=spr(80,90,40,84,1,p=>fenda(p));
 // cápsula quebrada, o Beto diante dos riscos de giz e a Lua sem cor
 IM.q1=spr(240,118,0,0,1,p=>{ceu(p);p.fill([[-10,92],[80,82],[160,90],[250,80],[250,130],[-10,130]],'#c4c7d1');p.line([[-6,92],[80,83],[160,90],[246,81]],'#f1f2f6',3);for(const[x,y,r]of[[128,58,8],[142,42,11],[160,24,14]])p.shape(p.oval(x,y,r),'#8d93a8',2);p.c.save();p.c.translate(92,100);p.c.rotate(.16);p.c.scale(.78,.78);predio.capsula(p,0);fenda(p);p.c.restore();p.line([[58,98],[50,92]],'#fff',2.4);p.line([[136,100],[144,95]],'#fff',2.4);dentro(p,196,106,.72,()=>boneco('explorador',p,0));p.line(L(212,40,212,54),'#ffe45c',4);p.dot(212,62,2.6,'#ffe45c')}).f[0].toDataURL();
 IM.n4=spr(240,118,0,0,1,p=>{ceu(p);for(const[P,k]of[[[[14,34],[60,18],[104,26],[150,12]],'#ffd23c'],[[[18,46],[66,30],[108,38],[156,24]],'#ff9fcb'],[[[26,58],[70,43],[112,50],[160,37]],'#7cc4f0']])p.line(P,k,6);p.shape(p.oval(120,152,128,66),'#c4c7d1',2.8);p.line(p.oval(44,104,15,5),'#8b90a3',2,1);p.line(p.oval(206,106,13,4),'#8b90a3',2,1);dentro(p,176,100,1,()=>artePara(p));dentro(p,82,104,.46,()=>{p.line(L(-16,-8,-26,6),INK,5);p.line(L(16,-8,26,6),INK,5);p.shape([[-20,-6],[-26,-40],[-14,-78],[0,-96],[14,-78],[26,-40],[20,-6]],'#ffd23c',4);p.shape([[-15,-76],[0,-96],[15,-76]],'#e4452c',4);p.shape(p.oval(0,-52,10),'#a9dcf5',4);p.line(L(-23,-22,23,-22),'#2f9e8f',7)});for(const[x,y]of[[118,100],[132,103],[146,100]])p.dot(x,y,2,'#8b90a3')}).f[0].toDataURL();
 IM.n5=spr(240,118,0,0,1,p=>{ceu(p);p.c.save();p.path(p.rect(0,0,117,118));p.c.clip();p.shape(p.oval(120,158,150,84),'#b9bcc8',2.8);for(const[x,y,r]of[[40,98,10],[84,88,7],[92,106,8]])p.shape(p.oval(x,y,r,r*.5),'#a3a7b6',2);p.c.restore();p.c.save();p.path(p.rect(123,0,117,118));p.c.clip();p.shape(p.oval(120,158,150,84),'#a9dfa8',2.8);dentro(p,160,92,.42,()=>arteJardim(p,0,3,0));dentro(p,206,102,.42,()=>arteJardim(p,0,3,1));p.c.restore();p.line(L(98,40,140,40),'#ffe45c',4);p.line([[131,32],[141,40],[131,48]],'#ffe45c',4)}).f[0].toDataURL();
 // quem cansa: soninho, passo lento e uma fogueira esperando
 IM.n6=spr(240,118,0,0,1,p=>{p.fill(p.rect(-4,-4,250,126),'#2b3a78');p.fill([[-10,88],[120,80],[250,90],[250,130],[-10,130]],'#c4c7d1');dentro(p,62,104,1.05,()=>{boneco('explorador',p,0);const f=SP.ro_exploradorsono.f[0];p.c.drawImage(f,-18,-33.5-16,36,32)});for(const[x,y,r]of[[92,52,5],[104,40,7],[120,25,9]])p.line([[x-r,y-r],[x+r,y-r],[x-r,y+r],[x+r,y+r]],'#fff',2.6);dentro(p,182,102,.95,()=>predio.fogueira(p,0));const c=SP.fogo.f[0];p.c.drawImage(c,182-30,102-62,60,68)}).f[0].toDataURL();
 // o escuro em volta da colônia
 IM.n8=spr(240,118,0,0,1,p=>{p.fill(p.rect(-4,-4,250,126),'#182258');p.fill(p.oval(120,84,74,44),'#8a90ad');p.fill(p.oval(120,86,58,34),'#c4c7d1');dentro(p,108,100,.5,()=>predio.capsula(p,0));dentro(p,146,102,.5,()=>boneco('explorador',p,0));for(const[x,y]of[[26,40],[212,34],[34,92],[214,86]]){p.line([[x-7,y-10],[x-2,y-17],[x+6,y-14],[x+6,y-6],[x,y-1],[x,y+4]],'#ffe45c',3.4);p.dot(x,y+12,2.4,'#ffe45c')}}).f[0].toDataURL();
 // o gesto do laço: dedo no celular, botão direito no PC
 IM.n7=spr(240,118,0,0,1,p=>{p.fill(p.rect(-4,-4,250,126),'#c4c7d1');for(const[t,x,y]of[['escudeiro',58,84],['guarda',96,74],['lancador',100,104]])dentro(p,x,y,.62,()=>boneco(t,p,0));p.line(p.oval(84,70,60,44),'#fff',7,1);p.line(p.oval(84,70,60,44),'#e4452c',4,1);if(PC){p.shape([[176,40],[190,28],[210,28],[224,40],[226,78],[214,98],[186,98],[174,78]],'#fffaf0',3);p.shape([[201,29],[212,29],[224,41],[225,58],[201,58]],'#e4452c',2.6);p.line(L(200,28,200,58),INK,2.6);p.line(L(175,58,225,58),INK,2.6);p.line([[200,28],[198,16],[206,8]],INK,2.8)}else{p.line(p.oval(152,66,13,13),'#ffe45c',4,1)}}).f[0];if(!PC){const c=mk(IM.n7.width,IM.n7.height),q=c.getContext('2d');q.drawImage(IM.n7,0,0);const m=spr(64,70,14,8,1,arteMao).f[0];q.drawImage(m,(150-14)*Q,(64-8)*Q);IM.n7=c}IM.n7=IM.n7.toDataURL();
 IM.q2=spr(240,118,0,0,1,p=>{ceu(p);const arco=(a,b,c,d)=>{for(let k=1;k<7;k++){const t=k/7;p.dot(a+(c-a)*t,b+(d-b)*t-Math.sin(t*Math.PI)*16,1.8,'#fff')}};arco(62,76,118,42);arco(130,42,192,76);luaPeq(p,46,84,27);dentro(p,46,64,.26,()=>predio.casinha(p,0));dentro(p,62,70,.24,()=>arteJardim(p,0,3,0));plan(p,124,34,21,'#5cc3f0',()=>{p.shape([[106,26],[118,18],[134,20],[142,30],[126,30]],'#fff',1.6);dentro(p,124,17,.22,()=>predio.casinha(p,0))});plan(p,204,84,25,'#ff8fcb',()=>{dentro(p,196,64,.24,()=>predio.casinha(p,0));dentro(p,212,66,.22,()=>arteJardim(p,0,3,1))});p.c.save();p.c.translate(92,34);p.c.rotate(.9);p.c.scale(.3,.3);arteNave(p,0,3);p.c.restore()}).f[0].toDataURL();
 IM.q3=spr(240,118,0,0,1,p=>{ceu(p);p.fill([[-10,96],[80,86],[160,94],[250,84],[250,130],[-10,130]],'#c4c7d1');p.line([[-6,96],[80,87],[160,94],[246,85]],'#f1f2f6',3);dentro(p,62,102,.5,()=>predio.capsula(p,0));p.line(L(98,70,124,70),'#ffe45c',4);p.line([[116,62],[126,70],[116,78]],'#ffe45c',4);dentro(p,170,106,.86,()=>arteNave(p,0,3));p.star(216,28,8,'#ffd23c');p.heart(26,34,7,'#ff9fcb')}).f[0].toDataURL()}
