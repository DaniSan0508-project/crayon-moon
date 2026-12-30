/* ---------- Gelo Azul: pouso forçado, lã, montanhas e nevasca. Aqui não há inimigos: o desafio é o frio ---------- */
// bichos: o que cada um dá, quanto, em quanto tempo volta e quantos amigos precisam chegar para ele não fugir
const ESP={lanudo:{da:'la',n:12,cr:70,t:2.6,junta:2,susto:105,v:92,oi:'Bééé!',diz:['Bééé!','Que friozinho!','Ficou estiloso!']},
 lobinho:{da:'comida',n:14,cr:48,t:1.3,junta:9,susto:64,v:84,oi:'Auuu!',diz:['Auuu!','Au au!','Pega, é sua!']},
 foca:{da:'comida',n:30,cr:75,t:2.4,junta:0,susto:0,v:0,oi:'Ônc ônc!',diz:['Ônc ônc!','Um peixinho!']},
 ursao:{da:'pele',n:2,cr:60,t:3,junta:0,susto:0,v:0,oi:'Hmmm...',diz:['Cuidado com a barriga!','Faz cócegas!']}},
 PREDIOS_N=['fogueira','casinha','atelie','deposito','quartel','enfermaria','mina'],ROUPAS={roupa:{la:10},casaco:{la:10,pele:1}},CUSTO_R=ROUPAS.roupa,CUSTO_B={la:40,lenha:60,ferro:30};
const vestido=u=>!!(neve2()&&(u.roupa||u.t==='borrachinha')),gente=()=>S.u.filter(u=>u.t!=='borrachinha'&&u.t!=='batedor'),vestidos=()=>gente().filter(u=>u.roupa).length,escala=u=>u.roupa>1||!!u.firme;
const comCasaco=()=>S.u.filter(escala);
// a roupinha de lã não basta: o aviso diz isso e, se alguém já tem casaco, um toque nele escolhe essa turma
const friaLa=u=>{sfx('no');if(u)fala(u,'Brrr! Lá em cima é frio demais!',2.8);const q=comCasaco();q.length?aviso('Eles não têm casaco de pele. Toque aqui para escolher quem tem.','casaco',()=>{sel=comCasaco();sheet=0;if(sel[0])foco(sel[0]);dock()},1):aviso('Só com casaco de pele dá para subir. Roupinha de lã não basta.','casaco',null,1)};
// num grupo misturado sobe só quem pode, e os outros ficam onde estão
const soComCasaco=us=>{const q=us.filter(escala);if(!q.length){friaLa(us[0]);return null}if(q.length<us.length)aviso(tx('Só quem tem casaco de pele sobe: {0} de {1}',q.length,us.length),'casaco');return q};
// só enfrenta quem quer: o urso dorme escondido e não entra na lista de máquinas
Object.defineProperty(E,'urso',{value:{hp:400,sp:60,dmg:10,range:40,cd:1.4}});
const passoN=u=>(alt(u.x,u.y)?.5:1)*(S.nev>0||S.fin?.78:1);

function mundoNeve(){const a=rnd(0,TAU),em=(q,r)=>[Math.cos(q)*r,Math.sin(q)*r];S.res={comida:60,ferro:0,gelo:0,cristal:0,helio:0,lenha:0,la:0,pele:0};S.tot={...S.res,comida:0};S.guia=99;S.avisou=1;S.g3=[];S.pe=[];S.fg=0;S.ras=[];S.bur=[];S.gd={};S.w=[];S.limpo=1;S.iaFim=1;S.ia=null;S.pn=0;S.prN=210;newB('capsula',0,0);
 const aL=a+2.1,[lx,ly]=em(aL,1180),lr=430,li=190,aM=a+4.2,[x1,y1]=em(a,620),[x3,y3]=em(aM,1440),[xa,ya]=em(a+3.15,980),[xb,yb]=em(a+5.35,1240);
 // montanhas: r é o pé, p o topo plano e h a altura
 S.mt=[{x:x3,y:y3,r:330,p:95,h:300},{x:xa,y:ya,r:230,p:62,h:210},{x:xb,y:yb,r:250,p:66,h:230}];
 S.lago={x:lx,y:ly,r:lr,ri:li,st:0,tr:[]};{const a0=Math.atan2(-ly,-lx)+1.25,n=10;for(let i=0;i<=n;i++){const t=i/n,r=lr+26-(lr+62-li)*t,q=a0+Math.sin(t*Math.PI)*.42;S.lago.tr.push([lx+Math.cos(q)*r,ly+Math.sin(q)*r])}}
 const gig=(x,y,pr)=>{const b=newB('gigante',x,y);b.le=0;b.pr=pr;b.aceso=0;S.g3.push(b.id);return b};gig(x1,y1,80);gig(lx,ly,120);gig(x3,y3,110);
 // quem embarcou desce com o mesmo nome e a mesma profissão; exploradores completam a turma
 const T=(PR.trip||[]).map((t,i)=>[t,PR.nom?.[i]]).filter(([t])=>U[t]&&!/piloto|fazendeiro|cientista|borrachinha/.test(t)).slice(0,4);if(!T.some(q=>q[0]==='batedor'))T.push(['batedor',T.some(q=>q[1]==='Tita')?undefined:'Tita']);while(T.filter(q=>q[0]==='explorador').length<(T.length>4?2:3))T.push(['explorador']);
 const NI=T.find(q=>q[1]==='Nina'&&q[0]==='explorador')||T.find(q=>q[0]==='explorador'&&!q[1])||T.find(q=>q[0]==='explorador');T.forEach((q,i)=>{const w=.5+i*.45,u=newU(q[0],Math.cos(w)*78,Math.sin(w)*72+14);if(q[1])u.nome=q[1];if(q===NI){u.nome='Nina';S.nina=u.id}});
 const spot=(t,r0,r1,n,amt,cx2=0,cy2=0,a0)=>{for(let i=0;i<n;i++)for(let k=0;k<60;k++){const an=a0!==undefined&&i===0?a0:rnd(0,TAU),r=rnd(r0,r1),x=cx2+Math.cos(an)*r,y=cy2+Math.sin(an)*r;if(livre(x,y,26,24)){newN(t,x,y,Math.round(amt*rnd(.8,1.2)));break}}};
 spot('lenha',150,185,1,90,0,0,a+.5);spot('lenha',165,270,5,90);spot('ferro',230,330,2,130);
 spot('lenha',115,220,6,90,x1,y1);spot('lenha',lr+15,lr+80,8,90,lx,ly);spot('lenha',345,430,8,110,x3,y3);
 // pegadinhas misteriosas: perto de casa e na beira do lago, onde mostram o caminho firme
 const T0=S.lago.tr[0],P1=em(aL-.6,470),pe=(x,y,i)=>{for(let k=0;k<90;k++){const q=k*.5,X=x+Math.cos(q)*k*3,Y=y+Math.sin(q)*k*3;if(livre(X,Y,20,8)){add('p',{k:'p',t:'pegada',x:X,y:Y,i});return[X,Y]}}add('p',{k:'p',t:'pegada',x,y,i});return[x,y]};
 const T1=[lx+(T0[0]-lx)*1.1,ly+(T0[1]-ly)*1.1],A=[pe(...P1,0),pe(...T1,1)];S.bo={x:0,y:0,i:0,v:0,A,some:1};
 for(const[p,q]of[[A[0],A[1]],...S.lago.tr.slice(1).map((q,i)=>[S.lago.tr[i],q])]){const n=Math.hypot(q[0]-p[0],q[1]-p[1])/17|0;for(let i=0;i<n;i++){const t=i/n;S.ras.push([Math.round(p[0]+(q[0]-p[0])*t+Math.sin(i*.35)*6),Math.round(p[1]+(q[1]-p[1])*t+Math.cos(i*.3)*5),i])}}
 const preso=(t,c,r0,r1,ex2={})=>{for(let k=0;k<80;k++){const q=rnd(0,TAU),r=rnd(r0,r1),x=c.x+Math.cos(q)*r,y=c.y+Math.sin(q)*r;if(livre(x,y,30,22))return add('p',{k:'p',t,x,y,gelo:1,...ex2})}},G=gigs(),C0={x:0,y:0};
 for(let i=0;i<2;i++)preso('bau',G[0],150,260);preso('mirante',G[0],150,240);for(let i=0;i<3;i++)preso('bau',G[1],lr+25,lr+130);
 // no alto das montanhas menores, uma página e um baú com a melhor vista do planeta
 const topo=(m,t,dx,dy,o={})=>add('p',{k:'p',t,x:m.x+dx,y:m.y+dy,...o}),[M0,M1,M2]=S.mt;topo(M1,'pagina',0,0);topo(M1,'mirante',-34,10);topo(M2,'mirante',36,-8);topo(M2,'bau',-36,8);
 preso('pagina',C0,1450,1850);for(let i=0;i<3;i++)preso('bau',C0,800+i*300,1000+i*330);
 preso('pagina',C0,900,1150);rastros([[0],[2,1]]);for(let i=0;i<6;i++)preso('bau',C0,650+i*130,900+i*170);
 poeUrso();poeRochas();
 // rebanhos de lanudos, lobinhos e focas
 for(const[q,r,n]of[[a+.75,430,4],[a+5.6,700,4],[a+2.9,1450,5],[a+1.2,1550,5],[a+4.9,1750,4]]){let[x,y]=em(q,r);for(let k=0;k<50&&!livre(x,y,60,10);k++)[x,y]=em(q+rnd(-.4,.4),r+rnd(-120,120));for(let i=0;i<n;i++)add('w',{k:'w',x:x+rnd(-60,60),y:y+rnd(-45,45),hx:x,hy:y,b:'lanudo',la:1,can:3,face:i%2?1:-1,an:rnd(0,9)})}
 poeComida(a);
 spot('lenha',330,1000,18,110);spot('lenha',1000,1960,24,120);spot('ferro',360,1000,8,200);spot('ferro',1000,1950,12,230);
 for(let i=0;i<8;i++)poi('bau',330+i*140,560+i*170);poi('mirante',1300,1600,0,a+2.6);cam={x:0,y:-10,z:zIni()};ver();revela(x1,y1,130);zeraCor()}

/* montanhas: só entra quem está vestido e quer subir; os outros dão a volta */
function rodeia(u,ox,oy,tx,ty,dx,dy,d,m){for(const q of S.mt){const R0=q.r+4,a=Math.hypot(u.x-q.x,u.y-q.y);if(a>=R0||Math.hypot(ox-q.x,oy-q.y)<R0-6)continue;const quer=Math.hypot(tx-q.x,ty-q.y)<q.r;if(quer&&u.k==='u'&&escala(u))continue;const nx=(u.x-q.x)/(a||1),ny=(u.y-q.y)/(a||1);u.x=q.x+nx*R0;u.y=q.y+ny*R0;if(quer){if(u.k==='u'&&!(u.avF>S.t)){u.avF=S.t+9;fala(u,'Brrr! Lá em cima é frio demais!',2.6);if(u.st==='move')u.st='idle'}continue}let s=-ny*dx+nx*dy;s=Math.abs(s)<d*.05?(u.id%2?1:-1):Math.sign(s);u.x+=-ny*s*m;u.y+=nx*s*m;const b=Math.hypot(u.x-q.x,u.y-q.y);if(b<R0){u.x=q.x+(u.x-q.x)/b*R0;u.y=q.y+(u.y-q.y)/b*R0}}}
// ponto do mapa que aparece debaixo do dedo, contando a altura
function terra(w){for(const m of[...S.mt].sort((a,b)=>b.y-a.y)){if(Math.abs(w.x-m.x)>m.r||w.y>m.y+m.r||w.y<m.y-m.h-m.p)continue;let b=null,q=9;for(let y=m.y+m.r;y>=m.y-m.p;y-=3){const e=Math.abs(y-alt(w.x,y)-w.y);if(e<q){q=e;b=y}}if(b!==null&&alt(w.x,b)>0)return{x:w.x,y:b}}return w}

const poeW=(b,x,y,hx=x,hy=y,i=0)=>add('w',{k:'w',b,x,y,hx,hy,la:1,can:3,face:i%2?1:-1,an:rnd(0,9)});
// comida aqui vem dos bichos: lobinhos farejam cenouras debaixo da neve, e focas dividem peixe na beira do lago
function poeComida(a){for(const[q,r,n]of[[a+3.9,340,5],[a+1.5,820,5],[a+4.7,1150,5],[a+.3,1500,6],[a+2.4,1820,6]]){let x,y;for(let k=0;k<80;k++){const w=q+rnd(-.5,.5)*(1+k/40),d=r+rnd(-60,60);x=Math.cos(w)*d;y=Math.sin(w)*d;if(livre(x,y,50,8))break}for(let i=0;i<n;i++)poeW('lobinho',x+rnd(-55,55),y+rnd(-40,40),x,y,i)}
 const l=S.lago,q0=Math.atan2(-l.y,-l.x);for(let i=0;i<6;i++){const q=q0+Math.PI+(i-2.5)*.36,d=l.r+34+i%2*22;poeW('foca',l.x+Math.cos(q)*d,l.y+Math.sin(q)*d,undefined,undefined,i)}}
// só existe um urso, dormindo entre árvores atrás da montanha maior
function poeUrso(){const m=S.mt[0],q=Math.atan2(m.y,m.x),d=Math.hypot(m.x,m.y)+m.r+110;let x,y;for(let k=0;k<80;k++){const w=q+rnd(-.05,.05)*(1+k/8);x=Math.cos(w)*Math.min(d,R-150);y=Math.sin(w)*Math.min(d,R-150);if(livre(x,y,60,8))break}const e=nasceE('urso',{x,y});e.x=e.hx=x;e.y=e.hy=y;e.zz=1;e.hp=e.mh=E.urso.hp*[.75,1,1.25][S.dif];for(let i=0;i<9;i++){const w=i/9*TAU+.3,X=x+Math.cos(w)*rnd(125,150),Y=y+Math.sin(w)*rnd(100,125);if(i!==4&&Math.hypot(X,Y)<R-50)newN('lenha',X,Y,110)}}
// cansou de brigar: tira o casacão, entrega e vira amigo. O pelo dele cresce de novo
function vencido(o){rem('e',o);S.res.pele+=4;S.tot.pele+=4;S.urso=S.t;const w=poeW('ursao',o.x,o.y);w.la=0;w.cr=S.t+60;for(let i=0;i<5;i++)po(o.x+rnd(-24,24),o.y-i*13,'#8a5a36',9);txt(o.x,o.y-80,'+4 '+RES.pele.toLowerCase(),INK);sfx('done');foco(o);for(const u of S.u)if(u.st==='attack')setU(u,'idle');fala(w,'Tá bom, tá bom! Fiquem com o meu casaco!',4.5);voaItem('pele',o.x,o.y-50);aviso(tx('Pele de urso guardada: +{0}. Já dá para fazer casacos no Ateliê!',4),'pele',()=>foco(w))}
// ninguém enfrenta o urso com frio: só vai quem está vestido
function vaoUrso(us){const q=us.filter(vestido);if(!q.length){sfx('no');fala(us[0],'Brrr! Assim não dá para lutar!',2.8);aviso('Vista os soldados no Ateliê antes de enfrentar o urso.','roupa',()=>{const a=S.b.find(b=>b.t==='atelie'&&b.done);if(a){sheet=0;sel=[a];foco(a);dock()}},1);return q}if(q.length<us.length)aviso(tx('Só quem tem roupinha enfrenta o urso: {0} de {1}',q.length,us.length),'roupa');return q}
// na primeira queda para o urso, a Nina avisa uma vez só que falta gente
function ursoForte(){if(S.avUrso)return;S.avUrso=S.avMorte=1;depois(1,()=>{if(S.urso)return;dialogo([{t:'Esse urso é forte demais para nós! Precisamos de mais exploradores e de soldados do Quartel.',img:'urso',cara:'ninaT'}])})}
// partidas começadas na primeira versão da neve
const completaNeve=()=>{poeRochas();const b=gigs()[2];if(b&&!b.aceso&&b.pr>110){b.pr=110;b.le=Math.min(b.le,109)}};
function mudaNeve(){S.neve=2;S.n=S.n.filter(n=>n.t!=='fruta'||(delete by[n.id],0));for(const p of S.p.slice())if(p.muro){delete p.muro;p.gelo=1}else if(p.t==='pegada'&&p.i>1)rem('p',p);if(S.bo)S.bo.some=1;for(const w of S.w)w.b??='lanudo';for(const u of S.u){if(u.t==='fazendeiro')u.t='explorador';if(alt(u.x,u.y)&&u.t!=='borrachinha')u.roupa=2}
 poeUrso();poeComida(Math.atan2(gigs()[0].y,gigs()[0].x));if(S.venceu&&!S.adot)chegaBo();let i=0;while(MISSOES_N[i]&&MISSOES_N[i][1]()>=MISSOES_N[i][2])i++;S.mis=S.voou?MISSOES_N.length:i}

/* lanudos: fogem de quem chega sozinho; com dois por perto, ficam cercados. Tosar não machuca, e a lã cresce de novo */
function passoW(o,dt){const d=ESP[o.b];o.mv=(o.mv||0)-dt;o.preso=(o.preso||0)-dt;if(!o.la&&S.t>o.cr){o.la=1;o.can=3;po(o.x,o.y-20,'#fff',8)}if(o.preso>0)return;
 if((tick+o.id)%6===0){o.medo=0;o.fuja=null;if(o.la&&d.junta){const P=S.u.filter(u=>u.t!=='borrachinha'&&dist(u,o)<150),c=perto(o,P,()=>1,d.susto);if(c){if(P.filter(u=>U[u.t].build||u.st==='tosa').length>=d.junta||o.can<=0)o.medo=1;else o.fuja=[c.x,c.y]}}}
 if(o.can<=0){o.des=(o.des||0)+dt;if(o.des>7){o.can=3;o.des=0}}
 const vai=(x,y,v)=>{const ox=o.x,oy=o.y;anda(o,x,y,4,dt,v,0);if(noLago(o.x,o.y)||Math.hypot(o.x,o.y)>R-60){o.x=ox;o.y=oy;o.tx=undefined}};
 if(o.medo)return;if(o.fuja){o.can-=dt;const q=Math.hypot(o.x-o.fuja[0],o.y-o.fuja[1])||1;vai(o.x+(o.x-o.fuja[0])/q*90,o.y+(o.y-o.fuja[1])/q*90,d.v);return}
 if(o.b==='ursao'&&passeiaUrso(o,dt))return;if(o.b==='foca'||(o.b==='ursao'&&S.fin))return;const L=o.b==='lobinho'?60:110;
 if(o.tx===undefined){if(Math.random()<dt*.35){o.tx=o.hx+rnd(-L,L);o.ty=o.hy+rnd(-L*.7,L*.7)}}else if(Math.hypot(o.tx-o.x,o.ty-o.y)<8||(o.te=(o.te||0)+dt)>9){o.tx=undefined;o.te=0}else vai(o.tx,o.ty,24)}
function mandaTosa(us,w){const q=us.filter(u=>U[u.t].rate?.lenha||U[u.t].build),da=ESP[w.b].da;if(!q.length){sfx('no');aviso('Quem está selecionado não sabe cuidar de bichos',w.b,null,1);return}q.forEach((u,i)=>{setU(u,'tosa',(i?perto(w,S.w,x=>x.b===w.b&&x.la&&dist(x,w)<260&&(w.b!=='lanudo'||i%2===0),260)||w:w).id);u.bic=w.b;u.cr=da;u.carry=0;u.hv=0});sel=[];sfx('ok');return dock()}
// tosar, ganhar cenoura ou ganhar peixe: o bicho nunca se machuca, e depois tem mais
function tosar(u,o,dt,sp){const b=u.bic||='lanudo',d=ESP[b];u.cr=d.da;if(!o||!o.la){const n=perto(u,S.w,w=>w.b===b&&w.la&&visto(w.x,w.y),620);if(n){u.tg=n.id;u.tos=0;return}const r=perto(u,S.w,w=>w.b===b&&visto(w.x,w.y),620);if(!r)setU(u,'idle');else if(dist(u,r)>80)anda(u,r.x,r.y,70,dt,sp,0);return}
 if(dist(u,o)>36){anda(u,o.x,o.y,30,dt,sp*(o.fuja?1.12:1),0);u.tos=0;return}u.wk=.2;u.face=o.x>u.x?1:-1;o.preso=.4;u.tos=(u.tos||0)+dt;if(Math.random()<dt*4)po(o.x+rnd(-14,14),o.y-22,b==='ursao'?'#8a5a36':'#fffaf0',3);if(u.tos>d.t){u.tos=0;o.la=0;o.cr=S.t+d.cr;S.bic=(S.bic||0)+1;u.n=d.n;u.hv=1;u.st='ret';sfx('drop');if(Math.random()<.5)fala(o,um(d.diz),2)}}

/* ateliê: a roupinha tira o frio; só o casaco de pele aguenta o alto da montanha. O que fica pronto é guardado na base, e quem joga escolhe quem veste */
const gua=()=>S.gua??={roupa:0,casaco:0},guarda1=t=>neve2()?gua()[t]:0,falta9=(u,t)=>!u.gel&&!/batedor|borrachinha/.test(u.t)&&u.st!=='veste'&&(t==='casaco'?!(u.roupa>1):!u.roupa);
function mandaVestir(us,t){const L=us.filter(u=>falta9(u,t)).sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y)).slice(0,guarda1(t)-S.u.filter(u=>u.st==='veste'&&u.vs.t===t).length);if(!L.length){sfx('no');return 0}
 for(const u of L){const j=/gather|ret|tosa/.test(u.st)?{t:u.bic?'tosa':'gather',tg:u.tg,cr:u.cr,bic:u.bic}:null,v={t,j,b:u.st==='build'?u.tg:0,f:u.fica,x:u.x,y:u.y};setU(u,'veste',0);u.vs=v}fala(L[0],t==='casaco'?'Vou buscar o meu casaco!':'Vou buscar a minha roupinha!',2.4);sfx('ok');return L.length}
function vesteU(u,dt,sp){const v=u.vs,h=perto(u,S.b,b=>b.done&&(b.t==='atelie'||b.t==='capsula'));if(!v||!h)return setU(u,'idle');if(!anda(u,h.x,h.y,B[h.t].r+14,dt,sp,h.id))return;if(guarda1(v.t)>0){gua()[v.t]--;poeRoupa(u,v.t)}
 u.vs=null;if(v.b&&by[v.b]&&!by[v.b].done)return setU(u,'build',v.b);if(v.j){u.job=v.j;return volta1(u)}setU(u,'idle');if(v.f){u.fica=1;if(Math.hypot(v.x-u.x,v.y-u.y)>40){setU(u,'move',0,8);u.tx=v.x;u.ty=v.y}}}
function poeRoupa(u,t){if(t==='casaco'&&u.roupa===1)gua().roupa++;u.roupa=t==='casaco'?2:1;u.fr=0;po(u.x,u.y-30,'#ffe45c',10);sfx('done');fala(u,um(t==='casaco'?['Agora eu subo até montanha!','Virei um ursinho!']:['Que quentinho!','Olha o meu gorro!']),2.8);dk=''}
// casaco guardado não ajuda na grande nevasca: antes dela, a turma veste o que faltar para completar três
function vesteTurma(){let n=3-gente().filter(escala).length;const L=gente().filter(u=>!(u.roupa>1)).sort((a,b)=>(a.gel||0)-(b.gel||0)||Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y));while(n-->0&&guarda1('casaco')>0&&L.length){const u=L.shift();gua().casaco--;if(u.gel)u.gel=0;poeRoupa(u,'casaco')}}
const semR=t=>gente().filter(u=>t==='casaco'?!(u.roupa>1):!u.roupa),casacos=()=>gente().filter(u=>u.roupa>1).length;
const painelAtelie=s=>`<div class="cards">${[['roupa','Roupinha de lã','Tira o frio, mas não serve para escalar.'],['casaco','Casaco de pele','O único que serve para subir montanhas.']].map(([t,n,d])=>`<button class="card paper mk" data-a="${t}">${im(t,'p')}<b>${tx(n)}</b>${custo(ROUPAS[t])}<span>${tx(d)}</span></button>`).join('')}<button class="q paper" style="flex:none" data-a="unq"><span id="ql"></span><span class="bar"><u id="qp" style="background:#3b8fd9"></u></span></button></div><p style="margin:5px 2px 0;font-size:16px;line-height:1.15">${tx('Guardadas na base: {0} de lã e {1} de pele. Vestidos: {2} de {3}.',guarda1('roupa'),guarda1('casaco'),vestidos(),gente().length)}</p>${['casaco','roupa'].some(t=>guarda1(t)&&gente().some(u=>falta9(u,t)))?`<button class="big paper" style="width:100%;margin-top:7px" data-a="chamaV">${im('roupa')}${tx('Chamar quem está sem roupa')}</button>`:''}`;
function chamaVestir(b){const v=(t,f)=>{const q=S.u.filter(u=>falta9(u,t)),L=[...q.filter(f),...q.filter(u=>!f(u))].slice(0,guarda1(t));return L.length?mandaVestir(L,t):0};if(!(v('casaco',u=>U[u.t].rate?.lenha)+v('roupa',u=>U[u.t].war)))sfx('no')}
function encomenda(s,t='roupa'){if(s.q.filter(q=>q===t).length+guarda1(t)>=semR(t).length){sfx('no');return aviso(guarda1(t)?'Já tem roupa guardada para todo mundo. Falta vestir!':'Todo mundo já está vestido!',t)}if(!pode(ROUPAS[t])){sfx('no');return aviso(ROUPAS[t].pele>S.res.pele?'Falta pele. Ela é conseguida através de um urso.':'Falta material para costurar',t,null,1)}if(s.q.length>5)return sfx('no');paga(ROUPAS[t]);s.q.push(t);sfx('ok')}
function costura(b,dt){if(!b.q.length)return;b.qt+=dt/6;if(b.qt<1)return;b.qt=0;const t=b.q.shift();gua()[t]++;if(t==='casaco')S.cas=(S.cas||0)+1;po(b.x,b.y-40,'#ffe45c',10);sfx('done');dk='';aviso(t==='casaco'?'Casaco de pele guardado na base! Escolha um amigo e toque em Vestir casaco.':'Roupinha guardada na base! Escolha um amigo e toque em Vestir roupinha.',t,()=>{const u=perto(b,S.u.filter(u=>falta9(u,t)),()=>1);if(u){sheet=0;sel=[u];foco(u);dock()}})}

/* páginas e blindagem */
const TX_PN=['Dia 15. Uma tempestade me derrubou aqui. O gelo congela até motor quente, mas não gruda na lã! Forrei a nave por fora, igual a um casaco.','Dia 18. As Borrachas não descem aqui: o frio deixa elas duras e quebradiças. Esquentei pedras nas três fogueiras e guardei no casco.','Dia 21. Decolei cedo demais e caí de novo. O segredo é aguentar a maior nevasca. Depois, sigo a pista até o Vale dos Cristais!'],
 AP_N=['Casaco de lã: cobre a nave por fora.','Pedras quentes: precisamos das três fogueiras acesas.','Paciência: só dá para decolar depois da grande nevasca.'];
const folhaN=i=>`<div class="folha paper"><img src="${IM['pn'+i]}" alt=""><p>${tx(TX_PN[i])}</p><i class="assina">Beto</i></div>`;
function paginaN(n){PR.pn=Math.max(PR.pn||0,n);guardaPR();momento('gelo1');sfx('done');dk='';pop1(`<h2>${tx('Página do Beto no gelo: {0} de 3',n)}</h2>${folhaN(n-1)}<p class="prox"><b>${tx('O que aprendemos')}</b>${tx(AP_N[n-1])}</p><button class="go paper" data-m="ok">${tx('Guardar no caderno')}</button>`)}
const temBo=()=>S.u.some(u=>u.t==='borrachinha'),estadoN=()=>[S.pn,S.blind?1:0,temBo(),S.fg,S.venceu?1:0,!!S.fin,vestidos(),casacos(),S.res.pele,guarda1('roupa'),guarda1('casaco'),S.u.filter(u=>u.st==='veste').length].join();
function painelNave(){if(S.venceu&&!S.adot)return`<p class="nota" style="margin:0 2px 8px;font-size:17px">${tx('Tem alguém preso no gelo aqui perto. Não dá para ir embora assim!')}</p>`;if(S.venceu)return`<button class="big red paper" style="width:100%;margin-bottom:8px" data-a="tripula">${im('nave3')}${tx('Escolher tripulação')}</button>`;if(S.blind)return`<p class="nota" style="margin:0 2px 8px;font-size:17px">${tx('A nave está blindada! Falta o tempo abrir para decolar.')}</p><button class="big red paper" style="width:100%;margin-bottom:8px" data-a="abriga">${im('capsula')}${tx('Abrigar quem não tem casaco')}</button>`;
 const L=[[tx('Páginas do gelo: {0} de 3',S.pn),S.pn>2],[tx('Fogueiras gigantes: {0} de 3',S.fg),S.fg>2],[tx('Casacos de pele: {0} de 3',Math.min(3,casacos()+guarda1('casaco'))),casacos()+guarda1('casaco')>2]],ok=L.every(q=>q[1]);return ok?`<button class="train paper" style="width:100%;margin-bottom:8px" data-a="blinda">${im('la','p')}<span><b style="font-size:21px">${tx('Blindar a nave')}</b>${custo(CUSTO_B)}</span></button>`:`<p class="nota" style="margin:0 2px 8px;font-size:17px"><b>${tx('Para blindar a nave:')}</b> ${L.map(q=>(q[1]?'✓ ':'')+q[0]).join(' · ')}</p>`}
function blinda(){if(!pode(CUSTO_B)){sfx('no');return aviso('Falta material para blindar a nave','la',null,1)}paga(CUSTO_B);S.blind=S.t;sel=[];dk='';shake=.2;for(let i=0;i<5;i++)po(rnd(-30,30),-30-i*14,'#fffaf0',9);sfx('done');foco({x:0,y:-20});S.prF=75;dialogo([{t:'Conseguimos! A nave tem casaco de lã por fora e pedras quentes por dentro.',img:'la'},{t:'Mas olha o céu... Vem aí a maior nevasca de todas! Cada fogueira gigante precisa de um amigo de casaco de pele cuidando do fogo.',img:'gigante',cara:'ninaT'},{t:'As fogueiras pequenas vão apagar, e quem estiver sem casaco vai congelar lá fora. Abrigue a turma na nave ou nas casinhas!',img:'casinha',cara:'ninaT'}])}
function podeN(){if(!neve2()||(S.venceu&&S.adot))return true;sfx('no');aviso('A nave ainda não pode decolar','nave3',null,1);return false}

/* a Borrachinha: só aparece no fim, congelada, depois da grande nevasca */
const TX_PEN=['Pegadinhas pequenas, e um sol desenhado na neve. Nenhum de nós fez isso... Quem será?','As pegadas atravessam o lago por um caminho de gelo firme. Agora a gente sabe por onde passar!'];
function achaPeN(p){S.pe[p.i]=1;sfx('done');if(p.i===1&&!S.lago.st){S.lago.st=1;S.bur=[]}foco(p);dialogo([{t:TX_PEN[p.i],img:'pegada'}])}
const presaBo=()=>S.p.find(p=>p.t==='borrachinha');
function chegaBo(){if(S.adot||presaBo())return;let x=0,y=230;for(let k=0;k<160;k++){const q=1.2+k*.7,r=215+k*1.6;x=Math.cos(q)*r;y=Math.sin(q)*r;if(livre(x,y,34,14)&&!S.b.some(b=>b.t==='fogueira'&&Math.hypot(b.x-x,b.y-y)<165))break}add('p',{k:'p',t:'borrachinha',x,y,gelo:1});revela(x,y,150);dk=''}
function acolhe(dt){const b=presaBo();if(!b)return;if(!S.gd.bo){if(dlg||S.t<S.venceu+4)return;S.gd.bo=1;foco(b);return dialogo([{t:'Esperem! A nevasca trouxe um bloco de gelo... e tem alguém bem pequenininho lá dentro!',img:'borrachinha',cara:'ninaT'}])}
 const u=perto(b,S.u,u=>u.t!=='batedor',120);if(!u)return;const calor=S.b.some(f=>f.t==='fogueira'&&f.done&&dist(f,b)<150);if(!calor||S.res.la<10){if(!(S.avBo>S.t)){S.avBo=S.t+25;aviso(calor?'Ela precisa de um cachecol: junte 10 de lã.':'Ela está congelada! Acenda uma fogueira bem pertinho.','borrachinha',()=>foco(b),1)}return}
 if((b.der=(b.der||0)+dt)<4){if(Math.random()<.3)po(b.x+rnd(-14,14),b.y-rnd(4,30),'#bfeaff',3);return}
 paga({la:10});rem('p',b);S.adot=S.t;const n=newU('borrachinha',b.x,b.y);n.nome='Borrachinha';for(let i=0;i<4;i++)fx.push({k:'h',x:b.x+rnd(-16,16),y:b.y-40-i*8,l:1+i*.2,m:1.2});sfx('done');dk='';foco(n);dialogo([{t:'É uma borrachinha! Ficou para trás quando todos foram embora, e eram dela aquelas pegadinhas...',img:'borrachinha'},{t:'Ela não quer apagar ninguém, só quer um lar. Agora ela é da turma! Podemos decolar.',img:'nave3'}],()=>{sel=[S.b[0]];foco(S.b[0]);dock()});salvar()}

/* a grande nevasca: ninguém busca lenha. Um amigo de casaco de pele em cada fogueira gigante mantém o fogo aceso */
const turno=()=>neve2()&&!!S.blind&&!S.venceu,cuidando=b=>S.u.filter(u=>u.st==='cuida'&&u.tg===b.id&&u.sen),abrigado=u=>pertoUrso(u)||S.b.some(b=>b.done&&(b.t==='capsula'?dist(b,u)<150:b.t==='casinha'&&dist(b,u)<85));
function cuidaF(u,o,dt,sp){if(!o||!turno())return setU(u,'idle');const q=u.id*1.9;if(!anda(u,o.x+Math.cos(q)*66,o.y+10+Math.abs(Math.sin(q))*26,7,dt,sp,o.id)){u.sen=0;return}u.sen=1;u.wk=.2;u.face=o.x>u.x?1:-1;if(Math.random()<dt*2)po(o.x+rnd(-20,20),o.y-40,'#ffb52e',2)}
function mandaCuida(us,b){const q=us.filter(u=>escala(u)&&u.t!=='batedor');if(!q.length){sfx('no');aviso('Só quem tem casaco de pele aguenta cuidar do fogo na nevasca.','casaco',()=>{sel=comCasaco();sheet=0;if(sel[0])foco(sel[0]);dock()},1);return false}q.forEach(u=>{u.hv=0;setU(u,'cuida',b.id);u.sen=0});fala(q[0],'Pode deixar, eu cuido do fogo!',2.8);sfx('ok');return true}
const chamaCuida=b=>{const u=perto(b,comCasaco(),u=>u.st!=='cuida'&&!u.gel);mandaCuida(u?[u]:[],b)};
// a nevasca nunca congela todo mundo: se faltar casaco, os mais corajosos (a Nina primeiro) aguentam até completar três
function corajosos(){const G=gente(),n=Math.min(3,G.length)-G.filter(u=>escala(u)).length;if(n<1)return;const L=G.filter(u=>!escala(u)).sort((a,b)=>(b.id===S.nina)-(a.id===S.nina)||(a.gel||0)-(b.gel||0)||!!U[a.t].war-!!U[b.t].war).slice(0,n);for(const u of L){u.firme=1;u.exp=0;if(u.gel){u.gel=0;po(u.x,u.y-16,'#bfeaff',12)}fala(u,'Eu aguento o frio!',3)}aviso(tx('Faltam casacos de pele! Vão enfrentar o frio mesmo assim: {0}',L.map(u=>u.nome).join(', ')),L[0].t,()=>{sel=L.filter(u=>by[u.id]);if(sel[0])foco(sel[0]);dock()})}
// resgate: quem aguenta o frio esfrega o gelo, o amigo corre para o abrigo, e quem cuidava de uma fogueira volta para ela
function mandaSalva(us,a){const q=us.filter(u=>aguenta(u)&&!u.gel&&!/batedor|borrachinha/.test(u.t)).sort((x,y)=>dist(x,a)-dist(y,a));if(!q.length){sfx('no');aviso('Só quem aguenta o frio consegue descongelar um amigo.','casaco',()=>{sel=comCasaco();sheet=0;if(sel[0])foco(sel[0]);dock()},1);return false}
 const G=S.u.filter(u=>u.gel).sort((x,y)=>dist(x,a)-dist(y,a));q.forEach((u,i)=>{const f=u.st==='cuida'?u.tg:u.st==='salva'?u.fogo:0;u.hv=0;setU(u,'salva',G[i%G.length].id);u.fogo=f;u.der=0});fala(q[0],'Aguenta firme, estou indo!',2.8);sfx('ok');return true}
const chamaSalva=a=>{const L=S.u.filter(u=>aguenta(u)&&!/batedor|borrachinha/.test(u.t)&&!u.gel&&u.st!=='salva'),u=perto(a,L.filter(u=>u.st!=='cuida'),()=>1)||perto(a,L,()=>1);mandaSalva(u?[u]:[],a)};
function salvaA(u,o,dt,sp){if(!o||!o.gel){const f=by[u.fogo];u.fogo=0;if(f&&turno()){setU(u,'cuida',f.id);u.sen=0}else{setU(u,'idle');u.fica=1}return}
 if(dist(u,o)>30){anda(u,o.x,o.y,26,dt,sp,0);return}u.wk=.2;u.face=o.x>u.x?1:-1;if(Math.random()<dt*8)po(o.x+rnd(-14,14),o.y-rnd(4,34),'#bfeaff',3);if((u.der=(u.der||0)+dt)<3)return;
 u.der=0;o.gel=0;S.amg=(S.amg||0)+1;o.exp=0;o.calor=S.t+75;po(o.x,o.y-16,'#bfeaff',14);sfx('done');fala(o,um(['Obrigado! Vou para o abrigo!','Ufa, descongelei!']),2.8);if(!S.fin)return;const c=perto(o,S.b,b=>b.done&&(b.t==='capsula'||b.t==='casinha'));if(c){setU(o,'move',0,8);o.fica=1;const a=o.id*2.4,r=c.t==='capsula'?88:50;o.tx=c.x+Math.cos(a)*r;o.ty=c.y+Math.abs(Math.sin(a))*r*.7+12}}
function abriga(){const q=S.u.filter(u=>!escala(u)&&!u.gel&&!/batedor|borrachinha/.test(u.t));q.forEach((u,i)=>{ordena(u);setU(u,'move',0,8);const a=i*.62,r=72+i%3*24;u.tx=Math.cos(a)*r;u.ty=Math.sin(a)*r*.8+24});sel=[];sfx('ok');aviso(tx('Indo se abrigar na nave: {0}',q.length),'capsula')}
/* avalanche e nevasca */
function escorrega(dt){const v=S.av;if(v){v.t+=dt;if(v.t>0){const k=clamp(v.t/1.9,0,1),d=v.m.p+(v.m.r-v.m.p)*k,sx=Math.cos(v.a),sy=Math.sin(v.a);for(const u of S.u){const X=u.x-v.m.x,Y=u.y-v.m.y,f=X*sx+Y*sy,l=Math.abs(-X*sy+Y*sx);if(f>0&&l<58&&Math.abs(f-d)<46&&!(u.avT>S.t)){u.avT=S.t+6;u.x=v.m.x+sx*(v.m.r+34)+rnd(-20,20);u.y=v.m.y+sy*(v.m.r+34)+rnd(-14,14);u.rota=null;u.hp=Math.max(5,u.hp-14);u.hit=.2;po(u.x,u.y-10,'#fff',12);fala(u,'Uaaaau!',2)}}if(tick%30===0&&naTela(v.m))sfx('boom');if(v.t>2.3)S.av=null}return}
 if((S.prA??=30)>0){S.prA-=dt;return}const u=S.u.find(u=>{const h=alt(u.x,u.y);return h>40&&S.mt.some(m=>dist(m,u)>m.p&&dist(m,u)<m.r)});if(!u){S.prA=5;return}S.prA=rnd(38,60);const m=S.mt.find(m=>dist(m,u)<m.r);S.av={m,a:Math.atan2(u.y-m.y,u.x-m.x),t:-3};sfx('alerta');aviso('Avalanche! Saiam da frente das setas!','gelo',()=>foco(u),1)}
function tempo(dt){if(S.venceu||S.voo)return;
 if(S.blind){vesteTurma();corajosos()}
 if(S.blind&&!S.fin){if((S.prF-=dt)<=0){S.fin={t:65};S.nev=0;S.avNev=0;sfx('sirene');for(const f of S.b)if(f.t==='fogueira'&&f.done){f.done=0;f.p=.45;f.hp=30;po(f.x,f.y-14,'#8d96aa',10)}for(const u of S.u)if(u.st==='fogo')setU(u,'idle');aviso('A grande nevasca chegou! Quem está sem casaco de pele vai congelar lá fora.','gelo',()=>foco(S.b[0]),1)}return}
 if(S.fin){S.fin.t-=dt;for(const u of S.u){if(u.gel||u.calor>S.t||escala(u)||/batedor|borrachinha/.test(u.t))continue;if(abrigado(u)){u.exp=0;continue}if((u.exp=(u.exp||0)+dt)>6){u.gel=1;u.exp=0;u.fr=0;po(u.x,u.y-16,'#bfeaff',12);sfx('racha');if(!(S.avGel>S.t)){S.avGel=S.t+20;aviso(tx('{0} congelou! Mande um amigo de casaco de pele descongelar.',u.nome),u.t,()=>foco(u),1)}}}
  for(const b of gigs()){const tem=cuidando(b).length;b.le=clamp(b.le+(tem?b.pr/16:b.aceso?-b.pr/28:0)*dt,0,b.pr);if(b.aceso){b.hp=B.gigante.hp*clamp(b.le/b.pr+.02,0,1);if(!tem&&!(b.avL>S.t)){b.avL=S.t+14;sfx('alerta');aviso('Uma fogueira gigante está sem ninguém! Mande alguém de casaco de pele.','gigfria',()=>foco(b),1)}if(b.le<=0){apagaF(b);b.le=Math.round(b.pr*.25)}}else if(tem&&b.le>=b.pr)acende(b)}
  // se o tempo acabou e falta fogo, quem aguenta o frio vai sozinho para a fogueira vazia: a história nunca fica parada
  if(S.fin.t<-12&&!(S.avF9>S.t)){S.avF9=S.t+6;for(const b of gigs())if(!S.u.some(u=>u.st==='cuida'&&u.tg===b.id)){const u=perto(b,comCasaco(),u=>!u.gel&&u.t!=='batedor'&&u.st!=='cuida');if(u){u.hv=0;setU(u,'cuida',b.id);u.sen=0}}}
  if(S.fin.t<=0&&acesas()>=Math.min(3,gente().length)){S.fin=null;venceN()}return}
 if(S.nev>0){S.nev-=dt;for(const f of S.b)if(f.t==='fogueira'&&f.done){if(noFogo(f).some(u=>u.sen)){f.vt=0;continue}if((f.vt=(f.vt||0)+dt)>9){f.vt=0;f.done=0;f.p=.45;f.hp=30;po(f.x,f.y-14,'#8d96aa',10);if(!(S.avV>S.t)){S.avV=S.t+30;aviso('O vento apagou uma fogueira! Alguém precisa acender de novo.','fogueira',()=>foco(f),1)}}}if(S.nev<=0){S.prN=rnd(200,270);aviso('A nevasca passou. Ufa!','explorador')}return}
 if(S.avNev>0){if((S.avNev-=dt)<=0){S.nev=26;sfx('motor')}return}
 if((S.prN-=dt)<=0){S.avNev=12;sfx('alerta');aviso('Vem nevasca! Fogueira com gente em volta não apaga.','fogueira',null,1)}}
function venceN(){for(const u of S.u){delete u.firme;if(u.gel){u.gel=0;po(u.x,u.y-16,'#bfeaff',12);fala(u,um(['Ufa, descongelei!','Que soneca gelada!']),2.6)}if(u.st==='cuida'||u.st==='salva')setU(u,'idle')}S.venceu=S.t;S.raid=2;S.lago.st=2;const b=gigs()[2];for(const q of gigs()){q.le=q.pr;q.hp=B.gigante.hp}foco(b);sfx('done');dk='';[523,659,784,988,1175,1318].forEach((f,i)=>nota(f,.9,'sine',.04,.3+i*.16));faixaT(tx('Gelo Azul'),tx('O planeta descongelou!'));chegaBo();salvar()}
function neve(dt){for(const w of S.w)passoW(w,dt);nuvem(dt);escorrega(dt);if(tick%6)return;tempo(.2);acolhe(.2);
 if(tick%30===0){passaMomento();for(const w of S.w)if(naTela(w)&&visto(w.x,w.y))viuB(w.b==='ursao'?'urso':w.b);if(S.e[0]?.t==='urso'&&naTela(S.e[0])&&visto(S.e[0].x,S.e[0].y))viuB('urso');if(temBo())viuB('borrachinha');if(S.fg&&!S.avQ&&S.t>(S.tQ??=S.t+7)&&!dlg&&!hq&&$('pop').hidden){S.avQ=1;if(!S.b.some(b=>b.t==='quartel'))dialogo([{t:'A fogueira gigante liberou o Quartel! Com lenha e ferro, já dá para construir e formar soldados.',img:'quartel'}])}for(const m of S.mt)if(!m.v&&S.u.some(u=>dist(u,m)<m.r+190)){m.v=1;revela(m.x,m.y-m.h*.5,m.r+190)}}}

/* objetivos */
const OBJ_N={onde:'Objetivo no Gelo Azul',nome:'Blindar a nave e decolar de novo',porque:'Uma tempestade de gelo derrubou a nave. Explorando este mundo, a gente descobre como sair daqui.',img:'q4',ic:'nave3'};
const METAS_N=()=>[['Acender 3 fogueiras gigantes',S.fg,3],['Vestir 4 amigos contra o frio',Math.min(4,vestidos()),4],['Fazer 3 casacos de pele',Math.min(3,S.cas||0),3],['Achar as 3 páginas do Beto',S.pn||0,3],['Blindar a nave',S.blind?1:0,1],['Aguentar a grande nevasca',S.venceu?1:0,1],...(S.venceu?[['Salvar quem está preso no gelo',S.adot?1:0,1]]:[]),['Decolar com a tripulação',S.voou?1:0,1]];
// dizem o que fazer, nunca onde: descobrir é a graça
const MISSOES_N=[
 ['Junte 30 de lenha das árvores congeladas',()=>S.tot.lenha,30,'lenha',{comida:20},1,'lenha'],
 ['Faça uma Fogueira no caminho da primeira fogueira gigante',()=>have('fogueira'),1,'g0',{comida:20},1,'fogueira'],
 ['Leve lenha e acenda a fogueira do vale',()=>S.fg>0?100:pctF(0),100,'g0',{comida:40,ferro:20},1,'g0'],
 ['Construa um Ateliê',()=>have('atelie'),1,'atelie',{la:10},2,'atelie'],
 ['Vista 3 amigos contra o frio',()=>vestidos(),3,'atelie',{comida:30},2,'roupa'],
 ['Acenda a segunda fogueira gigante',()=>S.fg>1?100:pctF(1),100,'g1',{comida:40,ferro:30},2,'g1'],
 ['Faça 3 casacos de pele',()=>S.cas||0,3,'atelie',{comida:30},3,'casaco'],
 ['Ache as 3 páginas do Beto',()=>S.pn||0,3,'pag',{lenha:30},3,'paginas'],
 ['Acenda a última fogueira gigante',()=>S.fg>2?100:pctF(2),100,'g2',{comida:30},3,'g2'],
 ['Blinde a nave contra o gelo',()=>S.blind?1:0,1,'nave',{lenha:40},3,'blinda'],
 ['Aguente a grande nevasca',()=>S.venceu?1:0,1,'nave',{comida:30},3,'nevasca'],
 ['Salve quem está preso no gelo',()=>S.adot?1:0,1,'bo',{comida:30},3,'bo'],
 ['Escolha a tripulação e decole',()=>S.voou?1:0,1,'nave',{},3,'decola']];
// tocar na tarefa só mostra o que a turma já descobriu
function miraN(h){const c=S.b[0];if(h==='bo')return presaBo()||null;if(h==='nave')return c;if(h==='atelie')return S.b.find(b=>b.t==='atelie')||null;if(h==='pag')return S.p.find(p=>p.t==='pagina'&&visto(p.x,p.y))||null;if(/^g\d/.test(h)){const b=gigs()[+h[1]];return b&&visto(b.x,b.y)?b:null}}
