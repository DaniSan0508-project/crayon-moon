/* ---------- som ---------- */
let AC,MG,MF;
// uma nota curta: efeitos e melodia
const nota=(f,d=.12,ty='triangle',v=.07,at=0,f2)=>{if(!AC||!som)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(MG);o.start(t);o.stop(t+d)};
const wake=()=>{try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=som?1:0;MG.connect(AC.destination);MF=AC.createBiquadFilter();MF.type='lowpass';MF.frequency.value=850;MF.connect(MG)}if(AC.state==='suspended')AC.resume()}catch(e){}};
let lastS={};const sfx=k=>{const n=performance.now();if(n-(lastS[k]||0)<90)return;lastS[k]=n;({tap(){nota(620,.07)},ok(){nota(520,.09);nota(780,.12,'triangle',.07,.07)},no(){nota(190,.18,'square',.03)},pick(){nota(1100,.04,'square',.01)},drop(){nota(880,.08,'sine',.04);nota(1170,.1,'sine',.04,.06)},done(){[523,659,784,1046].forEach((f,i)=>nota(f,.18,'triangle',.06,i*.08))},laser(){nota(1300,.14,'sawtooth',.016,0,260)},hit(){nota(150,.12,'square',.03,0,60)},sirene(){for(let i=0;i<3;i++){nota(480,.45,'square',.05,i*.95,840);nota(840,.45,'square',.05,i*.95+.46,480);nota(120,.8,'triangle',.09,i*.95,100)}},alerta(){for(let i=0;i<2;i++)nota(740,.17,'square',.045,i*.26)},alarm(){for(let i=0;i<4;i++)nota(i%2?440:587,.2,'square',.03,i*.2)},boom(){nota(110,.6,'sawtooth',.07,0,30)},motor(){nota(70,.35,'sawtooth',.05,0,48)}})[k]()};
// música calma: acordes longos que entram devagar e notinhas com eco
const CALMO=[[130.8,196,246.9,329.6],[110,164.8,196,261.6],[87.3,130.8,174.6,220],[98,146.8,196,293.7]],TENSO=[[110,164.8,220,261.6],[87.3,130.8,174.6,207.7]];
let compasso=0,tAc=0,tMel=2;
const manta=(f,d,v)=>{const t=AC.currentTime,g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+2.2);g.gain.setValueAtTime(v,t+d-2.6);g.gain.linearRampToValueAtTime(0,t+d);g.connect(MF);for(const q of[-3,3]){const o=AC.createOscillator();o.type='triangle';o.frequency.value=f;o.detune.value=q;o.connect(g);o.start(t);o.stop(t+d)}};
const musica=dt=>{if(!AC||!som)return;const A=ondas().length?TENSO:CALMO,ac=A[compasso%A.length];
 if((tAc-=dt)<=0){tAc=7;compasso++;for(const f of A[compasso%A.length])manta(f,9.4,.022)}
 if((tMel-=dt)<=0){tMel=[.8,.8,1.6,1.6,2.4,3.2][Math.random()*6|0];const f=ac[1+Math.random()*3|0]*(Math.random()<.35?4:2);for(let i=0;i<3;i++)nota(f,1.3,'sine',.028/(1+i*1.4),i*.42)}};
