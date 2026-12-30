/* ---------- estado ---------- */
let S,by={},ex,cam={x:0,y:-10,z:.95},sel=[],place=null,sheet=0,lasso=null,fx=[],on=false,paused=false,fogDirty=1,shake=0,tick=0,som=true;
const fogC=mk(N,N),fogG=fogC.getContext('2d');
const add=(arr,o)=>{o.id=S.id++;S[arr].push(o);by[o.id]=o;return o};
const maxhp=u=>Math.round(U[u.t].hp*(u.vet?1.35:1)*(S.tech.capacete?1.35:1));
const newU=(t,x,y)=>{const u=add('u',{k:'u',t,x,y,st:'idle',hp:1,carry:0,cr:'',cd:0,w:0,face:1,hold:0,an:Math.random()*9,nome:nomeLivre(),en:rnd(75,100)});u.hp=maxhp(u);return u};
const newB=(t,x,y,done=1)=>add('b',{k:'b',t,x,y,done,p:done?1:0,et:1,hp:done?B[t].hp:20,q:[],qt:0,cd:0,hit:0});
const newN=(t,x,y,a)=>add('n',{k:'n',t,x,y,a,m:a});
// jazidas: riqueza grande, no caminho entre as duas bases
const jazidas=(ang,r0,r1,tipos)=>tipos.forEach((t,i)=>{for(let k=0;k<80;k++){const a=ang+(i-(tipos.length-1)/2)*.55+rnd(-.15,.15),r=rnd(r0,r1),x=Math.cos(a)*r,y=Math.sin(a)*r;if(livre(x,y,44,36)){newN(t,x,y,Math.round(rnd(560,700))).rico=1;break}}});
function novo(dif,cap=0){
 S={v:1,id:1,t:0,dif,res:{comida:40,ferro:0,gelo:0,cristal:0,helio:0,lenha:0},tot:{comida:0,ferro:0,gelo:0,cristal:0,helio:0,lenha:0},u:[],b:[],n:[],e:[],tech:{},mis:0,made:0,wave:0,next:[420,300,230][dif],seen:{},sp:1,meteor:75,won:0,over:0,kills:0,cap,p:[],pg:0,desc:0,emb:[],voo:null,voou:0,f:[],marco:0,cor:0,mv:6,guia:0,fase:1,longa:cap===1?1:0,grande:cap===2?1:0,neve:cap===2?2:0};S.res.la=S.tot.la=S.res.pele=S.tot.pele=0;S.via=PR.via?.[cap]||0;tamanho(raioP());precos();
 by={};ex=new Uint8Array(N*N);sel=[];place=null;sheet=0;agenda=[];aplica(cap);if(cap===2)return mundoGelo();if(cap===3)return mundoVale();if(cap===4)return mundoEscuro();
 newB('capsula',0,0);const f=newB('plantacao',-108,62);
 const a=newU('explorador',-70,40),ni=newU('explorador',46,58);newU('explorador',4,72);if(cap){ni.nome='Nina';S.nina=ni.id;ni.hold=1e9;a.nome='Otto'}colher(a,f);
 const spot=(t,r0,r1,n,amt,a0)=>{for(let i=0;i<n;i++)for(let k=0;k<60;k++){const an=a0!==undefined&&i===0?a0:rnd(0,TAU),r=rnd(r0,r1),x=Math.cos(an)*r,y=Math.sin(an)*r;if(livre(x,y,26,30)){newN(t,x,y,Math.round(amt*rnd(.8,1.2)));break}}};
 spot('ferro',150,175,1,150,-.5);spot('ferro',190,240,2,150,2.6);spot('fruta',230,290,1,110);if(!cap){spot('gelo',215,250,2,120,.75);spot('cristal',300,350,2,120,-2.1)}
 if(cap)return mundoCap(spot);
 const fa=rnd(0,TAU);iaNova(newB('fabrica',Math.cos(fa)*1000,Math.sin(fa)*1000));jazidas(fa,470,600,['cristal','ferro','helio']);spot('fruta',380,1100,8,190);
 spot('ferro',400,1150,11,320);spot('gelo',380,1150,9,280);spot('cristal',480,1150,9,260);spot('helio',560,1150,8,240);spot('helio',520,600,1,220);
 for(let i=0;i<9;i++)poi('bau',380,1130,i>3?1:0);for(let i=0;i<3;i++)poi('mirante',450,1000);for(let i=0;i<2;i++)poi('bau',550,1000);
 cam={x:0,y:-10,z:zIni()};ver();zeraCor()}
const carregar=o=>{S=o.S;tamanho(raioP());precos();const era=S.mv===3,antiga=S.mv<6;aplica(S.cap||0);retoma();S.p??=[];S.cap??=0;S.pg??=0;S.desc??=0;S.voo=null;S.f??=[];for(const u of S.emb||[])S.u.push(u);S.emb=[];by={};S.res.la??=0;S.tot.la??=0;S.res.pele??=0;S.tot.pele??=0;for(const k of['u','b','n','e','p','w'])for(const x of S[k]||[])by[x.id]=x;ex=mapaDe(o.ex);cam=o.cam;if(!(cam.z>zIni()*.3))cam={x:0,y:-10,z:zIni()};sel=[];place=null;fogDirty=1;zeraCor();falas=[];for(const u of S.u){if(u.nome==='Beto')u.nome=0;u.nome||=nomeLivre();u.en??=90;if(u.st==='gather'&&!u.cr){const o=by[u.tg];if(o)colher(u,o)}}
 if(!S.mv){S.mv=1;for(let i=0,k=0;i<5&&k<200;k++){const a=rnd(0,TAU),r=rnd(300,1000),x=Math.cos(a)*r,y=Math.sin(a)*r;if(livre(x,y,26,30)){newN('fruta',x,y,170);i++}}} // salvamentos de antes da fogueira e das frutinhas
 if(S.mv<3){if(S.mv<2)S.guia=99;S.mv=3;if(S.cap&&S.guia>=14){if(S.pg>1||S.raid||etapa())S.treino=2;let i=0;const m=missoes();while(m[i]&&m[i][1]()>=m[i][2])i++;S.mis=S.voou?m.length:i;S.fase=m[S.mis]?.[5]||4}} // e de antes das fases
 if(!S.ia&&!S.iaFim&&!S.won){const f=S.b.find(b=>b.t==='fabrica');f?iaNova(f):S.cap&&fundaBase(undefined,820,1040,1)}
 if(S.mv<4)mudaPaginas(era);if(S.mv<6&&S.mv>4)S.mv=5;if(S.mv<5){S.mv=5;if(S.guia>=14)S.guia=99;else if(S.guia>0)S.guia=passoI(S.guia<5?'escolhe':S.guia<9?'capsula':S.guia<12?'planta':'casinha')}for(const w of S.w||[])if(w.b==='galinha')w.b='lobinho';for(const u of S.u)for(const q of[u,u.job])if(q?.bic==='galinha')q.bic='lobinho'; // antes eram galinhas
 if(S.neve===1)mudaNeve();if(S.neve)completaNeve();if(S.neve){const e=S.e.find(e=>e.t==='urso'),m=E.urso.hp*[.75,1,1.25][S.dif];if(e&&e.mh>m){e.hp*=m/e.mh;e.mh=m}} // urso de antes de ficar mais fraco
 if(antiga){S.mv=6;if(longa()&&S.guia>=99){const id=['ferro','batedor','jardim','casinha','fogueira','mina','pag1','fogos','amigo','pag2','quartel','guerreiros','chuva','cor','amigos','jaula','fogos5','chuvas3','casco','motor','asas','decola'][S.mis],i=MISSOES.findIndex(m=>m[6]===({fogos:'pag2',amigo:'pag2',chuva:'cor',fogos5:'fogos'}[id]||id));S.mis=S.voou||i<0?MISSOES.length:i;S.fase=Math.max(S.fase||1,MISSOES[S.mis]?.[5]||4)}} // as tarefas repetidas da Lua viraram uma só
 for(const p of S.p)if(p.t==='perdido'||p.t==='amigo'){p.t='bau';delete p.q}if(longa())S.mxP=Math.max(S.mxP||0,S.u.length,S.amg>2?15:0); // ninguém fica mais perdido no mapa: só vem quem a gente cria ou quem chega de foguete
 S.exp??=Object.fromEntries(S.b.filter(b=>b.done).map(b=>[b.t,1]))}; // salvamentos de antes da base viva
// mapas guardados quando a grade era menor: entram no meio da nova
const mapaDe=s=>{if(s.length===N*N)return Uint8Array.from(s,Number);const a=new Uint8Array(N*N),v=Math.sqrt(s.length)|0,d=(N-v)/2;for(let i=0;i<v*v;i++)if(s[i]==='1')a[((i/v|0)+d)*N+i%v+d]=1;return a};
const pacote=()=>({S,ex:Array.from(ex).join(''),cam:cheg?{x:0,y:cheg.y,z:cheg.z}:glb?{...(glb.ir||glb.de)}:cam});
const salvar=()=>{if(on&&!S.over)try{localStorage.setItem(chave(),JSON.stringify(pacote()))}catch(e){}};
const chave=(c=S.cap)=>DEMO?'crayonmoon-demo'+c:c?'crayonmoon-cap'+c:'luadegiz',ler=c=>{try{const o=JSON.parse(localStorage.getItem(chave(c)));return c===3&&o&&o.S.vv!==2?null:o}catch(e){return null}};
const livre=(x,y,r,g)=>Math.hypot(x,y)<R-70&&!(S.vv&&bloq(x,y,r+10))&&!(S.lago&&Math.hypot(x-S.lago.x,y-S.lago.y)<S.lago.r+r*.4+8&&Math.hypot(x-S.lago.x,y-S.lago.y)>S.lago.ri-r-6)&&S.b.every(b=>Math.hypot(b.x-x,b.y-y)>B[b.t].r+r+g)&&S.n.every(n=>Math.hypot(n.x-x,n.y-y)>24+r+g*.5)&&S.p.every(p=>Math.hypot(p.x-x,p.y-y)>24+r+g*.5)&&!(S.mt&&S.mt.some(m=>Math.hypot(m.x-x,m.y-y)<m.r+r+6));
// achados: coisas escondidas no mapa, com ou sem robôs dormindo em volta
function poi(t,r0,r1,guardas=0,a0){for(let k=0;k<90;k++){const a=a0===undefined?rnd(0,TAU):a0+rnd(-.3,.3),r=rnd(r0,r1),x=Math.cos(a)*r,y=Math.sin(a)*r;if(!livre(x,y,34,40))continue;const o=add('p',{k:'p',t,x,y});(Array.isArray(guardas)?guardas:Array(guardas).fill('robozinho')).forEach((e,i,A)=>{const b=i/A.length*TAU+.6,q=nasceE(e,{x,y});q.x=q.hx=x+Math.cos(b)*62;q.y=q.hy=y+Math.sin(b)*48;q.zz=1});return o}}
const visto=(x,y)=>ex[((y-H0)/CELL|0)*N+((x-H0)/CELL|0)];
function revela(x,y,r){const c=Math.ceil(r/CELL),cx=(x-H0)/CELL|0,cy=(y-H0)/CELL|0;for(let j=-c;j<=c;j++)for(let i=-c;i<=c;i++){const a=cx+i,b=cy+j;if(a<0||b<0||a>=N||b>=N||Math.hypot(i,j)*CELL>r)continue;if(!ex[b*N+a]){ex[b*N+a]=1;fogDirty=1}}}
const ver=()=>{for(const u of S.u)revela(u.x,u.y,U[u.t].see||(U[u.t].fly?240:150));for(const b of S.b)if(!B[b.t].foe)b.t==='gigante'?b.aceso&&revela(b.x,b.y,470):revela(b.x,b.y,290)};
const cap=()=>S.fora?pop():Math.min(70,S.b.reduce((s,b)=>s+(b.done?(B[b.t].pop||0)+(b.nv>1&&b.t==='casinha'?4:0):0),0)),pop=()=>S.u.length+S.b.reduce((s,b)=>s+(b.t==='atelie'?0:b.q.length),0);
const pode=c=>Object.keys(c).every(k=>S.res[k]>=c[k]),paga=(c,s=-1)=>{for(const k in c)S.res[k]+=s*c[k]};
const celulas=r=>{const a=[];for(let i=0;i<N*N;i++){const x=(i%N+.5)*CELL+H0,y=((i/N|0)+.5)*CELL+H0;if(Math.hypot(x,y)<r-40)a.push([i,x,y])}return a};
let naLua=celulas(R);
// troca o tamanho do planeta: Colônia livre e partidas antigas 1250, Lua 1750, Gelo Azul 2100
const MUNDOS={};
function tamanho(r){if(r===R)return;const g=()=>({chao:{lua,deco,stars,jardim,ceuEscuro},naLua,mato});MUNDOS[R]??=g();R=r;if(MUNDOS[r])({chao:{lua,deco,stars,jardim,ceuEscuro},naLua,mato}=MUNDOS[r]);else{({lua,deco,stars,jardim,ceuEscuro}=fazChao(r));naLua=celulas(r);mato=fazMato(r)}MK=96/(r+80)}
const LONGE=1750,VASTO=2100,raioP=()=>S.cap===4?2700:S.cap===3?(S.fora?RCAV:2400):S.longa?LONGE:S.grande?VASTO:1250,longa=()=>S.cap===1&&!!S.longa,neve2=()=>S.cap===2&&!!S.neve;
const ondas=()=>S.e.filter(e=>e.hx===undefined&&!e.tr),nave=()=>S.b.find(b=>b.t==='nave'),etapa=()=>{const b=nave();return b?b.et-(b.done?0:1):0},lista=()=>guiando()?(S.guia<passoI('planta')?[]:S.guia<passoI('casinha')?['jardim']:S.guia<passoI('fogueira')?['jardim','casinha']:['jardim','casinha','fogueira']):S.cap?(neve2()?PREDIOS_N:S.fora?['fogueira']:CAPS[S.cap].b).filter(t=>t!=='nave'||!nave()):ORDER,resv=()=>neve2()?['comida','lenha','ferro','la',...(S.urso||S.res.pele?['pele']:[])]:S.cap?CAPS[S.cap].res:Object.keys(RES0).filter(r=>r!=='lenha'&&r!=='la'&&r!=='pele'),missoes=()=>neve2()?MISSOES_N:longa()?MISSOES:S.cap?CAPS[S.cap].m:M;
const tenho=t=>B[t].un[0]==='pg'?S.pg:B[t].un[0]==='fg'?S.fg:B[t].un[0]==='eng'?S.eng||0:B[t].un[0]==='sol'?S.sol||0:B[t].un[0]==='ideia'?S.ideia||0:S.tot[B[t].un[0]],abre=t=>tenho(t)>=B[t].un[1];
