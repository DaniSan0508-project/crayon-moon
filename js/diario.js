/* ---------- o fio da história: caderno, pedras desenhadas, rádio do Beto, falas da Nina e o cartão da promessa ---------- */

// momentos: a Nina comenta o que aconteceu, uma vez só, e nunca diz o que fazer
const MOMENTOS={
 pag:[{t:'Que letrinha tremida... Quem escreveu isso também sentiu frio aqui.',img:'pagina'}],
 amigo:[{t:'Você ficou sozinho esse tempo todo? Vem, tem lugar para você na fogueira!',img:'fogueira'}],
 jaula:[{t:'A frase para bem no meio. Tomara que essa pessoa esteja bem...',img:'pagina',cara:'ninaT'}],
 nave:[{t:'Ficou linda! Vou sentir falta desta Lua cinza, que já nem é tão cinza assim.',img:'nave3'}],
 gelo1:[{t:'É a mesma letra do caderno da Lua! Quem escreveu passou por aqui antes de nós.',img:'pn0'}],
 beto:[{t:'Krrr... turma? Consertei uma nave velha e estou seguindo o mesmo caderno!',img:'n4',cara:'beto',nome:'Beto'},{t:'Beto! A gente está no Gelo Azul. Espera por nós no Vale dos Cristais!',img:'fogueira'}]};
const momento=k=>{S.gd??={};if(S.gd['m_'+k]||(S.cap===1&&!longa()))return;S.gd['m_'+k]=1;(S.mom??=[]).push(k);S.tm=S.t+1.2};
function passaMomento(){if(!S.mom?.length||S.t<(S.tm||0)||dlg||hq||!$('pop').hidden||S.voo||guiando()||S.fin||S.chu>0||ondas().length)return;const k=S.mom.shift(),T=MOMENTOS[k];if(!T)return;if(k==='beto')sopra(.8,.05,2400,1700,'bandpass',0,2);dialogo(T)}

/* pedras desenhadas: uma perto de cada fogueira gigante, com um pedaço do que aconteceu aqui */
const TX_RO=['Muita gente em volta do fogo. Cada um trazia um pedaço de lenha, e ninguém sentia frio.','Cortaram todas as árvores de perto e não plantaram nenhuma. A lenha acabou, e o fogo foi ficando pequeno.','Todos foram embora procurar outro lugar. No canto do desenho, alguém bem pequeno ficou para trás.'];
const pedraro=i=>`<div class="folha paper"><img src="${IM['ro'+i]}" alt=""><p>${tx(TX_RO[i])}</p></div>`;
function leRocha(p){(S.ro??=[])[p.i]=1;PR.ro=S.ro.map(x=>x?1:0);guardaPR();sfx('done');dk='';pop1(`<h2>${tx('Um desenho na pedra')}</h2>${pedraro(p.i)}<button class="go paper" data-m="ok">${tx('Guardar no caderno')}</button>`)}
function poeRochas(){if(S.ro)return;S.ro=[];gigs().forEach((b,i)=>{let x=b.x-86,y=b.y+44;if(i<2)for(let k=0;k<70;k++){const a=2.6+k*.5,r=104+k*1.2;x=b.x+Math.cos(a)*r;y=b.y+Math.sin(a)*r*.9;if(livre(x,y,24,8)&&!noLago(x,y))break}else{x=b.x-70;y=b.y+20}add('p',{k:'p',t:'rocha',x,y,i})})}

/* caderno: uma parte para cada mundo, com páginas, pedras e bichos */
const BICHOS={lanudo:['Lanudo','Só fica quieto quando tem companhia.'],lobinho:['Lobinho','Fareja cenoura debaixo da neve.'],foca:['Foca','Divide o peixe com quem pede.'],urso:['Urso','Bravo com sono, amigo sem casaco.'],borrachinha:['Borrachinha','Nunca quis apagar ninguém.']};
const viuB=t=>{if(!PR.v['b_'+t]){PR.v['b_'+t]=1;guardaPR()}};
const folhas=(n,q,f)=>`<div class="cards">${Array.from({length:n},(_,i)=>q(i)?f(i):`<div class="folha paper vazia">?</div>`).join('')}</div>`;
function cadernoGelo(){const pn=Math.max(PR.pn||0,S?.neve?S.pn||0:0),R0=PR.ro||[];if(!pn&&!R0.some(Boolean)&&!Object.keys(BICHOS).some(b=>PR.v['b_'+b])&&PR.cap<1)return'';
 return`<b class="tit">${tx('Gelo Azul')}</b>${folhas(3,i=>i<pn,folhaN)}<b class="tit">${tx('Desenhos nas pedras')} ${R0.filter(Boolean).length}/3</b>${folhas(3,i=>R0[i],pedraro)}<b class="tit">${tx('Bichos')} ${Object.keys(BICHOS).filter(b=>PR.v['b_'+b]).length}/5</b><div class="bichos">${Object.entries(BICHOS).map(([b,[n,d]])=>PR.v['b_'+b]?`<div><img src="${IM[b]}" alt=""><p><b>${tx(n)}</b>${tx(d)}</p></div>`:`<div class="nao"><img src="${IM[b]}" alt=""><p><b>?</b></p></div>`).join('')}</div>`}

/* cartão da promessa: no fim de cada mundo, o que a turma cuidou */
function cuidado(){const n=S.mortes||0,L=neve2()?[['gigante','Fogueiras gigantes acesas',acesas()],['explorador','Amigos salvos do gelo',S.amg||0],['lanudo','Vezes que os bichos ajudaram',S.bic||0],['rocha','Desenhos nas pedras',(S.ro||[]).filter(Boolean).length+'/3'],['borrachinha','Borrachinhas adotadas',S.adot?1:0]]:[['g_jardim','Cor que voltou para a Lua',(Math.round((S.cor||0)*10)/10+'%').replace('.',lang==='en'?'.':',')],['jardim','Jardins plantados',have('jardim')],['explorador','Amigos perdidos que voltaram',S.amg||0],['fogueira','Fogueiras acesas',have('fogueira')]];
 pop1(`<h2>${tx('A promessa: desta vez, vamos cuidar')}</h2><div class="cuida paper">${L.map(([i,t,v])=>`<div>${im(i)}<span>${tx(t)}</span><b>${v}</b></div>`).join('')}</div><p class="prox">${tx(n?n>1?'{0} amigos ficaram pelo caminho. A turma leva todos no coração.':'Um amigo ficou pelo caminho. A turma leva ele no coração.':'Ninguém ficou para trás. Promessa cumprida!',n)}</p><button class="go paper" data-m="mapa1">${tx('Continuar')}</button>`)}

/* nuvem gelada: atravessa o mapa devagar e congela quem está sem roupa de frio. O calor do fogo protege */
const RNU=125,aguenta=u=>S.fin?escala(u):!!u.roupa||u.t==='batedor'||u.t==='borrachinha',noQuente=u=>S.b.some(f=>f.done&&(f.t==='fogueira'?dist(f,u)<150:f.t==='gigante'?f.aceso&&dist(f,u)<230:f.t==='capsula'&&dist(f,u)<140));
function nuvem(dt){for(const u of S.u)if(u.gel&&!S.fin&&S.t>(u.gelT||0)){u.gel=0;u.calor=S.t+25;po(u.x,u.y-16,'#bfeaff',12);fala(u,um(['Ufa, descongelei!','Que soneca gelada!']),2.4)}
 const v=S.nuv;if(!v){if(!S.fg||S.blind||S.nev>0||S.avNev>0||S.venceu)return;if((S.prU??=70)>0){S.prU-=dt;return}const L=S.u.filter(u=>u.t!=='batedor'&&U[u.t].rate&&!noQuente(u)&&!u.gel),q=um(L);if(!q){S.prU=12;return}const a=rnd(0,TAU);S.nuv={x:q.x-Math.cos(a)*620,y:q.y-Math.sin(a)*420,dx:Math.cos(a)*40,dy:Math.sin(a)*27,t:0};sfx('alerta');sopra(3,.05,700,350);aviso('Nuvem gelada chegando! Sem roupa de frio, só o fogo protege.','nuvem',()=>S.nuv&&foco(S.nuv),1);return}
 v.t+=dt;v.x+=v.dx*dt;v.y+=v.dy*dt;if(v.t>34||S.blind){S.nuv=null;S.prU=rnd(130,190);return}
 for(const u of S.u){if(u.gel||aguenta(u)||u.calor>S.t||Math.hypot(u.x-v.x,(u.y-v.y)*1.3)>RNU||noQuente(u)){u.fru=0;continue}if((u.fru=(u.fru||0)+dt)>1.6){u.fru=0;u.gel=1;u.gelT=S.t+32;po(u.x,u.y-16,'#bfeaff',12);sfx('racha');if(!(S.avGel>S.t)){S.avGel=S.t+14;aviso(tx('{0} congelou! Alguém com roupa de frio pode ajudar.',u.nome),u.t,()=>foco(u),1)}}}}
function pintaNuvem(now){const v=S.nuv;if(!v)return;const z=cam.z,x=(v.x-cam.x)*z+W/2,y=(v.y-cam.y)*z+H/2-50*z;if(x<-260*z||x>W+260*z||y<-200*z||y>H+260*z)return;const a=Math.min(1,v.t/2,(34-v.t)/2),B0=[[-84,14,46],[-46,-16,54],[4,-30,62],[54,-14,54],[90,16,44],[40,30,50],[-20,32,56]];g.save();g.translate(x,y+(calm?0:Math.sin(now/600)*5*z));g.scale(z,z);g.globalAlpha=a*.28;g.fillStyle='#8fd3f5';g.beginPath();g.ellipse(0,54,RNU,RNU*.7,0,0,TAU);g.fill();g.globalAlpha=a*.92;g.fillStyle='#6fa9d2';for(const[i,j,r]of B0){g.beginPath();g.arc(i,j,r+4,0,TAU);g.fill()}g.fillStyle='#dff2fc';for(const[i,j,r]of B0){g.beginPath();g.arc(i,j,r,0,TAU);g.fill()}g.fillStyle='#f6fcff';for(const[i,j,r]of B0.slice(1,4)){g.beginPath();g.arc(i-6,j-8,r*.7,0,TAU);g.fill()}
 g.strokeStyle=INK;g.lineWidth=4;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(s*30-s*10,-14);g.lineTo(s*30+s*10,-20);g.stroke();g.fillStyle=INK;g.beginPath();g.arc(s*24,-4,5,0,TAU);g.fill()}g.beginPath();g.arc(0,18,9,0,TAU);g.fillStyle='#8fc4e6';g.fill();g.stroke();g.strokeStyle='#fff';g.lineWidth=3;for(let i=0;i<9;i++){const q=(now/900+i/9)%1;g.globalAlpha=a*(1-q);g.beginPath();g.moveTo(-90+i*22,50+q*60);g.lineTo(-90+i*22,58+q*60);g.stroke()}g.restore();g.globalAlpha=1}

/* o urso vem morar perto da nave. Na grande nevasca, quem fica grudado nele não congela */
function passeiaUrso(o,dt){if(o.casa||S.t<(S.urso||0)+70)return false;if(!o.vj){o.vj=S.t;let x=170,y=150;for(let k=0;k<60;k++){const a=.7+k*.6,r=190+k*3;x=Math.cos(a)*r;y=Math.sin(a)*r;if(livre(x,y,46,10))break}o.gx=x;o.gy=y}
 if(S.t-o.vj>110&&!naTela(o)){o.x=o.gx;o.y=o.gy}if(!anda(o,o.gx,o.gy,24,dt,74,0))return true;o.casa=1;o.hx=o.x;o.hy=o.y;fala(o,'Tem lugar para mais um?',4);aviso('O urso veio morar com a turma! Pertinho dele ninguém sente frio.','urso',()=>foco(o));return true}
const pertoUrso=u=>S.w.some(w=>w.b==='ursao'&&dist(w,u)<110);

/* desenhos desta parte */
function artesDiario(){const laje=p=>{p.shape([[6,14],[60,4],[140,8],[222,4],[236,40],[232,110],[238,150],[170,162],[90,158],[16,162],[4,120],[8,60]],'#8d99ad',3);for(let i=0;i<16;i++){const x=sr()*220,y=10+sr()*140;p.line([[x,y],[x+8,y+4],[x+18,y]],'#7a869c',2)}},gz=(p,P,w=3)=>p.line(P,'#fffaf0',w),boi=(p,x,y,k=1,b=1)=>{gz(p,p.oval(x,y-20*k,5*k,5*k),2.6);gz(p,L(x,y-15*k,x,y-5*k),2.6);gz(p,[[x-8*k,y-8*k-b*3],[x,y-12*k],[x+8*k,y-8*k-b*3]],2.4);gz(p,[[x-5*k,y+4*k],[x,y-5*k],[x+5*k,y+4*k]],2.4)},fg=(p,x,y,k)=>{p.line([[x-14*k,y],[x-12*k,y-16*k],[x,y-36*k],[x+12*k,y-16*k],[x+14*k,y]],'#ffb03a',3.4);p.line([[x-5*k,y],[x,y-16*k],[x+5*k,y]],'#ffe45c',3);gz(p,L(x-20*k,y+4,x+20*k,y+4))};
 [p=>{laje(p);fg(p,120,116,1.5);for(const[x,y]of[[40,128],[70,140],[170,140],[202,128]]){boi(p,x,y,1.1,2);p.line(L(x+6,y-18,x+16,y-26),'#d9a873',4)}for(const x of[28,54,190,214]){gz(p,[[x-9,60],[x,34],[x+9,60],[x-9,60]]);gz(p,L(x,60,x,68))}},
  p=>{laje(p);fg(p,120,120,.7);for(const[x,y]of[[34,60],[62,48],[180,50],[210,62],[40,120],[200,122]]){gz(p,L(x-8,y,x+8,y));gz(p,[[x-6,y],[x-5,y-9],[x+5,y-9],[x+6,y]])}boi(p,84,136,1,-1);boi(p,160,136,1,-1)},
  p=>{laje(p);for(let i=0;i<5;i++)boi(p,112+i*24,78-i*7,.95-i*.09,1);gz(p,[[90,100],[140,84],[190,64],[224,44]],2);p.line([[26,128],[25,106],[47,105],[48,128],[26,128]],'#ffb3c7',3.4);p.dot(32,115,2,'#fffaf0');p.dot(41,115,2,'#fffaf0');p.line([[32,123],[36,120],[41,123]],'#fffaf0',2);p.line(L(78,140,84,134),'#cfd6e6',2)}].forEach((f,i)=>IM['ro'+i]=spr(240,165,0,0,1,p=>f(p)).f[0].toDataURL());
 SP.rocha=spr(84,80,42,68,1,p=>{p.shape([[-32,2],[-34,-26],[-22,-50],[2,-58],[24,-46],[34,-20],[30,4],[0,8]],'#8d99ad',2.8);p.line([[-14,-8],[-12,-20],[0,-36],[12,-20],[14,-8]],'#ffb03a',2.8);p.line(L(-20,-4,20,-4),'#fffaf0',2.4);p.line([[-24,-34],[-18,-42]],'#c3ccdb',2.4)});IM.rocha=recorte(SP.rocha.f[0]);IM.beto=recorte(SP.cientista.f[0]);
 IM.nuvem=recorte(spr(70,50,35,30,1,p=>{p.shape([[-28,8],[-30,-4],[-18,-14],[-4,-20],[12,-16],[26,-8],[28,6],[0,12]],'#dff2fc',2.4);p.dot(-7,-4,2);p.dot(7,-4,2);p.line([[-4,5],[0,2],[4,5]],INK,1.8)}).f[0])}
