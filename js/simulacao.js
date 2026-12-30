/* ---------- simulação ---------- */
const alt=(x,y)=>{let h=0;for(const m of S.mt||[]){const d=Math.hypot(x-m.x,y-m.y);if(d<m.r)h=Math.max(h,m.h*Math.min(1,(m.r-d)/(m.r-m.p)))}return h}; // altura do chão: só as montanhas têm
const txt=(x,y,s,c)=>fx.push({k:'t',x,y:y-alt(x,y),s,c,l:1.1,m:1.1}),po=(x,y,c,n=5)=>{y-=alt(x,y+16);for(let i=0;i<n;i++)fx.push({k:'p',x,y,c,vx:rnd(-45,45),vy:rnd(-70,-10),l:.5,m:.5})};
const raio=(a,b,c,ha=22,hb=14)=>fx.push({k:'r',x:a.x,y:a.y-ha,x2:b.x,y2:b.y-hb,c,l:.16,m:.16});
const raioB=o=>o.k==='b'?B[o.t].r:o.k==='n'?24:6;
// caminho em volta dos prédios: só é calculado quando alguém para de avançar com um prédio na frente
const RC=30,RN=192,cortaM=(x1,y1,x2,y2)=>(S.mt||[]).some(m=>{if(Math.hypot(x2-m.x,y2-m.y)<m.r)return false;const dx=x2-x1,dy=y2-y1,k=clamp(((m.x-x1)*dx+(m.y-y1)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(x1+dx*k-m.x,y1+dy*k-m.y)<m.r-4}),barrado=(x1,y1,x2,y2,skip)=>(!!S.vv&&muro(x1,y1,x2,y2))||S.b.some(b=>{if(b.id===skip||B[b.t].flat)return false;const dx=x2-x1,dy=y2-y1,k=clamp(((b.x-x1)*dx+(b.y-y1)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(x1+dx*k-b.x,y1+dy*k-b.y)<B[b.t].r+4});
function rota(u,tx,ty,skip){const G=new Uint8Array(RN*RN),de=new Int32Array(RN*RN).fill(-1),cel=(x,y)=>clamp((y-H0)/RC|0,0,RN-1)*RN+clamp((x-H0)/RC|0,0,RN-1),X=i=>(i%RN+.5)*RC+H0,Y=i=>((i/RN|0)+.5)*RC+H0;
 for(const b of S.b){if(b.id===skip||B[b.t].flat)continue;const q=B[b.t].r+9;for(let y=b.y-q-RC;y<=b.y+q+RC;y+=RC)for(let x=b.x-q-RC;x<=b.x+q+RC;x+=RC){const i=cel(x,y);if(Math.hypot(X(i)-b.x,Y(i)-b.y)<q)G[i]=1}}
 for(const m of S.mt||[]){if(Math.hypot(tx-m.x,ty-m.y)<m.r||Math.hypot(u.x-m.x,u.y-m.y)<m.r-6)continue;for(let y=m.y-m.r;y<=m.y+m.r;y+=RC)for(let x=m.x-m.r;x<=m.x+m.r;x+=RC){const i=cel(x,y);if(Math.hypot(X(i)-m.x,Y(i)-m.y)<m.r)G[i]=1}}
 if(S.vv)marcaV(G,cel,X,Y);
 const a=cel(u.x,u.y),z=cel(tx,ty),F=[a];de[a]=a;let perto1=a,m=1e9;for(let h=0;h<F.length;h++){const i=F[h];if(i===z){perto1=z;break}const q=Math.hypot(X(i)-tx,Y(i)-ty);if(q<m){m=q;perto1=i}const cx=i%RN,cy=i/RN|0;
  for(const[ox,oy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=cx+ox,ny=cy+oy,j=ny*RN+nx;if(nx<0||ny<0||nx>=RN||ny>=RN||de[j]>=0||(G[j]===1&&j!==z)||Math.hypot(X(j),Y(j))>R-34)continue;if(ox&&oy&&(G[cy*RN+nx]===1||G[ny*RN+cx]===1))continue;de[j]=i;F.push(j)}}
 const c=[];for(let i=perto1;i!==a;i=de[i])c.unshift([X(i),Y(i)]);
 // tira as curvas que não precisam
 const o=[];let px=u.x,py=u.y;for(let i=0;i<c.length;i++){let k=c.length-1;while(k>i&&(barrado(px,py,c[k][0],c[k][1],skip)||cortaM(px,py,c[k][0],c[k][1])))k--;o.push(c[k]);[px,py]=c[k];i=k}return o}
// ninguém fica entalado entre construções: quem passa dois segundos sem sair do lugar atravessa o aperto e segue
function solto(u,skip){const dentro=()=>S.b.some(b=>b.id!==skip&&!B[b.t].flat&&Math.hypot(b.x-u.x,b.y-u.y)<B[b.t].r+5);if(u.fan){if(u.fan>S.t||dentro())return true;u.fan=0;u.anc=null}
 const a=u.anc;if(!a||S.t-a[3]>.5||Math.hypot(a[0]-u.x,a[1]-u.y)>26){u.anc=[u.x,u.y,S.t,S.t];return false}a[3]=S.t;if(S.t-a[2]<2)return false;u.fan=S.t+1.2;u.rota=null;u.pr=null;return true}
function anda(u,tx,ty,stop,dt,sp,skip,fly){let dx=tx-u.x,dy=ty-u.y,d=Math.hypot(dx,dy);if(d<=stop){u.rota=null;return true}
 if(!fly){if(S.lago?.st&&!u.rota)u.rota=via(u,tx,ty);if((tick+u.id)%30===0){if(S.vv){if(u.rp&&Math.hypot(u.rp[0]-u.x,u.rp[1]-u.y)<5){u.trv=(u.trv||0)+1;if(S.fora&&u.trv===3){const q=naLivre(u,22);u.x=q.x;u.y=q.y}if(u.trv>5&&u.st==='move'){u.trv=0;u.rota=null;return true}u.rota=[...rota(u,tx,ty,skip),[tx,ty]]}else if(u.rp&&Math.hypot(u.rp[0]-u.x,u.rp[1]-u.y)>26)u.trv=0;u.rp=[u.x,u.y]}const k=u.pr;if(k&&tick-k[3]<=30&&Math.hypot(k[0]-tx,k[1]-ty)<70&&d>k[2]-7&&!u.rota&&barrado(u.x,u.y,tx,ty,skip))u.rota=[...rota(u,tx,ty,skip),[tx,ty]];u.pr=[tx,ty,d,tick]}
  if(u.rota){const f=u.rota.at(-1);if(!f||Math.hypot(f[0]-tx,f[1]-ty)>90)u.rota=null;else{while(u.rota.length&&(Math.hypot(u.rota[0][0]-u.x,u.rota[0][1]-u.y)<12||(u.rota.length>1&&S.mt?.some(m=>Math.hypot(u.rota[0][0]-m.x,u.rota[0][1]-m.y)<m.r+6&&Math.hypot(tx-m.x,ty-m.y)>=m.r))))u.rota.shift();if(u.rota.length){dx=u.rota[0][0]-u.x;dy=u.rota[0][1]-u.y;d=Math.hypot(dx,dy);stop=0}else u.rota=null}}}
const m=Math.min(sp*dt,d-stop+.1),ox=u.x,oy=u.y;u.x+=dx/d*m;u.y+=dy/d*m;if(Math.abs(dx)>3)u.face=dx>0?1:-1;u.mv=.12;
 if(!fly&&!(u.k==='u'&&solto(u,skip)))for(const b of S.b){if(b.id===skip||B[b.t].flat)continue;const r=B[b.t].r+5,x=u.x-b.x,y=u.y-b.y,q=Math.hypot(x,y)||1;if(q<r){const nx=x/q,ny=y/q;u.x=b.x+nx*r;u.y=b.y+ny*r;let s=-ny*dx+nx*dy;s=Math.abs(s)<d*.05?(u.id%2?1:-1):Math.sign(s);u.x+=-ny*s*m*1.1;u.y+=nx*s*m*1.1}}
 if(S.vv&&!fly)parede(u,ox,oy);if(S.mt&&!fly)rodeia(u,ox,oy,tx,ty,dx,dy,d,m);
 const rr=Math.hypot(u.x,u.y);if(rr>R-30){u.x*=(R-30)/rr;u.y*=(R-30)/rr}return false}
const perto=(a,arr,f,max=1e9)=>{let b=null,m=max;for(const o of arr){if(!f(o))continue;const d=dist(a,o);if(d<m){m=d;b=o}}return b};
const naFazenda=f=>S.u.filter(u=>u.tg===f.id&&(u.st==='gather'||u.st==='ret')).length;
// terra da plantação: cansa, e a cada replantio rende um pouco menos, a não ser perto de um jardim
const TERRA=300,custoRep=()=>S.cap===2?{lenha:15}:S.cap?{ferro:20}:{ferro:10,gelo:15};
const comJardim=o=>S.b.some(b=>b.t==='jardim'&&b.done&&dist(b,o)<200);
function replanta(b){paga(custoRep());b.m=Math.round(comJardim(b)?Math.max(200,(b.m||TERRA)*.9):Math.max(50,(b.m||TERRA)*.6));b.a=b.m;b.seca=0;po(b.x,b.y-10,'#4fbf57',14);sfx('done')}
const cansaTerra=(b,q)=>{b.a=(b.a??TERRA)-q;if(b.a<=0){b.a=0;b.seca=1;aviso('A terra cansou! Replante ou procure frutinhas pelo mapa.','fruta',()=>{sheet=0;sel=[b];foco(b)})}};
// acabou o que estava pegando: acha outro do mesmo tipo que não esteja cercado de Borrachas
function procura(u){const c=u.cr,f=c==='comida'&&perto(u,S.b,b=>b.done&&B[b.t].farm&&!b.seca&&naFazenda(b)<2,700),n=perto(u,S.n,n=>rec(n)===c&&visto(n.x,n.y)&&!S.e.some(e=>!e.zz&&!e.tr&&dist(e,n)<170),650),o=f&&(!n||dist(u,f)<dist(u,n)+120)?f:n;if(o)return colher(u,o);setU(u,'idle');
 if(c&&!S.n.some(n=>rec(n)===c&&visto(n.x,n.y))&&!((S.avR??={})[c]>S.t)){S.avR[c]=S.t+90;aviso(tx('Acabou o que a gente conhecia de {0}. Mande um batedor explorar!',RES[c].toLowerCase()),'batedor')}}
const setU=(u,st,tg,hold=0)=>{u.dep=0;u.st=st;u.tg=tg;u.w=0;u.hold=hold;if(!/idle|move|attack|heal/.test(st))u.fica=0;if(st!=='idle')u.nasc=0};
// ordem da pessoa (andar ou atacar): a turma fica onde foi mandada até receber outra ordem, e lembra do trabalho que tinha
// explorador novo espera na base, em fila, até receber a primeira ordem
function espera1(u,b,r){const us=new Set(S.u.filter(v=>v!==u&&v.nasc&&v.st==='idle').map(v=>v.nasc));let i=1;while(us.has(i))i++;u.nasc=i;u.fica=1;const k=(i-1)%5;u.x=b.x+[0,-1,1,-2,2][k]*30;u.y=b.y+r+16+((i-1)/5|0)*20}
const ordena=u=>{u.nasc=0;if(guiando())return;if(!u.fica)u.job=/gather|ret|tosa/.test(u.st)?{t:u.bic?'tosa':'gather',tg:u.tg,cr:u.cr,bic:u.bic}:u.st==='fogo'&&u.dep?{t:'gather',tg:u.dep,cr:u.cr}:null;u.fica=1};
function volta1(u){const j=u.job;u.fica=0;u.job=null;if(j?.t==='tosa'){setU(u,'tosa',j.tg);u.bic=j.bic;u.cr=j.cr;u.carry=0;return}if(j){const o=by[j.tg];if(o&&!o.seca)return colher(u,o);u.bic='';u.cr=j.cr;return procura(u)}if(!vaiFogo(u,0))setU(u,'idle')}
function colher(u,o){u.bic='';const t=o.k==='b'?'comida':rec(o);if(u.cr!==t){u.carry=0;u.cr=t}setU(u,'gather',o.id)}
function entregar(u,h){if(h?.t==='gigante'&&!h.aceso){S.tot[u.cr]+=u.n;return poeLenha(h,u.n)}S.res[u.cr]+=u.n;S.tot[u.cr]+=u.n;txt(u.x,u.y-50,'+'+u.n,INK);sfx('drop');bump=u.cr}
let bump='';
function passoU(u,dt){if(u.gel)return;const d=U[u.t],sp=d.sp*(S.tech.botas?1.25:1)*(vidaEm(u.x,u.y)>35?1.15:1)*(u.en<20&&!d.war?.85:1)*(longa()?(u.lon?(u.t==='batedor'?.85:d.war?.68:.5):1)*(u.fr?.85:1):u.fr?.6:1)*(S.cap===2&&u.t==='batedor'?1.25:1)*(neve2()?passoN(u):1)*(S.vv?veloV(u)*(u.t==='borrachinha'&&batB(u)?1.35:1)*(lado()?forcaE():1):1),mh=maxhp(u);let o=by[u.tg];if(u.hold>0)u.hold-=dt;u.cd-=dt;if(u.mv>0&&!d.fly)pisa(u);u.mv=(u.mv||0)-dt;u.wk=(u.wk||0)-dt;
 switch(u.st){
 case'move':if(anda(u,u.tx,u.ty,8,dt,sp,0,d.fly))u.st='idle';break;
 case'gather':{if(!o||(o.k==='b'&&(!o.done||o.seca))){procura(u);break}
  const r=o.k==='b'?26:30;if(dist(u,o)>r+16||!u.w){if(anda(u,o.x+((u.id*37)%30-15)*(o.k==='b'?1.6:.4),o.y+((u.id*53)%20-8),o.k==='b'?6:26,dt,sp,o.id))u.w=1;break}
  u.wk=.2;if(o.x!==u.x)u.face=o.x>u.x?1:-1;u.carry+=(d.rate[u.cr]||0)*(u.fr?(longa()?.3:.75):1)*(S.tech.broca?1.4:1)*ritmoV(u,o)*(lado()?forcaE()*(o.k==='b'?.62:1):1)*dt;if(Math.random()<dt*1.6){sfx('pick');po(u.x+u.face*14,u.y-8,COR[u.cr],3)}
  const c=Math.round(d.cap*(S.tech.mochila?1.6:1));if(u.carry>=c||(o.k==='n'&&u.carry>=o.a)){u.n=o.k==='n'?Math.max(1,Math.floor(Math.min(c,o.a))):c;if(o.k==='n'){o.a-=u.n;if(o.a<1){rem('n',o);if(o.t!=='fruta'&&o.t!=='lenha')fere(o);po(o.x,o.y,'#fff',8)}}else if(!nv2(o)&&!lado())cansaTerra(o,u.n);u.carry=0;u.st='ret';u.hv=1}break}
 case'apaga':apagaU(u,o,dt,sp);break;case'cresce':lado()?cresceE(u,dt,sp):cresceU(u,dt,sp);break;case'limpa':limpaU(u,dt,sp);break;case'veste':vesteU(u,dt,sp);break;case'evolui':evoluiU(u,o,dt,sp);break;case'propu':propuU(u,dt,sp);break;case'monta':montaU(u,o,dt,sp);break;case'tosa':tosar(u,o,dt,sp);break;case'cuida':cuidaF(u,o,dt,sp);break;case'salva':salvaA(u,o,dt,sp);break;
 case'fogo':descansa(u,o,dt,sp);break;case'abast':abastece(u,o,dt,sp);break;
 case'ret':{const h=perto(u,S.b,b=>recebe(b,u.cr)&&(!S.mt||escala(u)||!alt(b.x,b.y)));if(!h){u.st='idle';break}if(anda(u,h.x,h.y,B[h.t].r+12,dt,sp,h.id)){entregar(u,h);u.hv=0;u.w=0;if(u.bic)setU(u,'tosa',0);else u.st='gather'}break}
 case'build':{if(S.fin&&o?.t==='fogueira'){setU(u,'idle');break}if(!o||(o.done&&o.hp>=B[o.t].hp)){if(o&&B[o.t].farm&&!o.seca&&d.rate?.comida&&naFazenda(o)<2)colher(u,o);else{const n=perto(u,S.b,b=>!b.done&&!B[b.t].foe,d.build>1?1e9:500);n?setU(u,'build',n.id):setU(u,'idle')}break}
  if(anda(u,o.x,o.y,B[o.t].r+13,dt,sp,o.id)){u.wk=.2;u.face=o.x>u.x?1:-1;const b=B[o.t];if(!o.done){const f=u.fr&&longa()?.45:1;o.p+=dt*d.build*f/b.t;o.hp=Math.min(b.hp,o.hp+b.hp*dt*d.build*f/b.t);if(o.p>=1){o.done=1;o.p=1;o.hp=b.hp;sfx('done');po(o.x,o.y-30,'#ffffff',16);if(o.t==='nave')aviso(o.et>2?'A nave está blindada contra o frio! Já dá para sair daqui quando os objetivos terminarem.':tx('Etapa da nave pronta: {0}',tx(ETAPAS[o.et-1])),'nave'+o.et,()=>foco(o));else{ficouPronta(o);aviso(tx(/quartel|hangar|laboratorio|jardim/.test(o.t)?'{0} pronto!':'{0} pronta!',b.n),o.t,()=>foco(o))}}}else o.hp=Math.min(b.hp,o.hp+dt*d.build*9);if(Math.random()<dt*2.5){sfx('pick');po(u.x+u.face*12,u.y-12,'#8d96aa',2)}}break}
 case'attack':{if(!o||o.hp<=0){setU(u,'idle');break}const r=raioB(o);if(anda(u,o.x,o.y,d.range+r,dt,sp,o.id,d.fly)){u.face=o.x>u.x?1:-1;if(u.cd<=0){u.cd=d.cd*(u.fr&&longa()?1.4:1);u.wk=.25;const g=d.dmg*(d.war&&S.tech.laser?1.4:1)*(d.bom===o.t||(u.t==='lancador'&&o.t==='robozao')?1.8:1);if(u.t==='escudeiro'){sfx('hit');po(o.x,o.y-14,'#c98f52',4)}else if(u.t==='lancador'){fx.push({k:'b',x:u.x,y:u.y-24,x2:o.x,y2:o.y-14,l:.32,m:.32});sfx('drop');for(const e of S.e.slice())if(e!==o&&dist(e,o)<52)dano(e,g*.5,u)}else if(d.war){raio(u,o,u.t==='piloto'?'#14d3ce':'#ff2f8e',18,o.k==='b'?40:16);sfx('laser')}else sfx('hit');dano(o,g,u)}}break}
 case'heal':{if(!o||o.hp>=maxhp(o)){setU(u,'idle');break}if(S.mt&&alt(o.x,o.y)&&!escala(u)){setU(u,'idle');break}if(anda(u,o.x,o.y,26,dt,sp)){if(!(u.canto>S.t)){u.canto=S.t+14;cantaCura(u)}u.wk=.2;o.hp=Math.min(maxhp(o),o.hp+d.heal*dt);if(Math.random()<dt*3)fx.push({k:'h',x:o.x+rnd(-10,10),y:o.y-40,l:.8,m:.8})}break}
 case'lab':if(!o||!o.done){setU(u,'idle');break}if(anda(u,o.x+((u.id*41)%60-30),o.y+B[o.t].r+8,10,dt,sp,o.id))u.wk=o.rq||(lado()&&S.ped===2)?.2:0;break;
 case'idle':if((u.hold>0||(u.fica&&!d.heal&&u.t!=='batedor'))&&!d.war)break;if((tick+u.id)%12)break;
  if(u.t==='batedor'){ // sozinho, ele para um pouco para desenhar o mapa
   if(u.auto){if(u.olha>0){u.olha-=12*dt;u.wk=.25}else{explora(u);u.olha=4.5}}break}
  if(d.war){const e=alvo(u,250);if(e)setU(u,'attack',e.id)}
  else if(u.t==='fazendeiro'){const f=perto(u,S.b,b=>b.done&&B[b.t].farm&&naFazenda(b)<2&&(!b.seca||pode(custoRep())));if(f){if(f.seca)replanta(f);colher(u,f)}else{u.cr='comida';const n=perto(u,S.n,n=>n.t==='fruta'&&visto(n.x,n.y),700);if(n)colher(u,n)}}
  else if(u.t==='minerador'){const n=perto(u,S.n,n=>(u.cr&&u.cr!=='comida'?n.t===u.cr:n.t==='ferro')&&!S.e.some(e=>!e.zz&&!e.tr&&dist(e,n)<170)&&visto(n.x,n.y),900);if(n)colher(u,n);else u.cr=''}
  else if(u.t==='foguista'){if(u.cr){const n=perto(u,S.n,n=>n.t==='lenha'&&visto(n.x,n.y),500);if(n)colher(u,n);else u.cr=''}}
  else if(u.t==='construtor'){const b=perto(u,S.b,b=>!B[b.t].foe&&(!b.done||b.hp<B[b.t].hp));if(b)setU(u,'build',b.id)}
  else if(u.t==='medica'){const p=perto(u,S.u,o=>o!==u&&o.hp<maxhp(o)-1&&(!S.mt||escala(u)||!alt(o.x,o.y)),700);if(p)setU(u,'heal',p.id)}
  else if(u.t==='cientista'){const v=S.eng&&perto(u,S.b,b=>b.ev&&!S.u.some(q=>q!==u&&q.st==='evolui'&&q.tg===b.id));if(v)return setU(u,'evolui',v.id);const b=perto(u,S.b,b=>b.done&&B[b.t].lab);if(b)setU(u,'lab',b.id)}
 }}
// batedor sozinho: procura o canto escuro mais perto, longe de robôs já vistos
function explora(u){const v=perto(u,S.p,p=>!p.gelo&&!p.jaula&&!p.v&&(!S.mt||escala(u)||!alt(p.x,p.y))&&p.t!=='pegada'&&visto(p.x,p.y)&&!S.e.some(e=>dist(e,p)<150),270);if(v){u.st='move';u.tx=v.x;u.ty=v.y;return} // viu uma coisa boa: vai buscar
 let b=null,m=1e9;for(let k=0;k<70;k++){const c=naLua[Math.random()*naLua.length|0];if(ex[c[0]]||(S.vv&&bloq(c[1],c[2],16))||noLago(c[1],c[2])||(S.mt&&alt(c[1],c[2])))continue;const d=Math.hypot(c[1]-u.x,c[2]-u.y)+Math.hypot(c[1],c[2])*.35;if(d<m&&!S.e.some(e=>Math.hypot(e.x-c[1],e.y-c[2])<210&&visto(e.x,e.y))){m=d;b=c}}
 if(!b){const q=S.cap===1&&S.desc>88&&S.p.find(p=>p.t==='pagina'&&!p.jaula);if(q){q.dica=q.sig=1;u.st='move';u.tx=q.x;u.ty=q.y;return} // sobrou só um cantinho: é lá
  if(S.desc>94){u.auto=0;aviso('O batedor já viu quase tudo!','batedor')}return}u.st='move';u.tx=b[1];u.ty=b[2]}
const PREMIO=[{ferro:60},{comida:60},{cristal:25},{ferro:40,comida:30}];
function achar(p,u){if(!/^(mat|capa|tampa|caverna|rastro)$/.test(p.t)&&!(p.gelo||(p.jaula&&S.e.some(e=>e.seg===p.id))))viu('p_'+p.t);if(p.t==='mat')return achaMat(p,u);if(p.t==='rastro')return leRastro(p,u);if(p.t==='mural')return leMural(p);if(p.t==='caderno')return achaEng(p,u);if(p.t==='caverna'||p.t==='tampa'||p.t==='capa')return;if(p.gelo||(p.jaula&&S.e.some(e=>e.seg===p.id)))return;if(p.t==='pegada'&&dlg)return;po(p.x,p.y-20,'#ffe45c',16);rem('p',p);
 if(p.t==='bau'){const q=S.cap===2?[{lenha:50},{comida:60},{ferro:40},{lenha:30,comida:30}][p.id%4]:PREMIO[p.id%PREMIO.length];paga(q,1);for(const k in q)S.tot[k]+=q[k];sfx('done');aviso(tx('Baú encontrado! {0}',Object.keys(q).map(k=>`+${q[k]} ${RES[k].toLowerCase()}`).join(', ')),'bau')}
 if(p.t==='mirante'){revela(p.x,p.y,560);sfx('done');aviso(S.cap>1?'O mirante mostrou um pedaço do planeta!':'O mirante mostrou um pedaço da Lua!','mirante',()=>foco(p))}
 if(p.t==='rocha')return leRocha(p);
 if(p.t==='pegada')return achaPe(p);
 if(p.jaula){S.solta=1;sfx('racha');for(let i=0;i<4;i++)po(p.x+rnd(-20,20),p.y-20-i*8,['#ffe45c','#8d96aa'][i%2],8);for(const v of exer())if(dist(v,p)<260)fala(v,um(['Está livre!','Vencemos!','Tchau, seguranças!']),2.6)}
 if(p.t==='pagina'&&neve2()){S.pn=(S.pn||0)+1;return paginaN(S.pn)}
 if(p.t==='pagina'&&lado())return paginaE(++S.pe);
 if(p.t==='pagina'){S.pg++;acharPagina(S.pg)}}
const alvo=(a,r)=>{const e=perto(a,S.e,e=>!e.zz,r);if(e)return e;return perto(a,S.b,b=>B[b.t].foe&&visto(b.x,b.y),r+40)};
const rem=(k,o)=>{const i=S[k].indexOf(o);if(i>=0)S[k].splice(i,1);delete by[o.id];sel=sel.filter(s=>s!==o)};
function dano(o,g,de){if(o.t==='fabrica')g*=[0,2.2,1.4,1][nivelF()];if(o.t==='urso'&&!U[de?.t]?.war)g*=.75;o.hp-=g;if(S.cap&&(o.t==='nave'||(o.t==='capsula'&&(S.cap===1||S.fora||S.voo||S.venceu))))o.hp=Math.max(1,o.hp);o.hit=.12;if(o.k==='u'||(o.k==='b'&&!B[o.t].foe))sobAtaque(o,de);if(o.k==='e'&&o.hx!==undefined)for(const e of S.e)if(e.zz&&dist(e,o)<170)e.zz=0;
 if(o.t==='fabrica'&&S.t-(o.def||-99)>22&&o.hp>0){o.def=S.t;for(let i=0;i<1+nivelF();i++)nasceE(nivelF()<2?'borracha':i%2?'serra':'robozinho',o);aviso('A base delas soltou defensores!','borracha',()=>foco(o),1)}
 if(o.k==='u'&&de&&(o.t==='borrachinha'||(o.t==='batedor'&&(o.auto||o.st==='idle'))))foge(o,de);else if(o.k==='u'&&de&&o.st==='idle'&&!U[o.t].war)setU(o,'attack',de.id);if(o.k==='u'&&U[o.t].war&&o.st==='idle'&&de)setU(o,'attack',de.id);
 if(o.hp>0)return;
 if(o.t==='urso')return vencido(o);if(de?.t==='urso'&&o.k==='u')ursoForte();
 if(o.t==='gigante')return apagaF(o);
 if(o.k==='e'){S.kills++;po(o.x,o.y-15,'#5d6780',10);po(o.x,o.y-15,'#e4452c',5);const f=o.t==='robozao'?40:o.t==='tanque'?12:o.t==='seguranca'?15:4;S.res.ferro+=f;txt(o.x,o.y-30,'+'+f+' '+RES.ferro.toLowerCase(),INK);if(o.saco){paga(o.saco,1);txt(o.x,o.y-54,Object.keys(o.saco).map(k=>`+${o.saco[k]} ${RES[k].toLowerCase()}`).join(' '),'#1f7a38')}rem('e',o);sfx('hit')}
 else if(o.k==='u'&&S.cap&&(o.id===S.nina||o.t==='borrachinha')){po(o.x,o.y-20,U[o.t].cor,12);const c=S.b.find(b=>b.t==='capsula');o.hp=maxhp(o)*.4;o.x=c.x+rnd(-40,40);o.y=c.y+66;o.auto=0;o.carry=0;o.hv=0;setU(o,'idle');aviso(tx(S.fora?'{0} voltou para a entrada da caverna para descansar':S.cap>1?'{0} voltou para a nave para descansar':'{0} voltou para a cápsula para descansar',o.nome),o.t,()=>foco(o))}
 else if(o.k==='u')morre(o);
 else{shake=.5;po(o.x,o.y-30,'#5d6780',26);sfx('boom');const t=o.t;rem('b',o);if(t==='capsula')fim(0);else if(B[t].foe)caiuF(o);else aviso(tx('Perdemos: {0}',B[t].n),t,null,1)}}
const nasceE=(t,f)=>{const a=rnd(0,TAU),k=1+Math.max(0,S.wave-3)*.07;const e=add('e',{k:'e',t,x:f.x+Math.cos(a)*95,y:f.y+Math.sin(a)*95,hp:E[t].hp*k*[.7,1,1.25][S.dif],cd:0,face:1,an:Math.random()*9});e.mh=e.hp;return e};
// a borracha suga recursos da base e devolve tudo quando é derrotada
function suga(e,o){const k=resv().filter(r=>S.res[r]>=1);if(!k.length)return;const r=k[Math.random()*k.length|0],n=Math.min(3,Math.floor(S.res[r]));S.res[r]-=n;(e.saco??={})[r]=(e.saco[r]||0)+n;txt(e.x+rnd(-14,14),e.y-46-rnd(0,24),`-${n} ${RES[r].toLowerCase()}`,'#c42410')}
function passoE(e,dt){const d=E[e.t];e.cd-=dt;e.mv=(e.mv||0)-dt;e.hit=(e.hit||0)-dt;if(e.tr)return trabalha(e,dt,d);let o=by[e.tg];
 if(e.hx!==undefined){ // robô de guarda: dorme, acorda com visita e volta para casa
  if(e.zz){if(e.hp<e.mh)e.hp=Math.min(e.mh,e.hp+e.mh*.006*dt);if((tick+e.id)%15===0&&perto(e,S.u,u=>e.t!=='urso'||!u.auto,105)){e.zz=0;po(e.x,e.y-40,'#e4452c',6)}return}
  if(!e.vai&&(Math.hypot(e.x-e.hx,e.y-e.hy)>300||e.cac>6))e.vai=1; // foi longe ou cansou: volta até em casa, sem mudar de ideia no caminho
  o=e.vai?null:perto(e,S.u,()=>1,e.seg?150:215);if(!o){e.cac=0;if(anda(e,e.hx,e.hy,6,dt,d.sp)){e.vai=0;if(!e.casa&&!e.seg)e.zz=1;if(e.seg&&e.hp<e.mh)e.hp=Math.min(e.mh,e.hp+e.mh*.01*dt)}return}
 }else if(!o||(tick+e.id)%20===0||e.cac>5){if(e.cac>5){e.cansou=S.t+12;e.cac=0}o=(S.t<(e.cansou||0)?null:perto(e,S.u,()=>1,170))||perto(e,S.b,b=>!B[b.t].foe&&(b.t!=='gigante'||b.aceso),240)||((by[e.alvo]?.aceso||S.vv&&by[e.alvo]?.k==='b')&&by[e.alvo])||S.b.find(b=>b.t==='capsula');e.tg=o?.id}
 if(!o)return;const chegou=anda(e,o.x,o.y,d.range+raioB(o)-4,dt,d.sp,o.id);e.cac=o.k==='u'&&!chegou?(e.cac||0)+dt*(e.rota?.4:1):0;if(chegou&&e.cd<=0){e.cd=d.cd;e.face=o.x>e.x?1:-1;if(d.range>60){raio(e,o,'#ff6a00',28,20);sfx('laser')}else sfx('hit');po(o.x,o.y-16,'#ffffff',3);dano(o,d.dmg*[.7,1,1.2][S.dif],e);if(e.t==='borracha'&&o.k==='b')suga(e,o);if(o.t==='capsula'&&!(S.alr>S.t)){S.alr=S.t+20;aviso(S.cap>1?'Estão atacando a Nave!':'Estão atacando a Cápsula!','capsula',()=>foco(o),1);sfx('alarm')}}}
function passoB(b,dt){const d=B[b.t];b.hit-=dt;if(!b.done)return;if(b.ev)passoEvo(b,dt);if(b.t==='atelie')return costura(b,dt);
 if(b.q.length){b.qt+=dt/U[b.q[0]].t;if(b.qt>=1){b.qt=0;const t=b.q.shift(),u=newU(t,b.x+rnd(-18,18),b.y+d.r+14);S.made++;if(b.t==='quartel'&&nv2(b)){u.vet=1;u.hp=maxhp(u)}if(t==='batedor'&&S.cap&&!S.tita){S.tita=1;if(!S.u.some(v=>v.nome==='Tita'))u.nome='Tita'}if(t==='explorador')espera1(u,b,d.r);fala(u,tx('Oi! Eu sou {0}!',u.nome));po(u.x,u.y-20,U[t].cor,8);sfx('ok')}}
 if(b.rq){const s=S.u.filter(u=>u.st==='lab'&&u.tg===b.id&&u.wk>0).length;b.rt+=dt*Math.min(3,s)/T[b.rq].t;if(b.rt>=1){const old=S.u.map(u=>u.hp/maxhp(u));S.tech[b.rq]=1;S.u.forEach((u,i)=>u.hp=old[i]*maxhp(u));aviso(tx('Pesquisa pronta: {0}',T[b.rq].n),'laboratorio');b.rq='';sfx('done')}}
 if(d.dmg){b.cd-=dt;if(b.cd<=0){const o=d.foe?perto(b,S.u,()=>1,d.range):perto(b,S.e,()=>1,d.range+(nv2(b)?55:0));if(o){b.cd=d.cd;raio(b,o,d.foe?'#ff6a00':'#ff2f8e',b.t==='torre'?64:b.t==='fabrica'?31:64);sfx('laser');dano(o,d.dmg*(b.t==='torre'&&S.tech.laser?1.4:1)*(b.t==='torre'&&nv2(b)?1.8:1)*(b.t==='fabrica'?.4+nivelF()*.2:1),0)}else b.cd=.2}}
 if(b.t==='capsula')for(const u of S.u)if(u.hp<maxhp(u)&&dist(u,b)<190)u.hp=Math.min(maxhp(u),u.hp+2.5*dt); // em casa, todo mundo se recupera
 if(b.t==='enfermaria')for(const u of S.u)if(dist(u,b)<130&&u.hp<maxhp(u))u.hp=Math.min(maxhp(u),u.hp+3*dt)}
// pegadas: só enfeite, não vão para o salvamento
const pegadas=[],pisou=new Map();
function pisa(u){const p=pisou.get(u.id);if(p&&Math.hypot(p[0]-u.x,p[1]-u.y)<13)return;pisou.set(u.id,[u.x,u.y,p?!p[2]:true]);if(p){pegadas.push({x:u.x+(p[2]?-3.5:3.5),y:u.y+(p[2]?1:-1),l:9});if(pegadas.length>420)pegadas.shift()}}
// decolagem: a tripulação embarca, a nave treme e sobe
function voa(dt){const v=S.voo,b=naveV();if(!v||!b)return;v.t+=dt;
 for(const id of v.ids.slice()){const u=by[id];if(!u||dist(u,b)<74||v.t>7){v.ids.splice(v.ids.indexOf(id),1);if(u){po(u.x,u.y-20,U[u.t].cor,8);sfx('drop');rem('u',u);S.emb.push(u)}}else if(u.st!=='move'){u.st='move';u.tx=b.x;u.ty=b.y+62}}
 if(v.ids.length)return;v.f=(v.f||0)+dt;shake=v.f<3?.35:.12;if(tick%5===0)sfx('motor');
 v.h=v.f<1.6?0:(v.f-1.6)**2*62;for(let i=0;i<2;i++)fx.push({k:'p',x:b.x+rnd(-26,26),y:b.y-v.h+rnd(0,16),c:['#ffffff','#d5dae6','#ffe45c'][i+(Math.random()*2|0)],vx:rnd(-90,90),vy:rnd(-10,40),l:.9,m:.9});
 alvoCam={x:b.x,y:b.y-60-v.h*.75};if(v.f>5.6)fimVoo()}
function passo(dt){S.t+=dt;tick++;if(S.voo)voa(dt);
 for(const u of S.u.slice())if(by[u.id])passoU(u,dt);for(const b of S.b.slice())if(by[b.id])passoB(b,dt);for(const e of S.e.slice())if(by[e.id])passoE(e,dt);if(S.over)return;
 for(const A of[S.u,S.e])for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j];if(a.mtd||b.mtd)continue;const dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)<17&&Math.abs(dy)<13){const q=Math.hypot(dx,dy)||1,m=(17-q)*2.4*dt;if(m>0){const x=q>1?dx/q:(a.id%2?1:-1),y=q>1?dy/q:.3;a.x-=x*m;a.y-=y*m;b.x+=x*m;b.y+=y*m}}}
 if(tick%15===0){ver();cuida(.5);vive(.5)}if(S.cap===2){andaBo(dt);if(tick%6===0)gelo(.2)}if(S.vv&&tick%6===0)(lado()?escuroT:valeT)(.2);if(longa())aventura(dt);if(neve2())neve(dt)
 if(tick%6===0)for(const p of S.p.slice()){const u=perto(p,S.u,()=>1,38);if(u)achar(p,u)}
 if(tick%30===0){for(const p of S.p)if(p.t==='pagina'){p.vig=vigias(p).length;p.sig=p.dica||(!p.jaula&&S.u.some(u=>dist(u,p)<(S.cap===1?(u.t==='batedor'?360:260):u.t==='batedor'?620:360)))}if(S.cap===1)papoJ();explicaObra();explicaMorte();let n=0;for(const c of naLua)n+=ex[c[0]];S.desc=n/naLua.length*100;for(const A of[S.u,S.b])for(const o of A)if(!B[o.t]?.foe||visto(o.x,o.y))viu(o.t);for(const A of[S.e,S.n])for(const o of A)if(visto(o.x,o.y))viu(o.t)}
 if(!S.won&&!S.cap&&S.next>0)S.next-=dt;if(tick%6===0){guia(.2);vigia(.2)}if(guiando()){S.meteor=Math.max(S.meteor,40)}else if(tick%15===0)pensa(.5);
 if(!S.vv&&(S.meteor-=dt)<=0){S.meteor=rnd(70,110);for(let k=0;k<30;k++){const a=rnd(0,TAU),r=rnd(180,650),x=Math.cos(a)*r,y=Math.sin(a)*r;if(livre(x,y,26,26)&&visto(x,y)){const o=neve2()?['ferro']:S.cap===2?['ferro','gelo','ferro']:S.cap?['ferro','ferro','cristal']:['ferro','gelo','cristal','ferro','helio'],seco=resv().find(r=>r!=='comida'&&r!=='lenha'&&r!=='la'&&r!=='pele'&&S.tot[r]>0&&S.res[r]<(longa()?240:40)&&!S.n.some(n=>n.t===r&&visto(n.x,n.y))),t=seco||o[Math.random()*(S.wave>2||S.cap?o.length:4)|0]; // o que acabou cai primeiro
   if(longa())S.met.push({x,y,t,l:2.2,m:2.2});else fx.push({k:'m',x,y,t,l:1.3,m:1.3});break}}}
 for(const t of lista())if(!S.seen[t]&&abre(t)&&!(S.t<S.avN)){S.seen[t]=1;S.avN=S.t+3;if(guiando())continue;sfx('done');aviso(t==='nave'?'Projeto completo! Já dá para construir a nave.':tx('Nova base liberada: {0}',B[t].n),t,()=>{sheet=1;sel=[]})}
 const m=missoes()[S.mis];if(m&&m[1]()>=m[2]){S.mis++;paga(m[4],1);sfx('done');const g=Object.keys(m[4]).map(k=>`+${m[4][k]} ${RES[k].toLowerCase()}`).join(', ');if(!guiando())aviso(tx('Missão feita! {0}',g),'explorador');if(S.cap&&S.mis>=missoes().length)fimCap()}
 // sem ninguém para trabalhar, um amigo vem de foguete
 if(!S.resg&&!S.fora&&tick%90===0&&!S.voo&&!S.u.some(u=>U[u.t].rate?.comida)&&(S.res.comida<20||pop()>=cap())&&!S.b.some(b=>b.q.length)){const c=S.b.find(b=>b.t==='capsula');S.resg={t:0,x:c.x+118,y:c.y+64};sfx('ok');aviso('Um amigo viu o nosso sinal e está vindo de foguete ajudar!','explorador',()=>S.resg&&foco(S.resg))}
 if(S.resg){const r=S.resg,a=r.t;r.t+=dt;if(a<3&&r.t>=3){sfx('boom');for(let i=0;i<6;i++)po(r.x+rnd(-24,24),r.y+6,'#e9e2d0',5);const u=newU('explorador',r.x-34,r.y+10);u.fica=u.nasc=1;fala(u,tx('Oi! Eu sou {0}!',u.nome))}if(r.t>7.5)S.resg=null}}
