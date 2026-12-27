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
const PASSOS=[
 {fim:()=>bandeira(),d:()=>[
   {t:'Chegamos! Eu sou a Nina, e a nossa cápsula gastou todo o combustível na viagem.',img:'q1'},
   {t:'Para a colônia crescer em outros planetas, precisamos de uma nave nova. Vem, vamos começar!',img:'q2'}]},
 {t:'Toque em mim!',mira:()=>miraU(nina()),ok:()=>sel.some(u=>u.t==='explorador')||S.u.some(u=>u.cr==='ferro')},
 {t:'Agora toque na pedra de ferro, e eu vou buscar.',mira(){if(!sel.some(u=>u.t==='explorador'))return miraU(nina());const n=perto({x:0,y:0},S.n,n=>n.t==='ferro');return n&&{x:n.x,y:n.y-12,w:1}},ok:()=>S.u.some(u=>u.cr==='ferro'&&(u.st==='gather'||u.st==='ret'))},
 {get t(){return PC?'Isso! Enquanto eu cavo, passeie pela Lua com as teclas WASD ou segurando o botão direito.':'Isso! Enquanto eu cavo, arraste a tela para passear pela Lua.'},entra(){S.gx=[cam.x,cam.y]},mira:()=>PC?null:{arrasta:1},ok:()=>S.gx&&Math.hypot(cam.x-S.gx[0],cam.y-S.gx[1])>90},
 {t:'O ferro serve para construir. Vamos juntar 15!',v:()=>S.tot.ferro,m:15,ok:()=>S.tot.ferro>=15,mira(){const u=S.u.find(u=>u.st==='idle'&&u.t==='explorador');return passoT>5&&u&&!S.u.some(u=>u.cr==='ferro'&&u.st!=='idle')?miraU(u):null}},
 {t:'Está tudo escuro em volta. Toque na Cápsula para chamar um batedor.',entra:()=>garante('comida',20),mira:()=>({x:0,y:-46,w:1}),ok:()=>sel[0]?.t==='capsula'||cnt('batedor')||S.b[0].q.includes('batedor')},
 {t:'Crie um Batedor. Ele galopa no cavalinho e enxerga longe!',mira:()=>noDock('[data-t=batedor]')?{el:'#dock [data-t=batedor]'}:{x:0,y:-46,w:1},ok:()=>cnt('batedor')||S.b[0].q.includes('batedor')},
 {t:'Ele já vem...',ok:()=>cnt('batedor'),v:()=>S.b[0].qt*10,m:10},
 {t:'Toque no batedor e depois em Explorar sozinho.',entra(){sel=[];foco(S.u.find(u=>u.t==='batedor'))},mira:()=>noDock('[data-a=auto]')?{el:'#dock [data-a=auto]'}:miraU(S.u.find(u=>u.t==='batedor')),ok:()=>S.u.some(u=>u.auto)},
 {d:()=>[{t:'Olha ele indo! Se aparecerem ondas amarelas no escuro, tem um segredo por ali.',img:'batedor'},{t:'Agora a nossa promessa: desta vez, vamos cuidar. Que tal plantar um jardim?',img:'jardim'}]},
 {t:'Toque em Construir, escolha o Jardim e confirme.',entra(){garante('comida',20);S.tot.comida=Math.max(5,S.tot.comida);sel=[];foco({x:0,y:40})},mira:()=>miraObra('jardim'),ok:()=>comeca('jardim')},
 {t:'Um amigo está plantando. Espere a cor chegar!',ok:()=>have('jardim'),mira(){const b=S.b.find(b=>b.t==='jardim');return passoT>6&&b&&!S.u.some(u=>u.st==='build')?{x:b.x,y:b.y-10,w:1}:null},v:()=>(S.b.find(b=>b.t==='jardim')?.p||0)*10,m:10},
 {t:'Agora é com você: junte 25 de ferro e faça uma Casinha. Assim cabe mais gente!',v:()=>Math.min(25,S.res.ferro),m:25,mira:()=>comeca('casinha')?null:S.res.ferro>=25&&passoT>4?miraObra('casinha'):null,ok:()=>have('casinha')},
 {d:()=>[{t:'Você já sabe o principal: coletar, explorar, cuidar e construir. A casa está pronta!',img:'casinha'}]}
];
// conversa que abre cada fase; a fase 1 é o próprio passeio
const FASES={1:{n:'Primeiros passos'},
 2:{n:'Explorar a Lua',d:()=>[{t:'Alguém que viveu aqui antes já sabia construir uma nave. Os desenhos estão em 3 páginas de um caderno, perdidas pela Lua.',img:'projeto'},{t:'Duas estão soltas por aí, bem longe, e o batedor vai achar. No caminho também há baús, mirantes e até amigos perdidos!',img:'bau'}]},
 3:{n:'Enfrentar as Borrachas',antes(){const p=presaJ();if(p){revela(p.x,p.y,170);foco(p)}},depois:()=>foco({x:0,y:0}),d:()=>[{t:'Achei a última página! As Borrachas trancaram a coitada numa jaulinha, com dois seguranças na porta.',img:'jaula'},{t:'O batedor não luta, então precisamos de soldados. Vamos voltar para casa e fazer um Quartel!',img:'quartel'}]},
 4:{n:'A nave nova',d:()=>[{t:'Conseguimos as 3 páginas! Agora dá para montar a nave: o casco, o motor e as asas.',img:'nave3'},{t:'Com ela, a colônia cresce: levamos gente e sementes para outros planetas e trazemos o que falta aqui. A Lua continua sendo a nossa casa.',img:'q2'}]}}; // a última conversa de cada fase lembra o objetivo
const guiando=()=>S.cap===1&&S.guia<PASSOS.length;
// roda algumas vezes por segundo, só com o jogo andando
function guia(dt){if(S.cap!==1||dlg||paused||hq||S.voo)return;if(espera>0){espera-=dt;return} // deixa ler o nome da fase
 if(S.falta){const f=S.falta;S.falta=0;FASES[f].antes?.();return dialogo(FASES[f].d(),FASES[f].depois)}
 if(guiando()){const p=PASSOS[S.guia];if(p.d)return dialogo(p.d(),()=>{avanca();p.fim?.()});if(!passoT&&p.entra)p.entra();passoT+=dt;if(p.ok()){sfx('ok');avanca()}return}
 const f=ondas().length?S.fase:missoes()[S.mis]?.[5]||S.fase;if(f>S.fase){S.fase=f;S.falta=f;faixa(f);return}aulas(dt)}
function avanca(){S.guia++;passoT=0;mk2='';dk='';if(S.guia>=PASSOS.length)$('hud').dataset.g=9}
// o que já foi apresentado aparece na tela; o resto espera a vez
const nivelG=()=>!guiando()?9:S.guia<6?1:S.guia<10?2:3;
function dialogo(T,fim,i=0){const q=T[i];dlg={T,fim,i,em:performance.now()};paused=true;const gr=/^q\d/.test(q.img||''),pic=q.img==='projeto'?projeto(S.pg):q.img?`<img src="${IM[q.img]}" alt="">`:'';
 $('dlg').innerHTML=`<div class="fala" data-g="vai">${pic?`<div class="mostra paper${gr?' gr':''}">${pic}</div>`:''}<img class="busto" src="${IM[q.cara||'nina']}" alt=""><div class="bal paper" role="status"><b>Nina</b><p>${tx(q.t)}</p><i></i></div></div>${S.guia===0?`<button class="pula3" data-g="pula">${tx('Já sei jogar')}</button>`:''}`;$('dlg').hidden=false;sfx('tap')}
// um toque em qualquer lugar segue a conversa
function segueDlg(){if(!dlg||performance.now()-dlg.em<250)return;if(dlg.i<dlg.T.length-1)return dialogo(dlg.T,dlg.fim,dlg.i+1);const f=dlg.fim;fechaDlg();f&&f()}
$('dlg').addEventListener('click',e=>{if(!dlg)return;wake();if(e.target.closest('[data-g=pula]')){S.guia=99;S.semMao=1;$('hud').dataset.g=9;return fechaDlg()}segueDlg()});
function fechaDlg(){dlg=null;$('dlg').hidden=true;$('dlg').innerHTML='';paused=!$('pop').hidden;mk2=''}
// faixa grande com o nome da fase
function faixa(n){espera=2.6;$('toasts').innerHTML='';document.querySelectorAll('.faixa').forEach(e=>e.remove());const d=document.createElement('div');d.className='faixa';d.innerHTML=`<small>${tx('Fase {0}',n)}</small>${tx(FASES[n].n)}`;$('hud').append(d);setTimeout(()=>d.remove(),3400)}
// mãozinha: acompanha o alvo a cada quadro
const topoDock=()=>$('dock').getBoundingClientRect().top-22||H-150; // o painel de baixo muda de altura
function mostraMao(now){const m=$('mao');const mis=!guiando(),p=on&&!paused&&!hq&&!(espera>0)&&!S.voo&&S.cap===1&&(!mis||(!S.semMao&&passoT>(S.gp||ondas().length?1:3.5)))&&passoVale(),a0=p&&p.mira&&p.mira();let a=a0;
 if(p&&mis&&place&&a?.el!=='#okb')a={el:'#dock [data-a=cancel]'}; // ficou um desenho aberto que não é o da vez
 if(a&&a.w&&mis&&!P.size){const x=(a.x-cam.x)*cam.z+W/2,y=(a.y-cam.y)*cam.z+H/2;if(x<24||x>W-24||y<150||y>topoDock()||[[0,0],[20,0],[-20,0],[0,20],[0,-20]].some(([i,j])=>document.elementFromPoint(x+i,y+j)!==cv))a={el:'#mis'}} // longe: o cartão da Nina leva até lá
 if(!a||a.el&&!dom(a.el)){m.hidden=true;return}
 let x,y,r=30;if(a.arrasta){x=W/2+Math.sin(now/650)*70;y=H*.52;r=0}else if(a.el){const e=dom(a.el);let b=e.getBoundingClientRect();if(b.right>W-4||b.left<4){e.scrollIntoView({inline:'center',block:'nearest'});b=e.getBoundingClientRect()}x=b.left+b.width/2;y=b.top+b.height*.55;r=0}
 else{x=(a.x-cam.x)*cam.z+W/2;y=(a.y-cam.y)*cam.z+H/2;const fora=x<30||x>W-30||y<150||y>topoDock();if(fora&&!P.size&&!alvoCam)foco({x:a.x,y:a.y+20})}
 m.hidden=false;const s=calm?0:Math.sin(now/190)*5;const vira=y>H-105;m.style.transform=`translate(${x-10}px,${y+(vira?-4:a.el?4:6)+s}px)`+(vira?' scaleY(-1)':'');m.firstElementChild.style.display=r?'':'none'}
function artesGuia(){
 IM.mao=spr(64,70,14,8,1,p=>{p.shape([[-4,0],[0,-6],[5,-1],[9,20],[14,16],[20,19],[25,18],[31,22],[37,22],[42,30],[42,44],[36,55],[17,56],[4,42],[-6,33],[-3,27],[4,29]],'#ffe3c4',2.8);p.line([[14,18],[16,30]],INK,1.8);p.line([[25,20],[26,31]],INK,1.8);p.line([[36,24],[36,32]],INK,1.8);p.shape(p.poly([12,56],[40,54],[42,64],[12,66]),'#e4452c',2.4)}).f[0].toDataURL();$('mao').lastElementChild.src=IM.mao;
 // rostinho triste, para as notícias ruins: sobrancelha caída, boca para baixo e uma lágrima
 SP.ro_exploradortriste=spr(36,32,18,16,1,p=>{p.c.fillStyle=mix(U.explorador.cor,.22);p.path(p.oval(0,1.5,10.4,8));p.c.fill();p.line([[-8,-2.4],[-5,-4.6],[-2.6,-5.4]],INK,1.5);p.line([[8,-2.4],[5,-4.6],[2.6,-5.4]],INK,1.5);for(const x of[-4.6,4.6]){p.dot(x,0,1.9);p.dot(x-.6,-.7,.6,'#fff')}p.line([[-3.6,7.2],[-1.8,5.2],[0,4.6],[1.8,5.2],[3.6,7.2]],INK,1.7);p.shape([[6.4,2.2],[4.9,5],[6.4,6.6],[7.9,5]],'#8fd3f5',.9,'#3b8fd9')});
 const busto=h=>recorte((()=>{const a=SP.explorador,c=mk(a.f[0].width,a.f[0].height),q=c.getContext('2d');q.drawImage(a.f[0],0,0);q.drawImage(SP['ro_explorador'+h].f[0],(39-18)*Q,(72-33.5-16)*Q);return c})());IM.nina=busto('feliz');IM.ninaT=busto('triste');
 const plan=(p,x,y,r,c,f)=>{p.shape(p.oval(x,y,r),c,2.6);f&&f()};
 // por que a nave: cápsula vazia, colônia em vários planetas, nave que vai e volta
 IM.q1=spr(240,118,0,0,1,p=>{ceu(p);p.fill([[-10,92],[80,82],[160,90],[250,80],[250,130],[-10,130]],'#c4c7d1');p.line([[-6,92],[80,83],[160,90],[246,81]],'#f1f2f6',3);dentro(p,84,98,.78,()=>predio.capsula(p,0));p.shape(p.rect(146,30,26,54),'#fffaf0',2.6);p.fill(p.rect(150,74,18,7),'#e4452c');for(let i=0;i<4;i++)p.line(L(162,38+i*10,170,38+i*10),INK,1.8);p.shape([[190,40],[183,54],[190,62],[197,54]],'#ff8a24',2.2);p.line(L(178,36,204,66),'#e4452c',4);dentro(p,212,104,.62,()=>boneco('explorador',p,0))}).f[0].toDataURL();
 IM.q2=spr(240,118,0,0,1,p=>{ceu(p);const arco=(a,b,c,d)=>{for(let k=1;k<7;k++){const t=k/7;p.dot(a+(c-a)*t,b+(d-b)*t-Math.sin(t*Math.PI)*16,1.8,'#fff')}};arco(62,76,118,42);arco(130,42,192,76);luaPeq(p,46,84,27);dentro(p,46,64,.26,()=>predio.casinha(p,0));dentro(p,62,70,.24,()=>arteJardim(p,0,3,0));plan(p,124,34,21,'#5cc3f0',()=>{p.shape([[106,26],[118,18],[134,20],[142,30],[126,30]],'#fff',1.6);dentro(p,124,17,.22,()=>predio.casinha(p,0))});plan(p,204,84,25,'#ff8fcb',()=>{dentro(p,196,64,.24,()=>predio.casinha(p,0));dentro(p,212,66,.22,()=>arteJardim(p,0,3,1))});p.c.save();p.c.translate(92,34);p.c.rotate(.9);p.c.scale(.3,.3);arteNave(p,0,3);p.c.restore()}).f[0].toDataURL();
 IM.q3=spr(240,118,0,0,1,p=>{ceu(p);p.fill([[-10,96],[80,86],[160,94],[250,84],[250,130],[-10,130]],'#c4c7d1');p.line([[-6,96],[80,87],[160,94],[246,85]],'#f1f2f6',3);dentro(p,62,102,.5,()=>predio.capsula(p,0));p.line(L(98,70,124,70),'#ffe45c',4);p.line([[116,62],[126,70],[116,78]],'#ffe45c',4);dentro(p,170,106,.86,()=>arteNave(p,0,3));p.star(216,28,8,'#ffd23c');p.heart(26,34,7,'#ff9fcb')}).f[0].toDataURL()}
