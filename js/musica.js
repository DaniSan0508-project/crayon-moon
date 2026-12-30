/* ---------- música: trilhas tocadas pelo próprio jogo, sem arquivo de áudio ---------- */
// Cada trilha tem compasso (c), andamento (b), acordes (h, um por compasso) e vozes (v).
// Melodia: nota/duração em tempos; "-" é silêncio e "|" só separa os compassos.
let mus=true;try{mus=localStorage.getItem('crayonmoon-mus')!=='0'}catch(e){}
const NOTA_N={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
const hz=n=>{const m=/^([a-g])(#|b)?(\d)$/.exec(n);return 440*2**((NOTA_N[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12-69)/12)};
const acorde=s=>s.split(' ').map(hz);

/* mesa de som: cada trilha entra num canal próprio, para uma sumir enquanto a outra chega */
let MU=null,ECO=null,RUIDO=null,canal=null;
function mesa(){MU=AC.createGain();MU.gain.value=mus?1:0;MU.connect(MG);
 ECO=AC.createGain();const d=AC.createDelay(1),r=AC.createGain(),f=AC.createBiquadFilter(),s=AC.createGain();d.delayTime.value=.37;r.gain.value=.34;f.type='lowpass';f.frequency.value=1900;s.gain.value=.5;ECO.connect(d);d.connect(f);f.connect(r);r.connect(d);f.connect(s);s.connect(MU);
 RUIDO=AC.createBuffer(1,AC.sampleRate*.3|0,AC.sampleRate);const a=RUIDO.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
function novoCanal(ent){const g=AC.createGain(),e=AC.createGain(),p=AC.createBiquadFilter(),t=AC.currentTime;g.gain.value=0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+ent);g.connect(MU);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(1,t+ent);e.connect(ECO);p.type='lowpass';p.frequency.value=850;p.connect(g);return{g,e,p}}
function somem(k,s){const t=AC.currentTime;for(const n of[k.g,k.e]){n.gain.cancelScheduledValues(t);n.gain.setValueAtTime(n.gain.value,t);n.gain.linearRampToValueAtTime(0,t+s)}setTimeout(()=>{k.g.disconnect();k.e.disconnect()},s*1000+300)}

/* instrumentos */
const osc=(k,t,f,d,v,ty,at,eco,out)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.value=0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0002,t+d);o.connect(g);g.connect(out||k.g);if(eco)g.connect(k.e);o.start(t);o.stop(t+d+.02);return o};
const sopro=(k,t,d,v,fr,ty)=>{const o=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();o.buffer=RUIDO;f.type=ty;f.frequency.value=fr;g.gain.value=0;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0002,t+d);o.connect(f).connect(g).connect(k.g);o.start(t);o.stop(t+d+.02)};
const INST={
 caixinha(k,t,f,d,v){osc(k,t,f,1.5,v,'sine',.004,1);osc(k,t,f*4,.35,v*.2,'sine',.002);osc(k,t,f*2,.7,v*.22,'sine',.003)},
 marimba(k,t,f,d,v){osc(k,t,f,.55,v,'sine',.004,1);osc(k,t,f*4,.07,v*.3,'sine',.002)},
 sino(k,t,f,d,v){osc(k,t,f,2.4,v,'sine',.005,1);osc(k,t,f*2.76,.9,v*.16,'sine',.003);osc(k,t,f*2,1.6,v*.25,'sine',.004,1)},
 pinga(k,t,f,d,v){osc(k,t,f,.26,v,'triangle',.004)},
 baixo(k,t,f,d,v){osc(k,t,f,Math.max(.5,d*1.1),v,'triangle',.02)},
 flauta(k,t,f,d,v){const o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),m=AC.createGain(),e=t+Math.max(.2,d*.95);o.type='triangle';o.frequency.value=f;l.frequency.value=4.8;m.gain.setValueAtTime(0,t);m.gain.linearRampToValueAtTime(f*.005,t+Math.min(.5,d));l.connect(m).connect(o.frequency);g.gain.value=0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.07);g.gain.setValueAtTime(v,Math.max(t+.08,e-.12));g.gain.linearRampToValueAtTime(0,e+.1);o.connect(g);g.connect(k.g);g.connect(k.e);for(const x of[o,l]){x.start(t);x.stop(e+.12)}},
 corda(k,t,f,d,v){const o=osc(k,t,f,.9,v,'triangle',.003,1);o.detune.setValueAtTime(28,t);o.detune.linearRampToValueAtTime(0,t+.07);osc(k,t,f*2,.42,v*.42,'triangle',.002,1);osc(k,t,f*3,.2,v*.24,'sine',.002);osc(k,t,f*5,.08,v*.12,'sine',.002)},
 copo(k,t,f,d,v){const L=Math.max(.7,d*1.15);for(const[m,q,dt]of[[1,1,0],[1,.55,7],[2.01,.16,0]]){const o=osc(k,t,f*m,L+.7,v*q,'sine',Math.min(.35,L*.35),1);o.detune.value=dt}},
 manta(k,t,f,d,v){const g=AC.createGain(),a=Math.min(1.2,d*.4);g.gain.value=0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,d*.8));g.gain.linearRampToValueAtTime(0,t+d+.9);g.connect(k.p);for(const q of[-3,3]){const o=AC.createOscillator();o.type='triangle';o.frequency.value=f;o.detune.value=q;o.connect(g);o.start(t);o.stop(t+d+1)}},
 tambor(k,t,f,d,v){const o=osc(k,t,120,.32,v,'sine',.003);o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(52,t+.16)},
 caixa(k,t,f,d,v){sopro(k,t,.11,v,1700,'bandpass')},
 chocalho(k,t,f,d,v){sopro(k,t,.05,v,5200,'highpass')}};

/* vozes: mel(odia), arp(ejo), baixo, manta e bate. l: em quais voltas toca; se: só quando a condição vale */
const mel=(i,v,s,o)=>({k:'mel',i,v,s,...o}),arp=(i,v,p,q=.5,m=2,o)=>({k:'arp',i,v,p,q,m,...o}),bx=(v,p,o)=>({k:'baixo',i:'baixo',v,p,...o}),man=(v=.018,o)=>({k:'manta',i:'manta',v,...o}),bate=(i,v,s,o)=>({k:'bate',i,v,s,...o});
const TEMA='e5 g5 c6 | b5/2 g5 | a5 c6 a5 | g5/3 | f5 a5 g5 | e5/2 c5 | d5 f5 e5 | d5/3 | e5 g5 c6 | b5/2 g5 | a5 c6 d6 | c6/3 | a5 g5 f5 | e5/2 g5 | f5 d5 b4 | c5/3',
 H_TEMA=['c3 g3 e4','b2 g3 d4','f3 c4 a4','c3 g3 e4','f3 c4 a4','c3 g3 e4','d3 a3 f4','g2 d4 b3','c3 g3 e4','b2 g3 d4','f3 c4 a4','a2 e4 c4','f3 c4 a4','c3 g3 e4','g2 d4 b3','c3 g3 e4'];
const TRILHAS={
 // a música calma da Lua e a do Gelo Azul: acordes longos e notinhas sorteadas
 lua:{livre:56,a:[[130.8,196,246.9,329.6],[110,164.8,196,261.6],[87.3,130.8,174.6,220],[98,146.8,196,293.7]]},
 geloCalmo:{livre:56,a:[[146.8,220,277.2,329.6],[123.5,185,220,277.2],[98,146.8,185,246.9],[110,164.8,220,246.9]]},
 // tela inicial: o tema do jogo, numa caixinha de música
 titulo:{b:92,c:3,n:3,h:H_TEMA,v:[mel('caixinha',.055,TEMA,{l:[0,1]}),mel('flauta',.016,'c5/3 | d5/3 | f5/3 | e5/3 | c5/3 | g4/3 | a4/3 | b4/3 | c5/3 | d5/3 | f5/3 | e5/3 | c5/3 | c5/3 | b4/3 | g4/3',{l:[1]}),arp('marimba',.02,[0,1,2],1,2),man(.015),bx(.03,[0],{l:[1,2]})]},
 // fases da Lua
 passos:{b:84,c:4,n:3,h:['f3 c4 a4','e3 c4 g4','d3 a3 f4','bb2 f3 d4','f3 c4 a4','c3 g3 e4','bb2 f3 d4','c3 g3 e4'],v:[mel('caixinha',.045,'c5 f5 a5/1.5 g5/.5 | g5 e5 c5/2 | d5 f5 a5 f5 | d5/3 - | c5 f5 a5 c6 | g5/2 e5/2 | d5 f5 bb5 a5 | g5/4',{l:[0,1]}),mel('flauta',.018,'a4/4 | g4/4 | f4/4 | f4/4 | a4/4 | c5/4 | d5/4 | e5/2 c5/2',{l:[1]}),arp('marimba',.022,[0,2,1,2],1,2),bx(.034,[0,2]),man(.012)]},
 explorar:{b:88,c:4,n:3,h:['c3 g3 e4','d3 a3 f#4','c3 g3 e4','b2 g3 d4','a2 e3 c4','d3 a3 f#4','g2 d3 b3','g2 d3 b3'],v:[mel('flauta',.032,'e5/1.5 f#5/.5 g5/2 | a5 f#5 d5/2 | e5/1.5 g5/.5 b5/2 | a5/1 g5/2 - | c6 b5 a5 e5 | f#5/2 a5/2 | g5 f#5/.5 e5/.5 d5/2 | -/4',{l:[0,1]}),mel('sino',.02,'-/4 | -/4 | -/3 g6 | d6/4 | -/4 | -/2 d6 a5 | -/4 | d6 b5 g5/2',{l:[1,2]}),arp('marimba',.024,[0,1,2,1,2,1,2,1],.5,2),bx(.034,[0,2.5]),man(.012)]},
 coragem:{b:98,c:4,n:3,h:['a2 e3 c4','f2 c3 a3','c3 g3 e4','g2 d3 b3','a2 e3 c4','f2 c3 a3','d3 a3 f4','e3 b3 g#4'],v:[mel('marimba',.05,'a4 c5/.5 d5/.5 e5/2 | f5 e5/.5 c5/.5 a4/2 | g4 c5/.5 d5/.5 e5 g5 | d5/3 - | a5 g5/.5 e5/.5 c5 e5 | f5/1.5 e5/.5 c5/2 | d5 f5/.5 e5/.5 d5 a4 | g#4 b4 e5/2',{l:[0,1]}),mel('flauta',.02,'a4/4 | a4/4 | g4/4 | b4/4 | c5/4 | c5/4 | d5/4 | b4/4',{l:[1,2]}),arp('pinga',.022,[1,2,1,2],1,2),bx(.045,[0,1.5,2]),bate('tambor',.09,'x...x...'),bate('chocalho',.012,'..x...x.'),man(.01)]},
 nave:{b:102,c:4,n:3,h:['d3 a3 f#4','a2 e3 c#4','b2 f#3 d4','g2 d3 b3','d3 a3 f#4','a2 e3 c#4','g2 d3 b3','a2 e3 c#4'],v:[mel('caixinha',.045,'f#5/2 a5/2 | e5/3 c#5 | d5/2 f#5/2 | b5/3 a5 | a5/2 d6/2 | c#6/2 a5/2 | b5 a5 g5 d5 | e5/4',{l:[0,1]}),mel('flauta',.022,'d5/4 | c#5/4 | b4/4 | d5/4 | f#5/4 | e5/4 | d5/4 | c#5/4',{l:[1,2]}),arp('marimba',.022,[0,1,2,1,0,1,2,1],.5,2),bx(.038,[0,2,3]),bate('tambor',.06,'x...x...',{l:[1,2]}),bate('chocalho',.011,'x.x.x.x.',{l:[1]}),man(.013)]},
 voo:{b:126,c:4,n:1,h:['g2 d3 b3','a2 e3 c#4','b2 f#3 d4','a2 e3 c#4','g2 d3 b3','a2 e3 c#4','d3 a3 f#4','d3 a3 f#4'],v:[mel('caixinha',.05,'d5 g5 b5/2 | c#6/3 a5 | f#5 a5 d6/2 | c#6/2 a5/2 | b5 d6 g6/2 | e6/3 c#6 | d6/4 | f#6/2 d6/2'),mel('flauta',.024,'b4/4 | c#5/4 | d5/4 | e5/4 | d5/4 | e5/4 | f#5/4 | a5/4'),arp('marimba',.026,[0,1,2,1,0,1,2,1],.5,2),bx(.045,[0,1,2,3]),bate('tambor',.09,'x...x...'),bate('caixa',.022,'..x...x.'),man(.014)]},
 // Gelo Azul: começa quase vazio e ganha um instrumento a cada fogueira acesa
 gelo:{b:70,c:4,n:2,h:['d3 a3 c#4','b2 f#3 a3','g2 d3 b3','a2 e3 c#4','d3 a3 f#4','b2 f#3 d4','g2 d3 b3','a2 e3 c#4'],v:[mel('sino',.032,'f#5/2 e5 c#5 | d5/3 - | b5/2 a5 g5 | e5/4 | a5/2 f#5 e5 | d5/2 f#5/2 | b4/2 d5/2 | e5/3 -',{l:[0,1]}),man(.018),arp('marimba',.022,[0,1,2,1],1,2,{se:()=>(S.fg||0)>0}),mel('flauta',.018,'f#5/4 | d5/4 | d5/4 | c#5/4 | d5/4 | f#5/4 | g5/4 | e5/4',{se:()=>(S.fg||0)>1}),bx(.034,[0,2],{se:()=>(S.fg||0)>1}),bate('chocalho',.01,'x..xx.x.',{se:()=>(S.fg||0)>2})]},
 // Vale dos Cristais: caravana em cinco tempos, com corda beliscada e copo de cristal
 vale:{b:148,c:5,n:3,h:['d3 a3 f4','d3 a3 f4','c3 g3 e4','a2 e3 c4','bb2 f3 d4','c3 g3 e4','d3 a3 f4','a2 e3 c#4'],v:[mel('corda',.052,'d5/1.5 e5/.5 f5 a5/2 | g5/1.5 f5/.5 e5 d5/2 | e5/1.5 f5/.5 g5 c6/2 | b5 a5/2 -/2 | bb5/1.5 a5/.5 g5 f5/2 | g5/1.5 f5/.5 e5 c5/2 | d5 f5 a5 d6/2 | c#6 a5/2 -/2',{l:[0,1]}),mel('copo',.022,'a5/5 | f5/3 d5/2 | g5/5 | e5/3 c5/2 | f5/5 | g5/3 e5/2 | a5/5 | a5/3 g5/2',{l:[1,2]}),arp('corda',.026,[0,2,1,2,1],1,2),bx(.042,[0,3]),bate('tambor',.075,'x.....x...'),bate('chocalho',.012,'..x.x..x.x',{l:[1,2]}),bate('caixa',.01,'......x.x.',{se:()=>(S.fg||0)>0})]},
 // de tardinha: o copo canta e a corda responde
 valeB:{b:84,c:4,n:2,h:['f3 c4 a4','g3 d4 b4','a2 e3 c4','a2 e3 c4','f3 c4 a4','c3 g3 e4','g2 d3 b3','a2 e3 c4'],v:[mel('copo',.034,'c6/2 a5/2 | b5/3 d6 | c6/2 e5/2 | -/4 | a5/2 c6/2 | g5/3 e5 | d5/2 g5/2 | a5/4'),mel('corda',.04,'-/4 | -/2 g5/.5 a5/.5 b5 | -/4 | e5/.5 g5/.5 a5 c6/2 | -/4 | -/2 e5/.5 g5/.5 c6 | -/4 | e5/.5 c5/.5 a4 -/2',{l:[1]}),arp('corda',.02,[0,1,2,1],1,2),man(.011),bx(.03,[0,2])]},
 // caverna: gotas, eco e um copo bem longe
 caverna:{b:60,c:4,n:2,h:['a2 e3 b3','g2 d3 a3','f2 c3 e4','e2 b2 g#3'],v:[mel('copo',.03,'e5/4 | d5/3 f5 | c5/2 b4/2 | b4/4'),mel('sino',.02,'-/1.5 e6/.5 -/2 | -/2.5 a5/1.5 | -/.5 c6/1 -/2.5 | -/3 b5'),mel('pinga',.026,'e6/.5 -/3 b5/.5 | -/1.5 d6/.5 -/2 | -/3 a5/.5 e6/.5 | -/.5 g#5/.5 -/3',{l:[1]}),man(.02),bx(.03,[0])]},
 // Lado Escuro: passos no escuro e uma melodia que procura a luz
 escuro:{b:72,c:4,n:3,h:['e3 b3 g4','c3 g3 e4','a2 e3 c4','b2 f#3 d#4','e3 b3 g4','g2 d3 b3','a2 e3 c4','b2 f#3 d#4'],v:[mel('copo',.03,'b4/3 e5 | g5/2 f#5/2 | e5/3 c5 | d#5/4 | b4/2 g5/2 | f#5/3 d5 | c5 e5 a5/2 | b5/4',{l:[0,1]}),mel('corda',.034,'-/2 e4 g4 | -/3 g4 | -/2 a4 c5 | -/4 | -/2 e4 b4 | -/3 d5 | -/2 c5 e5 | -/2 f#4/2',{l:[1,2]}),mel('pinga',.02,'e6/.5 -/3.5 | -/2.5 g6/.5 - | -/4 | -/1.5 f#6/.5 -/2 | -/3 b5/.5 -/.5 | -/4 | -/.5 e6/.5 -/3 | -/4',{l:[0,2]}),man(.018),bx(.032,[0,2.5]),bate('tambor',.045,'x.....x.',{l:[1,2]})]},
 // a cor voltando: os mesmos acordes, agora com sol
 escuroB:{b:96,c:4,n:3,h:['g3 d4 b4','e3 b3 g4','c3 g3 e4','d3 a3 f#4','g3 d4 b4','b2 f#3 d4','c3 g3 e4','d3 a3 f#4'],v:[mel('caixinha',.046,'d5 g5 b5/2 | a5 g5 e5/2 | g5 e5 c5 e5 | f#5/3 a5 | b5 a5 g5/2 | f#5 d5 b4/2 | e5 g5 c6 b5 | a5/4',{l:[0,1]}),mel('flauta',.022,'b4/4 | g4/4 | e5/4 | d5/4 | g5/4 | f#5/4 | e5/4 | f#5/4',{l:[1,2]}),arp('corda',.024,[0,1,2,1,0,1,2,1],.5,2),bx(.036,[0,2,3]),bate('tambor',.055,'x...x...',{l:[1,2]}),bate('chocalho',.011,'..x...x.'),man(.012)]},
 // invasão: aperta o passo, mas sem assustar
 invasao:{b:104,c:4,n:2,h:['a2 e3 c4','a2 e3 c4','f2 c3 ab3','e2 b2 g#3'],v:[arp('pinga',.04,[0,-1,1,0,-1,1,2,-1],.5,2),mel('flauta',.02,'a4/3 c5 | e5/3 - | f5/3 c5 | b4/4',{l:[1]}),bate('tambor',.13,'x..xx...'),bate('caixa',.02,'....x..x'),bx(.05,[0,1.5,2]),man(.014)]},
 // abertura: uma peça para cada cena
 a1:{b:100,c:3,n:1,h:['c3 g3 e4','b2 g3 d4','f3 c4 a4','c3 g3 e4','c3 g3 e4'],v:[mel('caixinha',.06,'e5 g5 c6 | b5/2 g5 | a5 c6 a5 | g5/3 | c6/3'),man(.013)]},
 a2:{b:138,c:3,n:1,h:['c3 g3 e4','f3 c4 a4','g3 d4 b4','c3 g3 e4','c3 g3 e4'],v:[mel('caixinha',.045,'e5 g5 c6 | a5 c6 f6 | d6 b5 g5 | c6 e6 g6 | c6/3'),mel('flauta',.026,'g5/3 | a5/3 | b5/3 | c6/3 | g5/3'),arp('marimba',.034,[0,1,2],1,2),bx(.045,[0]),bate('chocalho',.014,'x.x.x.')]},
 a3:{b:78,c:4,n:1,h:['a2 e3 c4','d3 a3 f4','e3 b3 g#4'],v:[mel('caixinha',.05,'e5 c5 b4 a4 | f5/2 d5 a4 | g#4/4'),man(.02),bx(.035,[0])]},
 a4:{b:62,c:4,n:1,h:['f2 c3 a3','e2 b2 g#3'],v:[mel('caixinha',.045,'-/.5 e5/1.5 c5 a4 | b4/4'),man(.024)]},
 a5:{b:108,c:4,n:1,h:['f2 c3 a3','g2 d3 b3','a2 e3 c4','c3 g3 e4'],v:[mel('flauta',.036,'c5 f5 a5/2 | b5 d6 g5/2 | c6/2 e6/2 | g6/4'),arp('marimba',.028,[0,1,2,1,0,1,2,1],.5,2),bx(.045,[0,2]),bate('tambor',.09,'x...x.x.'),man(.016)]},
 a6:{b:116,c:4,n:1,h:['a2 e3 c4','f2 c3 a3','e2 b2 g#3','a2 e3 c4'],v:[mel('pinga',.075,'a3/.5 -/.5 c4/.5 -/.5 e4/.5 d#4/.5 e4 | f4/.5 -/.5 c4/.5 -/.5 a3/.5 b3/.5 c4 | b3/.5 -/.5 g#3/.5 -/.5 e3 b3 | a3/4'),bx(.05,[0,2]),bate('caixa',.016,'..x...x.'),man(.012)]},
 a7:{b:96,c:3,n:1,h:['c3 g3 e4','b2 g3 d4','f3 c4 a4','c3 g3 e4','c3 g3 e4'],v:[mel('caixinha',.055,'e5 g5 c6 | b5/2 d6 | c6 a5 f5 | e6/3 | c6/3'),mel('flauta',.026,'c5/3 | d5/3 | f5/3 | g5/3 | e5/3'),arp('marimba',.024,[0,1,2],1,2),bx(.036,[0]),man(.02)]},
 // chegada ao Gelo Azul e final do capítulo 2
 b1:{b:102,c:4,n:1,h:['g2 d3 b3','a2 e3 c#4','d3 a3 f#4'],v:[mel('caixinha',.05,'d5 g5 b5/2 | c#6/2 e5 a5 | f#5/4'),arp('marimba',.026,[0,1,2,1,0,1,2,1],.5,2),bx(.042,[0,2]),man(.016)]},
 b2:{b:72,c:4,n:1,h:['d3 a3 f#4','b2 f#3 d4','g2 d3 b3'],v:[mel('sino',.04,'f#5/2 e5 c#5 | d5/2 b4/2 | d5/4'),man(.02)]},
 b3:{b:70,c:4,n:1,h:['g2 d3 b3','b2 f#3 d4','e2 b2 g3'],v:[mel('flauta',.03,'g4 b4 d5/2 | f#5/2 d5 b4 | e4/4'),arp('marimba',.024,[0,1,2,1],1,2),man(.02)]},
 b4:{b:112,c:4,n:1,h:['d3 a3 f#4','a2 e3 c#4','d3 a3 f#4','a2 e3 c#4'],v:[mel('caixinha',.05,'a5/.5 f#5/.5 d5 -/2 | e5/.5 c#5/.5 a4 -/2 | d5/.5 e5/.5 f#5/.5 g5/.5 a5 - | a5/4'),bx(.036,[0,2]),man(.012)]},
 fim2:{b:84,c:3,n:1,h:['d3 a3 f#4','c#3 a3 e4','g2 d4 b3','d3 a3 f#4','g2 d4 b3','d3 a3 f#4','a2 e3 c#4','d3 a3 f#4'],v:[mel('caixinha',.05,'f#5 a5 d6 | c#6/2 a5 | b5 d6 b5 | a5/3 | g5 b5 a5 | f#5/2 a5 | e5 c#5 e5 | d5/3'),mel('flauta',.024,'d5/3 | e5/3 | d5/3 | f#5/3 | d5/3 | d5/3 | c#5/3 | a4/3'),arp('marimba',.024,[0,1,2],1,2),bx(.036,[0]),man(.018)]}};
const MUS_CENA=['a1','a2','a3','a4','a5','a6','a7'],MUS_FILME={6:['escuroB','voo','fim2','fim2','b1'],2:['b1','b1','a6','a6','a6','b2','b2','b4'],3:['fim2','voo','fim2','fim2'],5:['fim2','voo','voo','a6','caverna','b4'],4:['a5','a5','voo','voo','voo']};
// o que toca em cada momento, em rodízio: um tema e depois a música calma, para não cansar
const RODA={1:['lua','passos'],2:['explorar','lua'],3:['coragem','lua'],4:['nave','lua'],gelo:['gelo','geloCalmo'],vale:['vale','valeB'],caverna:['caverna'],escuro:['escuro','caverna'],escuroCor:['escuroB','escuro'],livre:['lua','explorar','passos','nave']};
const roda=()=>S.cap===4?(corPct>12?'escuroCor':'escuro'):S.cap===2?'gelo':S.cap===3?(S.fora?'caverna':'vale'):!S.cap||S.voou?'livre':clamp(S.fase||1,1,4);

/* partitura de uma volta: lista de [tempo, instrumento, frequência, duração, volume] */
function partitura(T,n){const L=[],c=T.c,H=T.h.map(acorde);for(const z of T.v){if(z.l&&!z.l.includes(n)||z.se&&!z.se())continue;
  if(z.k==='mel'){let t=0;for(const w of z.s.split(' ')){if(w==='|')continue;const[a,d=1]=w.split('/');if(a!=='-')L.push([t,z.i,hz(a),+d,z.v]);t+=+d}continue}
  H.forEach((h,i)=>{const t=i*c;if(z.k==='manta')for(const f of h)L.push([t,z.i,f,c,z.v]);
   else if(z.k==='baixo')for(const b of z.p)L.push([t+b,z.i,h[0]<75?h[0]*2:h[0],1,b?z.v*.7:z.v]);
   else if(z.k==='arp')for(let j=0;j*z.q<c;j++){const x=z.p[j%z.p.length];if(x>=0)L.push([t+j*z.q,z.i,h[x]*z.m,z.q,j?z.v*.8:z.v])}
   else for(let j=0;j<z.s.length;j++)if(z.s[j]==='x')L.push([t+j*.5,z.i,0,.5,z.v])})}
 return L.sort((a,b)=>a[0]-b[0])}

/* maestro */
let toca=null,rodada='',iRoda=0,calmaria=0;
function abreTrilha(nome,ent=1.6){if(canal)somem(canal,Math.min(ent,2.2));canal=novoCanal(ent*.6);const T=TRILHAS[nome];toca={nome,T,n:0,i:0,L:T.livre?null:partitura(T,0),t0:AC.currentTime+.08,seg:0,k:0};if(T.livre){tAc=0;tMel=2;compasso=0}}
function escolhe(dt){if(hq)return hq.so?'invasao':hq.F.cine?MUS_FILME[hq.h][Math.max(0,hq.n)]:MUS_CENA[hq.F.i0+Math.max(0,hq.n)]||'titulo';if(!on)return'titulo';if(cheg)return toca?.nome;if(S.voo)return'voo';
 calmaria=ondas().length?5:Math.max(0,calmaria-dt);if(calmaria>0)return'invasao';
 const r=roda(),R=RODA[r];if(r!==rodada){rodada=r;iRoda=0}else if(toca?.acabou&&R[iRoda]===toca.nome)iRoda=(iRoda+1)%R.length;return R[iRoda]}
let alto=1;
function musica(dt){if(!AC||!MU||!som||!mus||AC.state!=='running')return;const q=escolhe(dt);if(!q)return;
 if(!toca||q!==toca.nome)abreTrilha(q,hq&&!hq.so?.5:q==='invasao'?.9:2.2);
 const al=!hq&&(!$('pop').hidden||(on&&paused&&!cheg&&!dlg))?.45:1;if(al!==alto){alto=al;MU.gain.setTargetAtTime(al,AC.currentTime,.25)}
 const T=toca.T,ag=AC.currentTime;
 if(T.livre){toca.seg+=dt;if(toca.seg>T.livre)toca.acabou=1;return sorteia(T.a,dt)}
 const s=60/T.b,tot=T.h.length*T.c;if(ag>toca.t0+(toca.L[toca.i]?.[0]??tot)*s+.6)toca.t0+=ag-(toca.t0+(toca.L[toca.i]?.[0]??tot)*s); // ficou parada em outra aba
 for(;;){const e=toca.L[toca.i];if(!e){if(toca.t0+tot*s>ag+.3)return;toca.t0+=tot*s;toca.i=0;if(++toca.n>=T.n){toca.n=0;toca.acabou=1;if(on&&!hq&&RODA[rodada]?.length>1&&RODA[rodada].includes(toca.nome))return}toca.L=partitura(T,toca.n);continue}
  const t=toca.t0+e[0]*s;if(t>ag+.3)return;toca.i++;INST[e[1]](canal,Math.max(t,ag+.01),e[2],e[3]*s,e[4])}}
let compasso=0,tAc=0,tMel=2;
function sorteia(A,dt){const ac=A[compasso%A.length];
 if((tAc-=dt)<=0){tAc=7;compasso++;for(const f of A[compasso%A.length]){const g=AC.createGain(),t=AC.currentTime,d=9.4;g.gain.value=0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.022,t+2.2);g.gain.setValueAtTime(.022,t+d-2.6);g.gain.linearRampToValueAtTime(0,t+d);g.connect(canal.p);for(const q of[-3,3]){const o=AC.createOscillator();o.type='triangle';o.frequency.value=f;o.detune.value=q;o.connect(g);o.start(t);o.stop(t+d)}}}
 if((tMel-=dt)<=0){tMel=[.8,.8,1.6,1.6,2.4,3.2][Math.random()*6|0];const f=ac[1+Math.random()*3|0]*(Math.random()<.35?4:2);for(let i=0;i<3;i++)nota(f,1.3,'sine',.028/(1+i*1.4),i*.42,0,canal.g)}}
const ligaMus=()=>{mus=!mus;try{localStorage.setItem('crayonmoon-mus',mus?'1':'0')}catch(e){}if(MU)MU.gain.setTargetAtTime(mus?alto:0,AC.currentTime,.15);if(mus)toca=null};
// o navegador só libera som depois do primeiro toque
addEventListener('pointerdown',()=>wake(),{capture:true});addEventListener('keydown',()=>wake(),{capture:true});
