/* ---------- a Lua grande: depois das primeiras lições, o jogador segue sozinho ---------- */
// Só há dois jeitos de estar bem: perto do fogo (calor) ou em chão colorido (passos normais).
// Longe dos dois, todo mundo anda devagar; longe do fogo por muito tempo, sente frio e quase não trabalha.
const CALOR={capsula:320,fogueira:230};
const fogos=()=>S.b.filter(b=>b.done&&CALOR[b.t]),quente=(x,y)=>fogos().some(b=>Math.hypot(b.x-x,b.y-y)<CALOR[b.t]);
const RITMO_LUA={1:[1,1,2,.6],2:[1,2,2,.9],3:[2,4,3,1.1],4:[3,5,4,1.2]};

// objetivos: a lista fica no botão abaixo do minimapa, e a ordem é livre
const METAS=()=>[['Acender 5 fogueiras pela Lua',Math.min(5,S.mxF||0),5],['Achar 2 páginas do Beto',Math.min(2,livresPg()),2],['Juntar 15 amigos na colônia',Math.min(15,S.mxP||0),15],['Trazer de volta 8% da cor',Math.min(8,Math.floor(S.mxC||0)),8],['Aguentar 2 chuvas de meteoros',Math.min(2,S.chuvas||0),2],['Libertar a página da jaulinha',S.solta?1:0,1],['Montar a nave blindada: 3 partes',etapa(),3],['Decolar com a tripulação',S.voou?1:0,1]];
const falta1=()=>METAS().slice(0,-1).filter(q=>q[1]<q[2]);
function podePartir(){if(!longa())return true;const f=falta1();if(!f.length)return true;sfx('no');aviso(tx('Antes de partir, falta: {0}',tx(f[0][0]).toLowerCase()),'nave3',()=>objetivo(),1);return false}
// cartão no alto: mostra um objetivo de cada vez, sem dizer onde tocar
const MISSOES=(()=>{const m=CAPS[1].m,q=id=>m.find(x=>x[6]===id);return[q('ferro'),q('batedor'),q('jardim'),q('casinha'),
 ['Acenda uma fogueira',()=>have('fogueira'),1,0,{comida:20},1,'fogueira'],
 ['Construa uma Base de Mineração',()=>have('mina'),1,0,{comida:30},2,'mina'],
 ['Ache uma página que o Beto deixou',()=>livresPg(),1,0,{comida:30},2,'pag1'],
 ['Ache a segunda página do Beto',()=>livresPg(),2,0,{comida:30,ferro:30},2,'pag2'],
 ['Construa um Quartel',()=>have('quartel'),1,0,{comida:40,cristal:10},3,'quartel'],
 ['Forme 3 guerreiros',()=>exer().length,3,0,{comida:40},3,'guerreiros'],
 ['Traga de volta 8% da cor da Lua',()=>S.mxC||0,8,0,{comida:40,ferro:20},3,'cor'],
 ['Junte 15 amigos na colônia',()=>S.mxP||0,15,0,{cristal:20},3,'amigos'],
 ['Vença os seguranças e abra a jaulinha',()=>S.solta?1:0,1,0,{cristal:40,comida:30},3,'jaula'],
 ['Leve o calor mais longe: acenda 5 fogueiras',()=>S.mxF||0,5,0,{comida:30,ferro:30},4,'fogos'],
 ['Aguente 2 chuvas de meteoros',()=>S.chuvas||0,2,0,{cristal:20},4,'chuvas3'],
 ['Construa a nave: o casco forrado',()=>etapa(),1,0,{cristal:20},4,'casco'],
 ['Monte o motor que aquece as paredes',()=>etapa(),2,0,{comida:40},4,'motor'],
 ['Faça as asas e o cachecol da nave',()=>etapa(),3,0,{comida:20},4,'asas'],
 ['Escolha a tripulação e decole',()=>S.voou,1,0,{},4,'decola']]})();

// na Lua grande, a nave custa mais: dá motivo para explorar longe
function precos(){const g=longa();B.nave.cost={ferro:g?180:80};Object.assign(CUSTO_ET,g?{1:{ferro:160,cristal:120},2:{cristal:140,comida:220}}:{1:{ferro:60,cristal:40},2:{cristal:60,comida:80}})}
function mundoLua(spot){const a=rnd(0,TAU);S.met=[];poi('pagina',1540,1630,0,a);poi('pagina',1540,1630,0,a+2.2);
 rastros([[0,2],[1,2]]);spot('cristal',360,460,1,220,a+.8);spot('cristal',520,900,6,260);spot('cristal',900,1550,11,300);spot('ferro',400,900,7,190);spot('ferro',900,1600,12,260);spot('fruta',340,900,7,170);spot('fruta',900,1550,8,200);
 for(let i=0;i<12;i++)poi('bau',340+i*60,520+i*88);poi('mirante',480,640,0,a+3.1);poi('mirante',950,1200,0,a+1);poi('mirante',950,1250,0,a+5.2);poi('mirante',1100,1350,0,a+2.7);
 poi('bau',620,760,0,a+5.1);poi('bau',950,1150,0,a+1.6);poi('bau',1150,1350,0,a+3.4);
 fundaBase(a+4.24,1180,1300);prende(add('p',{k:'p',t:'pagina',x:0,y:0}));{const b=baseF();if(b)jazidas(Math.atan2(b.y,b.x),640,800,['ferro','cristal'])}cam={x:0,y:-10,z:zIni()};ver();zeraCor()}

// cada fase nova traz um perigo, sem conversa: só a faixa com o nome e um aviso
function faseNova(){}
// a jaulinha só aparece para quem chega perto. Se ninguém achar por muito tempo, ela dá um sinal
function achaJaula(dt){const p=presaJ();if(!p||p.dica||S.fase<3||visto(p.x,p.y)||!/jaula/.test(MISSOES[S.mis]?.[6]))return;if((S.tJ=(S.tJ||0)+dt)>150){revela(p.x,p.y,170);p.dica=p.sig=1}}
let tRonda=0;
function aventura(dt){S.met??=[];caem(dt);if(tick%6)return;const Q=fogos(),aula=guiando();S.mxF=Math.max(S.mxF||0,have('fogueira'));S.mxC=Math.max(S.mxC||0,S.cor||0);S.mxP=Math.max(S.mxP||0,S.u.length);
 let n=0,um1=null;for(const u of S.u){const q=Q.some(b=>Math.hypot(b.x-u.x,b.y-u.y)<CALOR[b.t]);u.lon=!q&&vidaEm(u.x,u.y)<25?1:0;if(u.t==='batedor'||U[u.t].fly){u.fr=0;continue}
  const lim=U[u.t].war?35:7;u.fg=aula?0:clamp((u.fg||0)+(q?-4:1)*.2,0,lim);u.fr=u.fr?(u.fg>0?1:0):u.fg>=lim?1:0;
  if(u.fr){if(!U[u.t].war){n++;um1=u}if(naTela(u)&&Math.random()<.02&&(calado.get(u.id)||0)<S.t)fala(u,um(DIZ.frio),2.4)}}
 if(aula)return;passaMomento();if(etapa()>2&&nave()?.done)momento('nave');
 S.tf=n?(S.tf||0)+.2:0;if(n&&(n>1||S.tf>8)&&!(S.avFr>S.t)){S.avFr=S.t+80;sfx('alerta');aviso(tx(n>1?'{0} amigos estão com frio e cansados! Precisam de uma fogueira por perto.':'{1} está com frio e cansado! Precisa de uma fogueira por perto.',n,um1.nome),'fogueira',()=>foco(um1),1)}
 chove(.2);ronda(.2);achaJaula(.2)}

/* chuva de meteoros: a sombra cresce no chão, dá tempo de tirar a turma, e o que cai vira minério */
const RM=64,CHUVAS=2; // só duas em toda a Lua, bem separadas
function chove(dt){if(S.voo||S.voou||(S.chuvas>=CHUVAS&&!(S.chu>0)))return;S.prox??=180;
 if(S.chu>0){S.chu-=dt;if((S.pinga=(S.pinga||0)-dt)<=0){S.pinga=rnd(.9,1.7)/(1+(S.fase||1)*.12);const alvo1=Math.random()<.6&&S.u.length?um(S.u):null;for(let k=0;k<20;k++){const a=rnd(0,TAU),r=alvo1?rnd(10,150):rnd(120,700),x=(alvo1?alvo1.x:0)+Math.cos(a)*r,y=(alvo1?alvo1.y:0)+Math.sin(a)*r;if(Math.hypot(x,y)<R-60&&visto(x,y)&&Math.hypot(x,y)>95){S.met.push({x,y,t:Math.random()<(S.n.some(n=>n.t==='cristal'&&visto(n.x,n.y))?.6:.15)?'ferro':'cristal',l:3.8,m:3.8,d:1});break}}}
  if(S.chu<=0){S.chuvas=(S.chuvas||0)+1;S.fimC=S.t;S.prox=rnd(280,340);sfx('done');aviso('A chuva passou! Cada meteoro deixou minério.','ferro')}return}
 if(S.prox>20&&S.t-(S.fimC??-99)>90){const f=falta1();if(f.length===1&&f[0][0]==='Aguentar 2 chuvas de meteoros')S.prox=20} // só falta ela: não faz ninguém esperar à toa
 if((S.prox-=dt)<=0&&!ondas().length){S.chu=15;S.pinga=1.5;sfx('sirene');aviso('Chuva de meteoros! Tire a turma de cima das sombras.','cristal',null,1)}}
function caem(dt){if(!S.met.length)return;for(const m of S.met.slice()){if((m.l-=dt)>0)continue;S.met.splice(S.met.indexOf(m),1);po(m.x,m.y,'#ff8a24',16);if(naTela(m))shake=Math.max(shake,.3);sfx('boom');
  if(m.d){for(const u of S.u.slice()){const d=dist(u,m);if(d<RM&&!U[u.t].fly){const g=24*(1-d/110);u.hit=.2;fala(u,'Ai!',1.6);if(u.hp-g>0)u.hp-=g;else dano(u,g)}}for(const e of S.e.slice())if(dist(e,m)<RM)dano(e,30);for(const b of S.b.slice())if(!B[b.t].foe&&dist(b,m)<RM*.6+B[b.t].r){b.hit=.12;const g=Math.min(40,B[b.t].hp*.4);if(b.hp-g>0)b.hp-=g;else dano(b,g)}}
  if(S.n.length<130&&livre(m.x,m.y,10,8))newN(m.t,m.x,m.y,Math.round(m.d?rnd(50,90):rnd(90,160)))}}
function pintaMet(boil){for(const m of S.met){const q=m.l/m.m,s=1-q;if(m.d){g.globalAlpha=.16+s*.34;g.fillStyle='#1a1330';g.beginPath();g.arc(m.x,m.y,RM*(.3+.7*s),0,TAU);g.fill();g.globalAlpha=1;g.strokeStyle=(boil&1)?'#ff4a2e':'#ffb03a';g.lineWidth=4;g.setLineDash([12,9]);g.beginPath();g.arc(m.x,m.y,RM,0,TAU);g.stroke();g.setLineDash([])}
  const v=clamp(m.l/1.3,0,1);if(v>=1)continue;const a=m.x+v*420,b=m.y-v*620;for(let i=0;i<4;i++)giz([[a+14+i*4,b-24+i*7],[a+70-i*6,b-112+i*12]],['#ff8a24','#ffd23c','#e4452c','#fff'][i],5);img(SP[m.t],0,a,b)}}

/* invasões de verdade: depois do primeiro Quartel, elas voltam de tempos em tempos e em número maior */
function ronda(dt){const b=baseF();if(!b||S.voo||S.voou||!have('quartel'))return;S.inv??=75;if(ondas().length||S.chu>0)return;if((S.inv-=dt)>0)return;S.inv=rnd(170,230);const n=Math.min(6,2+Math.floor((S.wave||0)*.7)); // cresce devagar: a Lua é o primeiro mundo
 for(let i=0;i<n;i++)nasceE(nivelF()>1&&i%3===1?'robozinho':nivelF()>1&&i%3===2?'serra':'borracha',b);anuncia()}

/* roda de calor desenhada no chão */
function roda1(x,y,r,f){g.strokeStyle='#ff9a3c';g.globalAlpha=f?.95:.55;g.lineWidth=f?4:3;g.lineCap='round';g.setLineDash([20,16]);g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.setLineDash([]);g.globalAlpha=1}
let calorL=null;
function pintaCalor(vis){if(guiando()&&S.guia<passoI('fogueira')-1)return;calorL??=(()=>{const c=mk(256,256),q=c.getContext('2d'),d=q.createRadialGradient(128,128,10,128,128,127);d.addColorStop(0,'#ffcf6a66');d.addColorStop(.75,'#ffcf6a33');d.addColorStop(1,'#ffcf6a14');q.fillStyle=d;q.beginPath();q.arc(128,128,127,0,TAU);q.fill();return c})();
 for(const b of fogos())if(vis(b.x,b.y,CALOR[b.t])){const r=CALOR[b.t];g.drawImage(calorL,b.x-r,b.y-r,r*2,r*2);roda1(b.x,b.y,r)}}
function miniAventura(){for(const b of fogos()){mg.fillStyle='#ffb84a55';mg.beginPath();mg.arc(b.x,b.y,CALOR[b.t],0,TAU);mg.fill()}for(const m of S.met||[])if(m.d){mg.fillStyle='#ff4a2e';mg.beginPath();mg.arc(m.x,m.y,60,0,TAU);mg.fill()}}
