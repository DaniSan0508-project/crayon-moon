/* ---------- estado ---------- */
let S,by={},ex,cam={x:0,y:-10,z:.95},sel=[],place=null,sheet=0,laco=0,lasso=null,fx=[],on=false,paused=false,fogDirty=1,shake=0,tick=0,som=true;
const fogC=mk(N,N),fogG=fogC.getContext('2d');
const add=(arr,o)=>{o.id=S.id++;S[arr].push(o);by[o.id]=o;return o};
const maxhp=u=>Math.round(U[u.t].hp*(S.tech.capacete?1.35:1));
const newU=(t,x,y)=>{const u=add('u',{k:'u',t,x,y,st:'idle',hp:1,carry:0,cr:'',cd:0,w:0,face:1,hold:0,an:Math.random()*9});u.hp=maxhp(u);return u};
const newB=(t,x,y,done=1)=>add('b',{k:'b',t,x,y,done,p:done?1:0,et:1,hp:done?B[t].hp:20,q:[],qt:0,cd:0,hit:0});
const newN=(t,x,y,a)=>add('n',{k:'n',t,x,y,a,m:a});
function novo(dif,cap=0){
 S={v:1,id:1,t:0,dif,res:{comida:40,ferro:0,gelo:0,cristal:0,helio:0},tot:{comida:0,ferro:0,gelo:0,cristal:0,helio:0},u:[],b:[],n:[],e:[],tech:{},mis:0,made:0,wave:0,next:[420,300,230][dif],seen:{},sp:1,meteor:75,won:0,over:0,kills:0,cap,p:[],pg:0,desc:0,emb:[],voo:null,voou:0,f:[],marco:0,cor:0};
 by={};ex=new Uint8Array(N*N);sel=[];place=null;sheet=0;
 newB('capsula',0,0);const f=newB('plantacao',-108,62);
 const a=newU('explorador',-70,40);newU('explorador',46,58);newU('explorador',4,72);a.st='gather';a.tg=f.id;
 const spot=(t,r0,r1,n,amt,a0)=>{for(let i=0;i<n;i++)for(let k=0;k<60;k++){const an=a0!==undefined&&i===0?a0:rnd(0,TAU),r=rnd(r0,r1),x=Math.cos(an)*r,y=Math.sin(an)*r;if(livre(x,y,26,30)){newN(t,x,y,Math.round(amt*rnd(.8,1.2)));break}}};
 spot('ferro',150,175,1,260,-.5);spot('ferro',190,240,2,260,2.6);if(!cap){spot('gelo',215,250,2,220,.75);spot('cristal',300,350,2,200,-2.1)}
 if(cap)return mundoCap(spot);
 const fa=rnd(0,TAU);iaNova(newB('fabrica',Math.cos(fa)*1000,Math.sin(fa)*1000));
 spot('ferro',400,1150,11,320);spot('gelo',380,1150,9,280);spot('cristal',480,1150,9,260);spot('helio',560,1150,8,240);spot('helio',520,600,1,220);
 for(let i=0;i<9;i++)poi('bau',380,1130,i>3?1:0);for(let i=0;i<3;i++)poi('mirante',450,1000);for(let i=0;i<2;i++)poi('perdido',550,1000);
 cam={x:0,y:-10,z:.95};ver();zeraCor()}
const carregar=o=>{S=o.S;S.p??=[];S.cap??=0;S.pg??=0;S.desc??=0;S.voo=null;S.f??=[];for(const u of S.emb||[])S.u.push(u);S.emb=[];by={};for(const k of['u','b','n','e','p'])for(const x of S[k])by[x.id]=x;ex=Uint8Array.from(o.ex,Number);cam=o.cam;sel=[];place=null;fogDirty=1;zeraCor();
 if(!S.ia&&!S.iaFim&&!S.won){const f=S.b.find(b=>b.t==='fabrica');f?iaNova(f):S.cap&&fundaBase(undefined,820,1040,1)}}; // salvamentos de antes da base viva
const pacote=()=>({S,ex:Array.from(ex).join(''),cam});
const salvar=()=>{if(on&&!S.over)try{localStorage.setItem(chave(),JSON.stringify(pacote()))}catch(e){}};
const chave=(c=S.cap)=>c?'crayonmoon-cap'+c:'luadegiz',ler=c=>{try{return JSON.parse(localStorage.getItem(chave(c)))}catch(e){return null}};
const livre=(x,y,r,g)=>Math.hypot(x,y)<R-70&&S.b.every(b=>Math.hypot(b.x-x,b.y-y)>B[b.t].r+r+g)&&S.n.every(n=>Math.hypot(n.x-x,n.y-y)>24+r+g*.5)&&S.p.every(p=>Math.hypot(p.x-x,p.y-y)>24+r+g*.5);
// achados: coisas escondidas no mapa, com ou sem robôs dormindo em volta
function poi(t,r0,r1,guardas=0,a0){for(let k=0;k<90;k++){const a=a0===undefined?rnd(0,TAU):a0+rnd(-.3,.3),r=rnd(r0,r1),x=Math.cos(a)*r,y=Math.sin(a)*r;if(!livre(x,y,34,40))continue;const o=add('p',{k:'p',t,x,y});(Array.isArray(guardas)?guardas:Array(guardas).fill('robozinho')).forEach((e,i,A)=>{const b=i/A.length*TAU+.6,q=nasceE(e,{x,y});q.x=q.hx=x+Math.cos(b)*62;q.y=q.hy=y+Math.sin(b)*48;q.zz=1});return o}}
const visto=(x,y)=>ex[((y-H0)/CELL|0)*N+((x-H0)/CELL|0)];
function revela(x,y,r){const c=Math.ceil(r/CELL),cx=(x-H0)/CELL|0,cy=(y-H0)/CELL|0;for(let j=-c;j<=c;j++)for(let i=-c;i<=c;i++){const a=cx+i,b=cy+j;if(a<0||b<0||a>=N||b>=N||Math.hypot(i,j)*CELL>r)continue;if(!ex[b*N+a]){ex[b*N+a]=1;fogDirty=1}}}
const ver=()=>{for(const u of S.u)revela(u.x,u.y,U[u.t].see||(U[u.t].fly?240:150));for(const b of S.b)if(!B[b.t].foe)revela(b.x,b.y,290)};
const cap=()=>Math.min(70,S.b.reduce((s,b)=>s+(b.done?B[b.t].pop||0:0),0)),pop=()=>S.u.length+S.b.reduce((s,b)=>s+b.q.length,0);
const pode=c=>Object.keys(c).every(k=>S.res[k]>=c[k]),paga=(c,s=-1)=>{for(const k in c)S.res[k]+=s*c[k]};
const naLua=(()=>{const a=[];for(let i=0;i<N*N;i++){const x=(i%N+.5)*CELL+H0,y=((i/N|0)+.5)*CELL+H0;if(Math.hypot(x,y)<R-40)a.push([i,x,y])}return a})();
const ondas=()=>S.e.filter(e=>e.hx===undefined&&!e.tr),nave=()=>S.b.find(b=>b.t==='nave'),etapa=()=>{const b=nave();return b?b.et-(b.done?0:1):0},lista=()=>S.cap?CAPS[S.cap].b.filter(t=>t!=='nave'||!nave()):ORDER,resv=()=>S.cap?CAPS[S.cap].res:Object.keys(RES0),missoes=()=>S.cap?CAPS[S.cap].m:M;
const tenho=t=>B[t].un[0]==='pg'?S.pg:S.tot[B[t].un[0]],abre=t=>tenho(t)>=B[t].un[1];
