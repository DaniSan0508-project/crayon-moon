/* ---------- giz de cera ---------- */
let _s=7;const sr=()=>(_s=_s*16807%2147483647)/2147483647;
const mix=(h,k)=>{if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1),16),t=k>0?255:0,a=Math.abs(k);return'#'+[16,8,0].map(s=>Math.round((n>>s&255)*(1-a)+t*a).toString(16).padStart(2,'0')).join('')};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const grain=mk(160,160);{const g=grain.getContext('2d');for(let i=0;i<2300;i++){g.fillStyle=`rgba(0,0,0,${.15+sr()*.5})`;g.fillRect(sr()*160,sr()*160,1+sr()*1.6,1+sr()*1.2)}}
class Pen{
 constructor(c,w=1){this.c=c;this.w=w}
 j(a){return(sr()-.5)*2*a*this.w}
 oval(x,y,rx,ry=rx,a0=0,a1=TAU){const n=Math.max(8,Math.round((rx+ry)*.6)),p=[],k=sr()*6,full=a1-a0>6.2;for(let i=0;i<(full?n:n+1);i++){const a=a0+(a1-a0)*i/n,w=1+Math.sin(a*2+k)*.025*this.w;p.push([x+Math.cos(a)*rx*w+this.j(.4),y+Math.sin(a)*ry*w+this.j(.4)])}return p}
 poly(...q){const p=[];q.forEach((a,i)=>{const b=q[(i+1)%q.length],n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/7));for(let k=0;k<n;k++)p.push([a[0]+(b[0]-a[0])*k/n+this.j(.6),a[1]+(b[1]-a[1])*k/n+this.j(.6)])});return p}
 rect(x,y,w,h){return this.poly([x,y],[x+w,y],[x+w,y+h],[x,y+h])}
 path(p,close=1){const c=this.c,n=p.length;c.beginPath();if(close){c.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);for(let i=0;i<n;i++){const b=p[(i+1)%n];c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+b[0])/2,(p[i][1]+b[1])/2)}c.closePath()}else{c.moveTo(...p[0]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);c.lineTo(...p[n-1])}}
 fill(p,col){const c=this.c;let a=1e9,b=1e9,d=-1e9,e=-1e9;for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);d=Math.max(d,x);e=Math.max(e,y)}
  c.save();c.translate(this.j(.7)+.5,this.j(.6)+.4);this.path(p);c.fillStyle=col;c.fill();c.clip();const w=d-a,h=e-b;
  c.lineWidth=2.1;c.lineCap='round';for(let i=-h;i<w;i+=3.6){const f=(i+h)/(w+h);c.strokeStyle=mix(col,f>.55?-.17:f<.28?.3:-.07);c.globalAlpha=.65;c.beginPath();c.moveTo(a+i+this.j(1.4),e+2);c.lineTo(a+i+h*.9+this.j(1.4),b-2);c.stroke()}c.restore()}
 line(p,col=INK,w=2.2,close=0){const c=this.c;c.strokeStyle=col;c.lineCap=c.lineJoin='round';this.path(p,close);c.lineWidth=w;c.stroke();c.save();c.translate(this.j(.6),this.j(.6));c.globalAlpha*=.55;c.lineWidth=w*.6;this.path(p,close);c.stroke();c.restore()}
 shape(p,col,w=2.2,ink=INK){this.fill(p,col);this.line(p,ink,w,1)}
 dot(x,y,r,col=INK){this.c.fillStyle=col;this.path(this.oval(x,y,r));this.c.fill()}
 heart(x,y,s,col){this.shape([[x,y+s],[x-s,y],[x-s*.9,y-s*.8],[x-s*.3,y-s*.8],[x,y-s*.2],[x+s*.3,y-s*.8],[x+s*.9,y-s*.8],[x+s,y]],col,1.6)}
 star(x,y,s,col){const p=[];for(let i=0;i<10;i++){const a=i*TAU/10-TAU/4,r=i%2?s*.45:s;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}this.shape(this.poly(...p),col,1.4)}
}
const Q=2.6;
// cada desenho guarda a receita, para poder ser refeito maior no filme
function pintaF(o,i,q){_s=101+i*977+o.w*31+o.h;const c=mk(o.w*q,o.h*q),g=c.getContext('2d');g.scale(q,q);g.translate(o.ax,o.ay);o.fn(new Pen(g),i);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';g.globalAlpha=.42;const m=g.createPattern(grain,'repeat');if(q!==Q)m.setTransform(new DOMMatrix().scale(q/Q));g.fillStyle=m;g.fillRect(0,0,o.w*q,o.h*q);return c}
function spr(w,h,ax,ay,frames,fn){const o={w,h,ax,ay,fn};o.f=w===460?Array(frames).fill(null):Array.from({length:frames},(_,i)=>pintaF(o,i,Q));return o}
const L=(a,b,c,d)=>[[a,b],[(a+c)/2+(sr()-.5),(b+d)/2+(sr()-.5)],[c,d]];

/* bonecos: 0-1 parado, 2-5 andando, 6-7 trabalhando */
// batedor: explorador montado num cavalinho caramelo
function cavaleiro(p,f){const anda=f>1&&f<6,k=f-2,olha=f>5,b=anda?[0,-3,-1,-4][k]:0,c=p.c,pata=(x,d)=>{p.line([[x,-13+b],[x+d*.45,-6+b*.5],[x+d,0]],'#a86a34',4.4);p.line([[x+d-1.5,0],[x+d+3,0]],INK,3.4)};
 const G=anda?[[-9,-3,9,3],[-2,3,2,-3],[8,3,-8,-2],[2,-3,-2,4]][k]:[0,0,0,0];pata(-13,G[0]);pata(11,G[2]);
 c.save();c.translate(0,b);const r=anda?[4,-2,-5,2][k]:f%2?1.5:0;
 p.line([[-17,-24],[-25,-27+r*.4],[-29,-16+r],[-25,-9+r]],'#fffaf0',5);p.line([[-17,-24],[-26,-28+r*.4],[-31,-15+r],[-26,-8+r]],INK,1.4);
 p.shape([[-19,-25],[-10,-29],[4,-28],[12,-30],[17,-44],[23,-47],[27,-34],[20,-18],[12,-11],[-8,-10],[-18,-13]],'#d9954f',2.4);
 p.shape([[17,-43],[20,-51],[27,-52],[34,-44],[37,-38],[33,-34],[26,-36],[21,-37]],'#d9954f',2.4);p.fill([[31,-44],[36,-39],[33,-35],[29,-38]],'#ffe3c4');p.shape(p.poly([20,-50],[21,-59],[26,-52]),'#d9954f',1.8);p.dot(27,-45,1.8);p.dot(34.5,-39.5,1,'#8a5230');p.line([[29,-36.5],[32,-36]],INK,1.4);
 for(const[x,y,d]of[[20,-52,-5],[16.5,-46,-6],[14,-39,-6],[12,-33,-5]])p.line([[x,y],[x+d,y+1.5],[x+d*.9,y+7]],'#fffaf0',4);
 p.line([[26,-37],[14,-31],[4,-31]],'#e4452c',1.8);
 p.shape([[-11,-29],[5,-28],[6,-17],[-2,-14],[-11,-17]],'#e4452c',2);p.star(-3,-21,3.6,'#ffe45c');
 c.restore();pata(-7,G[1]);pata(16,G[3]);c.save();c.translate(-3,b*1.3);
 p.line([[3,-30],[8,-23],[6,-16]],INK,3);p.shape(p.poly([-6,-40],[6,-40],[8,-27],[-8,-27]),'#3b8fd9',2.2);
 p.line(olha?[[4,-37],[12,-44],[16,-49]]:[[4,-36],[11,-31]],INK,2.4);
 p.shape(p.oval(0,-51,12,11.2),mix('#ffc93c',.22),2.3);p.dot(-3.6,-51,1.8);p.dot(5,-51,1.8);p.line([[-2.6,-46.6],[.8,-45],[4.2,-46.6]],INK,1.5);p.dot(-7.6,-47.6,1.7,'#ff9fa8');p.dot(8.4,-47.6,1.7,'#ff9fa8');
 p.shape(p.oval(0,-55,12.4,9,Math.PI,TAU),'#8a5230',2);p.line(L(-15,-55,16,-55),INK,2.6);p.shape(p.oval(-3.6,-58,3.8,3),'#a9dcf5',1.4);p.shape(p.oval(4.6,-58,3.8,3),'#a9dcf5',1.4);
 p.line([[-6,-41],[-14,-40+r*.4],[-20,-43+r]],'#e4452c',3.4);
 if(olha)p.shape(p.poly([8,-53],[20,-56],[21,-50],[8,-49]),'#8b5a34',1.7);
 c.restore()}
function boneco(t,p,f){
 if(t==='batedor')return cavaleiro(p,f);
 const c=p.c,col=U[t].cor,walk=f>1&&f<6,sw=walk?[-5,0,5,0][f-2]:0,bob=walk&&f%2?-2:0,work=f>5,up=f===6;
 if(t==='piloto'){
  p.shape(p.oval(0,-36,13,13),'#ffd9b0');p.dot(-5,-37,1.8);p.dot(5,-37,1.8);p.line([[-4,-31],[0,-29],[4,-31]],INK,1.6);
  p.shape(p.oval(0,-43,12,7,Math.PI,TAU),'#8b5a34',2);p.shape(p.oval(-5,-44,4,3),'#a9dcf5',1.5);p.shape(p.oval(5,-44,4,3),'#a9dcf5',1.5);
  p.line(p.oval(0,-34,18,18,Math.PI*.98,TAU*1.01),'#ffffff',2.4);
  p.shape(p.oval(0,-18,31,11),col);p.line(p.oval(0,-20,20,5),mix(col,.5),1.6,1);
  for(let i=-1;i<2;i++)p.dot(i*17,-15+Math.abs(i)*-1,3,(i+f)%2?'#ffe08a':'#e4452c');
  return}
 c.save();c.translate(0,bob);
 p.line(L(-4,-9,-5+sw,-bob),INK,2.8);p.line(L(4,-9,5-sw,-bob),INK,2.8);
 p.line([[-5+sw,-bob],[-9+sw,-bob]],INK,2.8);p.line([[5-sw,-bob],[9-sw,-bob]],INK,2.8);
 const coat=t==='cientista'||t==='medica'?'#ffffff':col;
 p.line(L(-6,-17,-13,-10+sw*.5),INK,2.4);
 p.shape(p.poly([-6,-22],[6,-22],[9,-7],[-9,-7]),coat);
 if(t==='medica')p.heart(0,-14,3.4,'#e4452c');if(t==='guarda')p.star(0,-14,4.5,'#ffe08a');if(t==='fazendeiro'){p.line(L(-4,-21,-4,-8),'#2a5fc0',2);p.line(L(4,-21,4,-8),'#2a5fc0',2)}
 // braço e ferramenta
 c.save();c.translate(6,-17);c.rotate(work?(up?-1.1:.45):0);p.line(L(0,0,9,2),INK,2.4);c.translate(9,2);
 if(t==='minerador'||t==='explorador'){p.line(L(0,7,0,-13),'#8b5a34',2.8);p.line([[-8,-9],[0,-14],[8,-9]],t==='minerador'?'#5d6780':'#8d96aa',3.4)}
 if(t==='fazendeiro'){p.line(L(0,9,0,-12),'#8b5a34',2.6);p.line([[-5,-17],[-5,-12],[5,-12],[5,-17]],'#5d6780',2);p.line(L(0,-12,0,-18),'#5d6780',2)}
 if(t==='foguista'){p.line(L(0,1,0,5),INK,2.2);p.shape(p.poly([-5,5],[5,5],[6,18],[-6,18]),'#5d6780',1.8);p.shape(p.poly([-3.4,7],[3.4,7],[4,16],[-4,16]),'#ffe45c',1.2);p.dot(0,12+f%2,2.2,'#ff8a24')}
 if(t==='construtor'){p.line(L(0,7,0,-9),'#8b5a34',2.8);p.shape(p.rect(-7,-15,14,7),'#8d96aa',1.8)}
 if(t==='cientista'){p.shape(p.poly([-2,-10],[2,-10],[6,1],[-6,1]),'#7be08a',1.8);p.dot(1,-3,1.3,'#fff')}
 if(t==='medica'){p.shape(p.rect(-6,0,12,9),'#e4452c',1.8);p.heart(0,4,2.4,'#ffffff')}
 if(t==='escudeiro'){p.line(L(0,6,0,-9),'#8b5a34',3);p.shape(p.oval(0,-13,5,6),'#c98f52',1.8)}
 if(t==='lancador'){p.line(L(0,7,0,-3),'#8b5a34',3);p.line([[-6,-13],[-4,-5],[0,-3],[4,-5],[6,-13]],'#8b5a34',3);p.line([[-6,-13],[0,-9],[6,-13]],'#e4452c',1.6);p.dot(0,-10,2.8,'#fff')}
 if(t==='guarda'){p.shape(p.poly([-3,-3],[12,-4],[12,0],[1,1],[0,6],[-4,6]),'#5d6780',1.8);p.dot(13,-2,2.2,'#ff4fa0')}
 c.restore();
 // cabeça grandona de gizinho
 p.shape(p.oval(0,-34,14.5,13.5),t==='cientista'||t==='medica'?mix(col,.45):mix(col,.22),2.4);
 p.dot(-5,-34,2.1);p.dot(5,-34,2.1);p.line([[-4,-28.5],[0,-26.5],[4,-28.5]],INK,1.7);p.dot(-9.5,-30,2,'#ff9fa8');p.dot(9.5,-30,2,'#ff9fa8');
 if(t==='explorador'){p.line(L(0,-47,2,-55),INK,2);p.shape(p.oval(2,-57,3.6),'#ffe08a',1.8);p.line(p.oval(0,-35,18,17),'#ffffff',2.2,1)}
 if(t==='fazendeiro'){p.shape(p.oval(0,-43,20,5),'#f5cf6a',2);p.shape(p.oval(0,-46,10,7,Math.PI,TAU),'#f5cf6a',2);p.line(L(-9,-45,9,-45),'#e4452c',2)}
 if(t==='minerador'){p.shape(p.oval(0,-41,15,11,Math.PI,TAU),'#ffd23c',2.2);p.shape(p.oval(0,-46,4.4),'#ffffff',1.8)}
 if(t==='construtor'){p.shape(p.oval(0,-41,14,11,Math.PI,TAU),'#ff8a3c',2.2);p.line(L(-18,-41,18,-41),INK,3);p.line(L(0,-52,0,-42),'#ffffff',2)}
 if(t==='cientista'){for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;p.line(L(Math.cos(a)*13,-35+Math.sin(a)*12,Math.cos(a)*20,-36+Math.sin(a)*19),'#ffffff',3.2)}p.line(p.oval(-5,-34,4.6),INK,1.5,1);p.line(p.oval(5,-34,4.6),INK,1.5,1)}
 if(t==='foguista'){p.shape(p.oval(0,-41,15.5,11,Math.PI,TAU),'#8a4a2c',2.2);p.shape([[-17,-38],[-15,-44],[0,-46],[15,-44],[17,-38],[0,-39]],'#fff3dc',2);p.shape([[-5,-51],[-6,-58],[-1,-61],[1,-68],[6,-60],[6,-54],[0,-50]],'#ff8a24',1.8);p.line([[-9,-23],[0,-20.5],[9,-23]],'#ffd23c',4.4)}
 if(t==='medica'){p.shape(p.poly([-11,-43],[11,-43],[9,-52],[-9,-52]),'#ffffff',2);p.heart(0,-48,3.2,'#e4452c')}
 if(t==='escudeiro'){p.shape(p.oval(0,-40,16,13,Math.PI,TAU),'#aab2c4',2.2);p.line(L(-20,-40,20,-40),INK,3);p.shape(p.oval(0,-54,3.4),'#1d2350',1.4);p.shape(p.oval(-13,-14,10,12),'#d5dae6',2.2);p.shape(p.oval(-13,-14,3.4),'#e4452c',1.6)}
 if(t==='lancador'){p.shape(p.oval(0,-41,14,10,Math.PI,TAU),'#e4452c',2.2);p.line(L(2,-41,20,-39),INK,3.2);p.dot(0,-51,2.2,'#fff');p.shape(p.oval(-11,-13,6,7),'#c98f52',1.8);p.dot(-13,-19,2.6,'#fff');p.dot(-8,-20,2.6,'#ff9fcb')}
 if(t==='guarda'){p.shape(p.oval(0,-39,16,14,Math.PI,TAU),'#23409c',2.2);p.star(0,-46,4.6,'#ffe08a');p.shape(p.oval(-13,-13,7,9),'#a9dcf5',2)}
 c.restore()}
// borracha: rabisco guloso com canudo
function arteBorracha(p,f,c1='#ff9fb8',c2='#5b83ea'){const s=f%2?3:-3;for(const x of[-18,-4,12])p.line([[x,-12],[x+s*.6,-5],[x+s,0],[x+s+5,0]],INK,2.6);p.shape(p.poly([-34,-14],[-27,-52],[26,-52],[20,-14]),c1,2.8);p.shape(p.poly([-34,-14],[-30,-33],[-2,-33],[-7,-14]),c2,2.4);
  p.shape(p.oval(2,-40,6.4,5.6),'#ffffff',1.8);p.shape(p.oval(17,-40,6.4,5.6),'#ffffff',1.8);p.dot(4,-39,2.5,'#c42410');p.dot(19,-39,2.5,'#c42410');p.line(L(-5,-50,8,-45),INK,3);p.line(L(25,-50,13,-45),INK,3);p.line([[12,-26],[28,-27],[37,-19],[44,-10]],INK,6);p.line([[12,-26],[28,-27],[37,-19],[44,-10]],'#ffe45c',3);for(let i=0;i<5;i++)p.dot(-38-sr()*10,-6-sr()*16,1.4+sr()*1.6,'#ffd0dc')}
// segurança: borracha grandona de terno, gravata, óculos escuros e ponto no ouvido
function arteSeg(p,f){const s=f%2?3:-3;for(const x of[-15,12]){p.line([[x,-14],[x+s*.5,-6],[x+s,0]],INK,5);p.line([[x+s-3,0],[x+s+6,0]],INK,4)}
 p.shape(p.poly([-28,-12],[-25,-66],[27,-66],[24,-12]),'#ff9fb8',2.8);p.shape(p.poly([-28.5,-12],[-26.5,-38],[26,-38],[24.5,-12]),'#2b2f45',2.6);p.shape(p.poly([-7,-38],[9,-38],[1,-17]),'#ffffff',1.8);p.shape(p.poly([-2,-37],[4,-37],[5.5,-25],[1,-19],[-3,-25]),'#e4452c',1.6);
 p.shape(p.rect(-15,-57,17,9),'#1d2350',1.8);p.shape(p.rect(6,-57,17,9),'#1d2350',1.8);p.line(L(1,-53,7,-53),INK,2.6);p.line(L(-25,-55,-14,-53),INK,2.4);p.line(L(-12,-55,-8,-51),'#8fb0f5',2);p.line(L(9,-55,13,-51),'#8fb0f5',2);p.line([[-4,-43],[4,-44],[12,-42]],INK,2.4);
 p.line([[-26,-52],[-31,-47],[-27,-43],[-31,-39],[-28,-36]],'#cfd6f5',1.8);p.line([[-26,-32],[-10,-24+s*.3],[12,-28]],INK,7);p.line([[26,-32],[10,-23],[-10,-27-s*.3]],INK,7);p.dot(13,-28,3.6,'#ff9fb8');p.dot(-11,-27,3.6,'#ff9fb8')}
function robo(t,p,f){if(t==='seguranca')return arteSeg(p,f);if(t==='sugadora'){p.c.scale(.54,.54);arteBorracha(p,f,'#fff3d6','#5fbf8a');p.shape(p.oval(-3,-53,19,12,Math.PI,TAU),'#ffd23c',2.4);p.line(L(-26,-53,22,-53),INK,3.4);return}if(t==='borracha'){p.c.scale(.64,.64);return arteBorracha(p,f)}
 const K='#3a3f58',w=f%2?1.5:-1.5;
 if(t==='robozinho'){p.shape(p.oval(-9,-3,5,4),'#5d6780',2);p.shape(p.oval(9,-3,5,4),'#5d6780',2);p.shape(p.rect(-14,-28,28,23),K);p.line(L(0,-28,w,-37),INK,2);p.dot(w,-38,3,'#e4452c');p.shape(p.oval(0,-19,8,5.5),'#ffffff',1.6);p.dot(w,-19,3.4,'#e4452c');p.line([[-7,-10],[-3,-12],[0,-9],[4,-12],[7,-10]],'#ffffff',1.7);p.line(L(-14,-18,-21,-14+w*2),INK,2.6);p.line(L(14,-18,21,-14-w*2),INK,2.6)}
 if(t==='serra'){const q=[];for(let i=0;i<20;i++){const a=i*TAU/20+f*.16,r=i%2?12:20;q.push([Math.cos(a)*r,-18+Math.sin(a)*r])}p.shape(p.poly(...q),'#aab2c4');p.shape(p.oval(0,-18,9),K,1.8);p.dot(-3.5,-19,2.4,'#ff5a42');p.dot(3.5,-19,2.4,'#ff5a42');p.line(L(-6,-24,-1,-21),'#fff',1.5);p.line(L(6,-24,1,-21),'#fff',1.5)}
 if(t==='tanque'){p.shape(p.oval(0,-8,30,10),'#2a2e44');for(let i=-2;i<3;i++)p.shape(p.oval(i*10+w,-8,4),'#8d96aa',1.4);p.shape(p.poly([-22,-16],[22,-16],[15,-36],[-15,-36]),'#6b3140');p.shape(p.rect(12,-31,22,7),K,2);p.dot(-5,-26,3.4,'#ffe08a');p.dot(5,-26,3.4,'#ffe08a');p.line(L(-10,-32,-2,-29),INK,2.4);p.line(L(10,-32,2,-29),INK,2.4)}
 if(t==='robozao'){p.shape(p.rect(-22,-16+w,14,16-w),'#5d6780');p.shape(p.rect(8,-16-w,14,16+w),'#5d6780');p.shape(p.rect(-32,-68,64,54),'#8e2a34');p.shape(p.rect(-20,-96,40,28),K);p.dot(-9,-83,5,'#ffe08a');p.dot(9,-83,5,'#ffe08a');p.dot(-9,-83,2);p.dot(9,-83,2);p.line(L(-17,-93,-4,-88),'#e4452c',3);p.line(L(17,-93,4,-88),'#e4452c',3);const m=[];for(let i=0;i<9;i++)m.push([-20+i*5,i%2?-32:-42]);p.shape(p.rect(-22,-46,44,18),'#ffffff',2);p.line(m,INK,2);p.line(L(-32,-58,-48,-40+w*3),INK,6);p.line(L(32,-58,48,-40-w*3),INK,6);p.shape(p.oval(-49,-34+w*3,8),'#5d6780');p.shape(p.oval(49,-34-w*3,8),'#5d6780')}}
const flag=(p,x,y,h,col,f)=>{p.line(L(x,y,x,y-h),INK,2.2);p.shape(p.poly([x,y-h],[x+17,y-h+5+(f?1.5:-1)],[x,y-h+11]),col,1.8)};
const planta=(p,x,y,s,fruit)=>{p.line(L(x,y,x,y-s),'#2f7d3a',2.2);p.shape(p.oval(x-s*.38,y-s*.7,s*.36,s*.2),'#4fbf57',1.4);p.shape(p.oval(x+s*.38,y-s*.85,s*.36,s*.2),'#4fbf57',1.4);if(fruit)p.shape(p.oval(x,y-s*1.05,s*.24),fruit,1.4)};
// a nave ganha corpo em três etapas, sempre pensando no frio: 1 casco forrado, 2 motor que aquece as paredes, 3 asas e cachecol
const floco=(p,x,y,r)=>{for(let i=0;i<3;i++){const a=i*Math.PI/3+.2;p.line(L(x-Math.cos(a)*r,y-Math.sin(a)*r,x+Math.cos(a)*r,y+Math.sin(a)*r),'#5cb8e8',2)}};
const cachecol=(p,s)=>{p.shape([[17,-74],[30+s,-66],[34+s*2,-50],[24+s*2,-47],[21+s,-60],[13,-68]],'#3fae82',2.2);p.line(L(27+s,-58,33+s,-60),'#fffaf0',2.6);p.shape([[-21,-82],[0,-76],[21,-82],[23,-72],[0,-65],[-23,-72]],'#3fae82',2.4);for(const x of[-13,0,13])p.line(L(x,-78+Math.abs(x)*-.18,x,-68+Math.abs(x)*-.2),'#fffaf0',2.8)};
function arteNave(p,f,et){const cor=et>2?'#ffc93c':'#f7f3ea';
 p.line(L(-20,-14,-34,8),INK,4);p.line(L(20,-14,34,8),INK,4);p.shape(p.oval(-35,9,8,4),'#8d96aa');p.shape(p.oval(35,9,8,4),'#8d96aa');
 if(et>2){p.shape([[-20,-62],[-52,-26],[-58,-4],[-46,-8],[-20,-20]],'#e4452c',2.8);p.shape([[20,-62],[52,-26],[58,-4],[46,-8],[20,-20]],'#e4452c',2.8);p.star(-41,-20,6,'#ffe45c');p.star(41,-20,6,'#ffe45c')}
 if(et>1){p.shape(p.poly([-15,-14],[15,-14],[20,4],[-20,4]),'#5d6780',2.6);p.shape(p.oval(0,5,17,5),'#ff5fb0',2);p.shape(p.rect(-31,-46,11,32),'#8d96aa',2.2);p.shape(p.rect(20,-46,11,32),'#8d96aa',2.2);p.shape(p.oval(-25,-47,6,5),'#ff5fb0',1.8);p.shape(p.oval(25,-47,6,5),'#ff5fb0',1.8)}
 p.shape([[-22,-13],[-25,-48],[-18,-82],[0,-108],[18,-82],[25,-48],[22,-13],[0,-9]],cor,2.8);
 for(const[a,b,c,e]of[[-23,-40,-12,-16],[-22,-24,-19,-15],[23,-40,12,-16],[22,-24,19,-15],[-23,-28,-14,-42],[-20,-15,-5,-36],[23,-28,14,-42],[20,-15,5,-36]])p.line(L(a,b,c,e),et>2?'#d99a1e':'#c9b99a',1.3); // costura do forro
 if(et>1)for(const s of[-1,1])p.line([[s*17,-16],[s*20,-34],[s*18,-52],[s*15,-68]],'#ff8a24',3.2); // calor do motor subindo pelas paredes
 if(et>2){p.shape([[-17,-83],[0,-108],[17,-83],[0,-78]],'#e4452c',2.4);p.shape(p.poly([-24,-34],[24,-34],[23,-24],[-23,-24]),'#3b8fd9',2.2);flag(p,0,-107,13,'#ff9fcb',f);cachecol(p,f?1.6:-1.2)}
 p.shape(p.oval(0,-60,12),'#8fd3f5',2.6);p.line(p.oval(-3,-62,6,6,3.3,4.6),'#fff',2.2);
 if(et<3)for(const y of[-44,-32,-20])p.dot(-14,y,1.7),p.dot(14,y,1.7)}
// jardim em três fases: broto, arbusto e árvore florida (rosa, amarela ou lilás)
function arteJardim(p,f,fase,v){const cor=['#ff9fcb','#ffd64f','#b79cf5'][v],s=f?1.4:-1.4,pet=(x,y,r=3)=>{for(let i=0;i<5;i++)p.shape(p.oval(x+Math.cos(i*TAU/5)*r,y+Math.sin(i*TAU/5)*r,r*.8),'#ffffff',1);p.dot(x,y,r*.55,'#ffe45c')};
 p.shape(p.oval(0,1,fase===3?30:19,fase===3?9:7),'#8a5230',2.2);
 if(fase===1){p.line([[0,0],[s*.5,-12],[s,-22]],'#3f9a58',3);p.shape([[s,-22],[s-8,-32],[s-16,-28],[s-8,-20]],'#7bd089',1.8);p.shape([[s,-22],[s+8,-34],[s+17,-30],[s+8,-20]],'#7bd089',1.8);return}
 if(fase===2){p.line(L(0,0,s*.4,-20),'#8a5230',4.5);p.shape([[-24+s,-16],[-28+s,-32],[-14+s,-46],[4+s,-48],[20+s,-42],[27+s,-28],[20+s,-14],[0,-10]],'#6cc47c',2.4);for(const[x,y]of[[-14,-28],[2,-38],[14,-24]])p.shape(p.oval(x+s,y,4),cor,1.4);return}
 p.shape([[-7,2],[-5,-24],[-15,-44],[-9,-46],[0,-32],[8,-50],[14,-47],[6,-24],[9,2]],'#8a5230',2.6);
 for(const[x,y,a,b,k]of[[-26,-58,24,19,-.12],[26,-60,24,19,-.12],[0,-52,27,18,-.05],[-12,-82,24,19,0],[16,-84,22,18,0],[1,-98,17,13,.22]])p.shape(p.oval(x+s*(1-y/110),y,a,b),k?mix(cor,k):cor,2.4);
 for(const[x,y]of[[-32,-62],[-10,-50],[22,-54],[34,-68],[-16,-86],[8,-76],[18,-92],[-2,-102]])pet(x+s*(1-y/110),y);
 for(const[x,y]of[[-22,4],[20,6],[-6,8]])p.shape(p.oval(x,y,3.4,2),cor,1)}
// base das Borrachas: 1 bolinha de papel, 2 estojo; o nível 3 é a fábrica
const arteBase=[null,(p,f)=>{flag(p,2,-74,24,'#ff9fb8',f);p.shape([[-52,10],[-60,-14],[-48,-42],[-22,-64],[8,-76],[36,-60],[54,-34],[58,-8],[48,12],[0,18]],'#fffaf0',3);for(const q of[[-40,-30,-18,-44],[-18,-44,2,-34],[2,-34,22,-54],[22,-54,40,-36],[-46,-6,-30,-14],[34,-8,48,-20]])p.line(L(...q),'#b9b3a4',2.2);for(let i=0;i<3;i++)p.line(L(-34+i*4,-24+i*7,-14+i*3,-28+i*7),'#8fb4e8',1.6);p.shape([[-15,15],[-17,-8],[0,-22],[17,-8],[15,15]],'#2a2436',2.6);p.dot(-6,-4,3,'#ff5a42');p.dot(6,-4,3,'#ff5a42');p.line(L(-13,-11,-3,-8),'#ff5a42',2);p.line(L(13,-11,3,-8),'#ff5a42',2)},
 (p,f)=>{for(const[x,h,c]of[[-40,-104,'#ffd23c'],[-12,-114,'#4fbf57'],[18,-108,'#3b8fd9'],[44,-98,'#ff8a3c']]){p.shape(p.poly([x-8,-50],[x-8,h+16],[x+8,h+16],[x+8,-50]),c,2.4);p.shape(p.poly([x-8,h+16],[x,h],[x+8,h+16]),'#ffd9b0',2);p.dot(x,h+4,2.4,c)}
  p.shape([[-72,14],[-76,-30],[-66,-60],[0,-66],[66,-60],[76,-30],[72,14],[0,20]],'#d65f8a',3.2);p.line([[-74,-34],[0,-38],[74,-34]],'#fffaf0',4);const m=[];for(let i=0;i<17;i++)m.push([-64+i*8,i%2?-14:-2]);p.shape(p.poly([-66,-16],[66,-16],[62,2],[-62,2]),'#2a2436',2.4);p.line(m,'#ffe45c',3);p.shape(p.oval(68,-8,6,8),'#ffe45c',2);p.shape(p.poly([-46,-56],[-14,-46],[-18,-38],[-44,-40]),'#fff',2.2);p.shape(p.poly([46,-56],[14,-46],[18,-38],[44,-40]),'#fff',2.2);p.dot(-28,-45,4,'#e4452c');p.dot(28,-45,4,'#e4452c');flag(p,-66,-58,22,'#ff9fb8',f)}];
const predio={
 atelie(p,f){p.shape(p.poly([-38,8],[-36,-30],[36,-30],[38,8]),'#f7e3c4',2.8);p.shape([[-46,-26],[-30,-52],[0,-60],[30,-52],[46,-26],[0,-32]],'#9a63d6',2.8);for(const x of[-26,-9,9,26])p.line(L(x,-31,x*.7,-53),'#c9a7f0',2.4);p.shape(p.rect(-9,-18,18,26),'#8a5230',2.2);p.dot(5,-5,1.6,'#ffd23c');for(const x of[-25,25])p.shape(p.oval(x,-12,7,7),'#8fd3f5',2);for(const[x,y,c]of[[-34,6,'#ff9fcb'],[-24,9,'#ffd23c'],[30,8,'#5cc3f0']]){p.shape(p.oval(x,y,7),c,2);p.line([[x-5,y-2],[x,y+1],[x+5,y-3]],'#fffaf0',1.5)}p.line([[-14,-66],[14,-66]],INK,2);const s=f?1.5:-1.5;p.shape([[-9+s,-65],[9+s,-65],[8+s,-52],[-8+s,-52]],'#e4452c',1.8);p.line(L(s,-64,s,-53),'#fffaf0',2)},
 gigante:(p,f)=>predio.fogueira(p,f),
 fogueira(p){for(let i=0;i<9;i++){const a=i*TAU/9;p.shape(p.oval(Math.cos(a)*21,1+Math.sin(a)*10,6,4.6),'#8d96aa',1.8)}p.shape(p.poly([-17,1],[-14,-5],[17,3],[14,8]),'#8a5230',2);p.shape(p.poly([17,-1],[13,-6],[-17,4],[-13,9]),'#a86a3c',2)},
 ninho(p,f){p.shape(p.poly([-44,12],[-50,-34],[50,-34],[44,12]),'#ff9fb8',2.8);p.shape(p.poly([-50,-34],[-34,-54],[34,-54],[50,-34]),'#ffd0dc',2.6);p.shape(p.poly([-47,-12],[47,-12],[44,12],[-44,12]),'#5b83ea',2.6);p.shape([[-18,12],[-20,-8],[0,-24],[20,-8],[18,12]],'#2a2436',2.6);p.dot(-7,-3,3,'#ff5a42');p.dot(7,-3,3,'#ff5a42');flag(p,-32,-52,22,'#e4452c',f);flag(p,30,-52,22,'#e4452c',f)},
 canudo(p,f){p.shape(p.oval(-4,8,34,10),'#6d7186',2);p.shape([[-26,6],[-28,-26],[-18,-34],[18,-34],[28,-26],[26,6]],'#d8f1fb',2.8);p.shape(p.poly([-25,4],[-26,-12+f*3],[26,-14-f*3],[25,4]),'#ff8a5e',1.6);p.dot(-10,-4-f*3,3,'#ffe45c');p.dot(9,-2+f*2,2.6,'#ff5fb0');p.shape(p.rect(-20,-41,40,8),'#ff9fb8',2.2);for(const[c,w]of[[INK,13],['#ffe45c',8]])p.line([[4,-38],[8,-78],[14,-88],[34,-92],[44,-80],[46,4]],c,w);for(let i=0;i<4;i++)p.line(L(41,-70+i*18,50,-66+i*18),'#e4452c',2.6)},
 apontador(p,f){p.shape(p.poly([-22,10],[-26,-52],[26,-52],[22,10]),'#8d96aa',2.8);p.shape(p.poly([-14,-46],[16,-40],[10,-2],[-16,-10]),'#e9edf5',2.4);p.dot(0,-24,3.4);p.shape(p.oval(0,-55,24,9),'#5d6780',2.6);p.shape(p.oval(0,-57,12,4.6),'#2a2436',2);p.line([[-6,-60],[-16,-72],[-6,-80+f*2],[6,-74],[2,-64]],'#ffd9b0',5);p.line([[-6,-60],[-16,-72],[-6,-80+f*2],[6,-74],[2,-64]],'#e4452c',1.6);p.dot(-9,2,2.6,'#ff5a42');p.dot(9,3,2.6,'#ff5a42')},
 jardim:(p,f)=>arteJardim(p,f,3,0),
 capsula(p,f){p.line(L(-34,-14,-50,8),INK,4);p.line(L(34,-14,50,8),INK,4);p.shape(p.oval(-51,9,8,4),'#8d96aa');p.shape(p.oval(51,9,8,4),'#8d96aa');flag(p,0,-98,24,'#e4452c',f);
  p.shape([[-42,2],[-44,-25],[-37,-60],[-20,-88],[0,-100],[20,-88],[37,-60],[44,-25],[42,2],[20,9],[0,11],[-20,9]],'#f7f3ea',2.8);p.shape(p.poly([-41,-44],[41,-44],[43,-30],[-43,-30]),'#e4452c');p.shape(p.oval(0,-64,14),'#8fd3f5',2.6);p.line(p.oval(-3,-67,7,7,3.3,4.6),'#ffffff',2.4);p.shape(p.poly([-13,9],[-13,-14],[0,-23],[13,-14],[13,9]),'#ffd23c',2.4);p.dot(7,-3,1.8);p.dot(-28,-12,3,'#2f56c8');p.dot(28,-12,3,'#2f56c8')},
 plantacao(p,f){p.shape(p.poly([-42,-24],[42,-24],[48,22],[-48,22]),'#8a5230',2.6);for(let i=0;i<3;i++)p.line(L(-43,-9+i*14,43,-9+i*14),'#5f3318',2.6);for(let r=0;r<3;r++)for(let i=0;i<5;i++)planta(p,-32+i*16+(f?.8:-.8),-8+r*14,13,['#e4452c','#ff8a24','#ffd23c'][(i+r)%3]);p.line(p.oval(0,4,56,58,Math.PI,TAU),'#ffffff',2);p.line(p.oval(-10,2,38,46,3.5,4.3),'#ffffff',2)},
 casinha(p,f){p.shape(p.oval(18,-42,5,9),'#8d96aa');p.line(p.oval(20+f,-57,4,3),'#ffffff',2,1);p.shape([[-30,6],[-32,-16],[-22,-36],[0,-46],[22,-36],[32,-16],[30,6],[0,10]],'#ff9fcb',2.6);p.shape(p.poly([-8,8],[-8,-12],[0,-18],[8,-12],[8,8]),'#8a5230');p.shape(p.oval(-19,-15,6),'#ffe08a',2);p.shape(p.oval(19,-15,6),'#ffe08a',2);p.heart(0,-30,5,'#e4452c')},
 deposito(p,f){for(const[x,y]of[[-22,2],[-8,4],[6,4],[20,2],[-15,-8],[0,-7],[14,-8],[-7,-18],[8,-18]]){p.shape(p.oval(x,y-6,7.6,6.6),'#d9a873',2);p.line(p.oval(x,y-6,3.6,3),'#8a5230',1.4,1)}p.line(L(-34,8,-34,-44),'#8a5230',4.6);p.line(L(34,8,34,-44),'#8a5230',4.6);p.shape([[-44,-38],[-30,-58],[0,-66],[30,-58],[44,-38],[0,-44]],'#e4452c',2.6);p.line([[-30,-56],[0,-64],[30,-56]],'#fffaf0',5);p.shape(p.poly([34,-44],[34,-58],[50+f*2,-52]),'#ffd23c',1.8)},
 mina(p){p.shape([[-52,10],[-50,-18],[-34,-48],[-14,-60],[4,-52],[24,-62],[42,-36],[52,-10],[52,10],[0,14]],'#b9764a',2.8);p.shape([[-24,12],[-24,-14],[-12,-30],[6,-30],[18,-14],[18,12]],'#2a2436',2.6);p.line([[-25,12],[-25,-15],[-11,-32],[6,-32],[20,-15],[20,12]],'#ffd23c',4);p.line(L(-14,14,-6,-6),'#8d96aa',2);p.line(L(8,14,2,-6),'#8d96aa',2);p.shape(p.poly([22,-8],[50,-8],[45,9],[27,9]),'#5d6780');p.shape(p.poly([25,-8],[31,-17],[38,-12],[44,-18],[48,-8]),'#e2603f',1.8);p.dot(30,12,4);p.dot(43,12,4);p.shape(p.oval(-36,-26,5,6),'#ff5fb0',1.6);p.shape(p.oval(26,-44,5,5),'#5cc3f0',1.6)},
 estufa(p,f){p.shape([[-46,8],[-46,-26],[-34,-48],[0,-60],[34,-48],[46,-26],[46,8]],'#bfeecb',2.8);for(let i=-2;i<3;i++)planta(p,i*17+(f?.7:-.7),4,20+(i&1)*7,['#e4452c','#ff8a24'][i&1]);p.line(L(-16,8,-14,-55),'#ffffff',2.4);p.line(L(16,8,14,-55),'#ffffff',2.4);p.line(L(-45,-24,45,-24),'#ffffff',2.4);p.shape(p.rect(-50,5,100,9),'#4aa84e')},
 oficina(p){p.shape(p.poly([-46,10],[-46,-38],[-16,-54],[-16,-38],[14,-54],[14,-38],[46,-54],[46,10]),'#3b8fd9',2.8);p.shape(p.rect(-22,-22,44,32),'#ffe08a');for(let i=0;i<3;i++)p.line(L(-21,-13+i*8,21,-13+i*8),'#c79528',2);const q=[];for(let i=0;i<16;i++){const a=i*TAU/16,r=i%2?8:12;q.push([33+Math.cos(a)*r,-24+Math.sin(a)*r])}p.shape(p.poly(...q),'#ff8a3c');p.dot(33,-24,3.5,'#fff');p.line(L(-38,-8,-30,-28),'#ffffff',4)},
 laboratorio(p,f){p.line(L(-28,-44,-34,-62),INK,2.6);p.shape(p.oval(-36,-66,12,6),'#ffffff');p.dot(-36,-73,2.6,'#e4452c');p.shape([[-44,8],[-46,-20],[-32,-46],[0,-56],[32,-46],[46,-20],[44,8]],'#b58be8',2.8);p.shape(p.rect(-48,3,96,10),'#6f43b0');p.shape(p.poly([-7,-46],[7,-46],[7,-32],[19,-8],[-19,-8],[-7,-32]),'#ffffff');p.shape(p.poly([-10,-24],[10,-24],[18,-9],[-18,-9]),'#7be08a',1.4);p.dot(-4,-15-f*2,2.2,'#fff');p.dot(5,-18+f*2,1.8,'#fff');p.shape(p.oval(33,-14,6),'#ffe08a',2)},
 enfermaria(p,f){p.shape(p.poly([-42,10],[-42,-34],[42,-34],[42,10]),'#ffffff',2.8);p.shape(p.poly([-48,-32],[0,-60],[48,-32]),'#f27fb2',2.8);p.heart(0,-41,8+f*.6,'#e4452c');p.shape(p.poly([-10,10],[-10,-14],[10,-14],[10,10]),'#8fd3f5');p.shape(p.rect(-34,-22,15,13),'#ffe08a',2);p.shape(p.rect(19,-22,15,13),'#ffe08a',2)},
 quartel(p,f){flag(p,0,-54,28,'#ffd23c',f);p.shape(p.rect(-50,-56,22,68),'#2f56c8',2.8);p.shape(p.rect(28,-56,22,68),'#2f56c8',2.8);p.shape(p.poly([-30,12],[-30,-44],[-18,-44],[-18,-54],[-6,-54],[-6,-44],[6,-44],[6,-54],[18,-54],[18,-44],[30,-44],[30,12]),'#5b83ea',2.8);p.shape([[-13,12],[-13,-10],[0,-22],[13,-10],[13,12]],'#8a5230');p.star(0,-32,7,'#ffe08a');for(const x of[-39,39]){p.shape(p.poly([x-15,-55],[x,-76],[x+15,-55]),'#e4452c');p.shape(p.rect(x-4,-40,8,12),'#1d2350',1.6)}},
 torre(p,f){p.shape(p.poly([-18,9],[-12,-48],[12,-48],[18,9]),'#f7f3ea',2.6);p.line(L(-16,-12,16,-12),'#ff5fb0',4);p.line(L(-14,-28,14,-28),'#ff5fb0',4);p.shape(p.oval(0,-50,19,7),'#5d6780');p.shape(p.oval(0,-64,12),'#ff5fb0',2.6);p.line(p.oval(-2,-66,6,6,3.3,4.6),'#ffffff',2.4);for(let i=0;i<5;i++){const a=Math.PI+i*Math.PI/4+f*.2;p.line(L(Math.cos(a)*16,-64+Math.sin(a)*16,Math.cos(a)*22,-64+Math.sin(a)*22),'#ff5fb0',2)}},
 hangar(p,f){p.shape([[-58,12],[-58,-20],[-42,-52],[0,-66],[42,-52],[58,-20],[58,12]],'#14a3a0',2.8);p.shape([[-40,12],[-40,-14],[-28,-36],[0,-44],[28,-36],[40,-14],[40,12]],'#1b2550',2.4);p.shape(p.oval(0,-16,10,9,Math.PI,TAU),'#a9dcf5',2);p.shape(p.oval(0,-11,24,8),'#ffd23c');p.dot(-12,-10,2.4,f?'#e4452c':'#fff');p.dot(0,-8,2.4,f?'#fff':'#e4452c');p.dot(12,-10,2.4,f?'#e4452c':'#fff');p.star(0,-54,6,'#ffe08a')},
 nave:(p,f)=>arteNave(p,f,3),
 fabrica(p,f){for(const x of[-50,-26,42]){p.shape(p.rect(x-8,-112+Math.abs(x)*.4,16,62),'#5d6780',2.8);p.shape(p.oval(x+4+f*2,-122+Math.abs(x)*.4,13,9),'#4a4458',2.2);p.shape(p.oval(x+16+f*3,-136+Math.abs(x)*.4,9,7),'#6d6680',2)}
  p.shape(p.poly([-76,16],[-76,-52],[-40,-70],[-40,-54],[0,-74],[0,-54],[40,-74],[76,-52],[76,16]),'#6b3140',3.2);p.shape(p.poly([-48,-44],[-16,-34],[-20,-22],[-46,-24]),'#ffe08a',2.6);p.shape(p.poly([48,-44],[16,-34],[20,-22],[46,-24]),'#ffe08a',2.6);p.dot(-30,-31,4.5,'#e4452c');p.dot(30,-31,4.5,'#e4452c');p.shape(p.rect(-46,-12,92,28),'#1b1626',2.6);const m=[];for(let i=0;i<13;i++)m.push([-46+i*7.6,i%2?0:-12]);p.shape([...m,[46,-14],[-46,-14]],'#ffffff',1.6);const n=[];for(let i=0;i<13;i++)n.push([-46+i*7.6,i%2?5:16]);p.shape([...n,[46,18],[-46,18]],'#ffffff',1.6)}
};
// plantação com a terra cansada
const terraSeca=(p,f)=>{p.shape(p.poly([-42,-24],[42,-24],[48,22],[-48,22]),'#b9a17c',2.6);for(const q of[[-36,-12,-18,-6,-10,-16],[2,-14,16,-4,32,-12],[-38,10,-20,4,-8,14],[8,12,22,4,40,12]])p.line([[q[0],q[1]],[q[2],q[3]],[q[4],q[5]]],'#8a6f49',2.4);for(const[x,y]of[[-28,-4],[-6,2],[18,-2],[34,10],[-20,16],[8,18]])p.line([[x,y],[x+1,y-9],[x+6+(f?1:0),y-10],[x+8+(f?1:0),y-5]],'#8f8a5a',2)};
const pedra={
 lenha(p,k){p.shape(p.poly([-22,-6],[14,-16],[18,-4],[-18,6]),'#a86a3c',2.4);p.shape(p.oval(16,-10,5.4,6.6),'#e0b27c',1.8);p.shape(p.poly([-14,4],[22,-4],[25,8],[-11,16]),'#8a5230',2.4);p.shape(p.oval(23,2,5.4,6.6),'#e0b27c',1.8)},
 fruta(p,k){p.shape([[-25,7],[-30,-8],[-20,-24],[-4,-31],[14,-28],[27,-14],[25,6],[0,11]],'#5cb870',2.6);p.shape([[-18,-6],[-14,-19],[-2,-24],[4,-15],[-6,-6]],'#7fd08c',1.4,'#4a9a5c');for(const[x,y]of[[-17,-3],[-8,-16],[3,-6],[13,-17],[17,-2],[-3,4],[6,-24]]){p.shape(p.oval(x+(k?.6:-.6),y,4.8),'#ff8a24',1.8);p.dot(x-1.4,y-1.6,1.3,'#ffe9c0')}},
 ferro(p,k){p.shape([[-24,6],[-27,-9],[-15,-24],[0,-20-k*3],[12,-27],[26,-10],[25,6],[0,10]],'#c25a3c',2.6);p.shape(p.poly([-14,2],[-10,-12],[1,-9],[0,4]),'#e88a5e',1.6);p.shape(p.poly([6,0],[10,-14],[19,-7],[17,3]),'#8f3823',1.6);p.dot(-16,-13,1.8,'#ffd9b0')},
 gelo(p,k){p.shape(p.poly([-25,7],[-20,-16],[-9,-20],[-4,7]),'#8fdcff',2.6);p.shape(p.poly([-9,9],[-8,-28-k*3],[8,-31],[11,9]),'#5cc3f0',2.6);p.shape(p.poly([9,8],[12,-13],[24,-15],[26,7]),'#b9ecff',2.6);p.line(L(-3,-22,-3,-4),'#ffffff',2.4);p.line(L(-17,-10,-17,1),'#ffffff',2)},
 cristal(p,k){p.shape(p.poly([-22,6],[-26,-14],[-19,-23],[-9,2]),'#ff8fcb',2.6);p.shape(p.poly([22,6],[27,-12],[19,-21],[9,2]),'#d63f98',2.6);p.shape(p.poly([-12,9],[-13,-22],[0,-40-k*3],[13,-22],[12,9]),'#ff5fb0',2.6);p.line([[0,-38],[0,-18],[0,7]],'#ffd0e8',2);p.line(L(-12,-21,0,-17),'#ffd0e8',1.6)},
 helio(p,k){p.shape(p.oval(0,3,28,9),'#6a4bc0',2.4);p.shape(p.oval(-10,-9-k*2,11),'#a98af5',2.4);p.shape(p.oval(10,-13+k*2,13),'#8f6cf0',2.4);p.shape(p.oval(0,-29-k*3,7),'#c9b6ff',2);p.dot(6,-18,2.6,'#fff');p.dot(-14,-13,2,'#fff')}
};
const achado={
 pagina(p,f){p.shape(p.poly([-15,4],[-12,-26],[15,-23],[12,8]),'#fffaf0',2.4);for(let i=0;i<3;i++)p.line(L(-8,-16+i*7,9,-14+i*7),'#5b83ea',1.7);p.star(13,-27+f*2,6,'#ffe45c')},
 bau(p){p.shape(p.poly([-20,8],[-20,-12],[20,-12],[20,8]),'#c98f52',2.6);p.shape([[-21,-11],[-18,-23],[0,-27],[18,-23],[21,-11]],'#e4452c',2.6);p.shape(p.rect(-5,-15,10,10),'#ffd23c',2)},
 mirante(p,f){p.line(L(-16,8,-3,-44),INK,3);p.line(L(16,8,3,-44),INK,3);p.line(L(-11,-10,11,-10),INK,2.4);p.line(L(-8,-24,8,-24),INK,2.4);p.shape(p.oval(0,-52,17,9),'#ffffff',2.6);p.line(L(0,-54,5,-68),INK,2.4);p.dot(5,-69,3.6,f?'#e4452c':'#ffe45c')},
 perdido(p,f){p.shape(p.poly([-28,8],[0,-32],[28,8]),'#ff8a3c',2.6);p.shape(p.poly([-9,8],[0,-14],[9,8]),'#1d2350',2);flag(p,0,-30,20,'#ffffff',f)}
};
const papel=p=>{for(let i=1;i<8;i++)p.line(L(4,i*21,236,i*21),'#cfe0f5',1.2)};
const dentro=(p,x,y,k,f)=>{const c=p.c;c.save();c.translate(x,y);c.scale(k,k);f();c.restore()};
const seta=(p,a,b,c,d)=>{p.line(L(a,b,c,d),'#3b8fd9',2.2);const q=Math.atan2(d-b,c-a);for(const s of[-.5,.5])p.line(L(c,d,c-Math.cos(q+s)*9,d-Math.sin(q+s)*9),'#3b8fd9',2.2)};
// páginas do caderno: cada uma traz um pedaço do projeto da nave
const paginas=[
 p=>{papel(p);dentro(p,96,142,1.12,()=>{p.shape([[-22,-13],[-25,-48],[-18,-82],[0,-108],[18,-82],[25,-48],[22,-13],[0,-9]],'#f7f3ea',2.8);for(const[x,y]of[[-15,-24],[-17,-38],[-17,-52],[-13,-68],[-6,-84],[6,-84],[13,-68],[17,-52],[17,-38],[15,-24],[0,-18]])p.shape(p.poly([x-4,y+5],[x-3,y-4],[x,y-7],[x+4,y-3],[x+4,y+5]),'#ff8fc8',1.4);p.shape(p.oval(0,-54,10),'#8fd3f5',2.4)});floco(p,48,72,9);floco(p,40,112,8);floco(p,146,24,8);seta(p,160,40,122,62);seta(p,166,104,128,104);dentro(p,196,144,1,()=>boneco('explorador',p,0));p.heart(200,34,10,'#e4452c');p.shape(p.oval(34,34,14),'#ffd23c')},
 p=>{papel(p);for(const x of[56,76,104,124])p.line([[x,40],[x-5,31],[x+4,22],[x-2,12]],'#ff8a24',3.4);dentro(p,90,92,1.9,()=>{p.shape(p.poly([-15,-34],[15,-34],[20,-8],[-20,-8]),'#5d6780',2);p.shape(p.oval(0,-8,17,5),'#ff5fb0',1.6);p.shape(p.poly([-13,-3],[13,-3],[5,18],[0,30],[-5,18]),'#ff8a24',1.8);p.shape(p.poly([-6,-2],[6,-2],[0,16]),'#ffe45c',1.4)});dentro(p,176,86,.8,()=>pedra.cristal(p,0));seta(p,152,74,126,66);p.c.globalAlpha=.22;p.star(202,128,20,'#ffd23c');p.c.globalAlpha=1;for(let i=0;i<6;i++)p.line(L(178+i*7,146,188+i*7,112),'#fffaf0',6);for(let i=0;i<9;i++)p.dot(180+sr()*44,146+sr()*12,1.4+sr()*1.8,'#b9bdca');p.star(214,28,9,'#ffd23c')},
 p=>{papel(p);dentro(p,112,144,1.15,()=>arteNave(p,0,3));floco(p,44,112,9);floco(p,180,60,8);floco(p,66,28,8);seta(p,34,38,64,84);seta(p,200,34,160,84);for(let i=0;i<8;i++)p.line(L(148+i*13,166,170+i*13,124),'#fffdf6',12);for(let i=0;i<12;i++)p.dot(142+sr()*90,142+sr()*18,1.4+sr()*2,'#b9bdca')}
];
const ceu=p=>{p.fill(p.rect(-4,-4,248,173),'#182258');for(let i=0;i<22;i++)p.dot(sr()*240,sr()*120,.8+sr()*1.4,'#ffe9a8')};
const luaPeq=(p,x,y,r)=>{p.shape(p.oval(x,y,r),'#c4c7d1',3);for(const[a,b,q]of[[-.35,-.3,.2],[.3,.1,.26],[-.1,.5,.16],[.35,-.5,.12]])p.shape(p.oval(x+a*r,y+b*r,q*r,q*r*.7),'#9095a6',1.8)};
// mapa dos planetas
function cartaz(p){const c=p.c;p.fill(p.rect(-6,-6,332,442),'#182258');for(let i=0;i<70;i++)p.dot(sr()*320,sr()*430,.8+sr()*1.6,'#ffe9a8');
 const P=[[66,368],[246,322],[84,242],[242,184],[82,112],[240,52]];for(let i=0;i<5;i++)for(let k=2;k<9;k++){const t=k/10,x=P[i][0]+(P[i+1][0]-P[i][0])*t,y=P[i][1]+(P[i+1][1]-P[i][1])*t-Math.sin(t*Math.PI)*10;p.line(L(x,y,x+4,y-1),'#fff',2.4)}
 luaPeq(p,66,368,36);dentro(p,66,342,.4,()=>predio.capsula(p,0));
 p.shape(p.oval(246,322,38),'#5cc3f0',3);p.shape([[212,308],[228,292],[262,288],[280,306],[262,312],[240,304]],'#ffffff',2);dentro(p,232,344,.5,()=>pedra.gelo(p,0));dentro(p,262,338,.4,()=>pedra.gelo(p,1));p.line(p.oval(246,322,54,14,.2,2.9),'#b9ecff',3);
 c.globalAlpha=.5;p.shape(p.oval(84,242,33),'#ff8fcb',3);dentro(p,72,240,.6,()=>pedra.cristal(p,0));dentro(p,98,252,.5,()=>pedra.cristal(p,1));
 p.shape(p.oval(242,184,34),'#454b78',3);p.shape(p.oval(232,176,16,12),'#2c3160',2);p.star(256,196,6,'#ffe45c');
 const q=[];for(let i=0;i<24;i++){const a=i*TAU/24,k=i%2?30:39;q.push([82+Math.cos(a)*k,112+Math.sin(a)*k])}p.shape(p.poly(...q),'#8e2a34',3);p.dot(70,106,5,'#ffe45c');p.dot(94,106,5,'#ffe45c');
 dentro(p,240,66,1.8,()=>achado.pagina(p,0));c.globalAlpha=1}
// rabiscos de giz que alguém deixou no chão da Lua
const rabisco=[
 (p,l)=>{l([[0,16],[-18,-4],[-12,-18],[0,-8],[12,-18],[18,-4],[0,16]])},
 (p,l)=>{for(let i=0;i<5;i++){const w=i%2?22:11;l([[-w,34-i*17],[w,34-i*17],[w,18-i*17],[-w,18-i*17],[-w,34-i*17]]);if(i%2)l(L(0,34-i*17,0,18-i*17))}l(p.oval(0,-58,13,9,Math.PI,TAU))},
 (p,l)=>{l(p.oval(0,0,26,24));l(L(-9,-8,-9,-2));l(L(9,-8,9,-2));l([[-13,6],[0,15],[13,6]])},
 (p,l)=>{const q=[];for(let i=0;i<34;i++)q.push([Math.cos(i*.5)*i*.9,Math.sin(i*.5)*i*.75]);l(q)},
 (p,l)=>{l([[-24,24],[-24,-4],[0,-26],[24,-4],[24,24],[-24,24]]);l([[-7,24],[-7,6],[7,6],[7,24]]);l(p.oval(40,-26,9));for(let i=0;i<6;i++)l(L(40+Math.cos(i)*13,-26+Math.sin(i)*13,40+Math.cos(i)*19,-26+Math.sin(i)*19))},
 (p,l)=>{const q=[];for(let i=0;i<11;i++){const a=i*TAU*2/5-TAU/4;q.push([Math.cos(a)*24,Math.sin(a)*24])}for(let i=0;i<5;i++)l(L(...q[i],...q[i+1]))},
 (p,l)=>{l(p.oval(0,-22,10));l(L(0,-12,0,12));l(L(0,12,-10,28));l(L(0,12,10,28));l(L(-15,-2,15,-6));l(p.oval(32,-14,8));l(L(32,-6,32,14));l(L(32,14,25,28));l(L(32,14,39,28));l(L(15,-6,24,4))},
 (p,l)=>{for(const[a,b]of[[[-34,10],[-12,-14]],[[-12,-14],[10,-4]],[[10,-4],[32,-24]],[[10,-4],[22,20]]]){l([a,b]);p.dot(...a,3,'#fff');p.dot(...b,3,'#fff')}}
];
const flores=['#ff9fcb','#8fdcff','#ffe45c'];
const icon={
 olho(p){p.shape([[-15,0],[-7,-8],[0,-10],[7,-8],[15,0],[7,8],[0,10],[-7,8]],'#fff');p.shape(p.oval(0,0,6),'#3b8fd9',2);p.dot(0,0,2.6)},
 livro(p){p.shape(p.poly([-12,-14],[12,-14],[12,14],[-12,14]),'#e4452c');p.shape(p.poly([-6,-8],[8,-8],[8,1],[-6,1]),'#fffaf0',1.6);p.line(L(-9,-13,-9,13),INK,2)},
 comida(p){p.shape([[-7,-4],[0,-7],[7,-4],[3,8],[0,13],[-3,8]],'#ff8a24',2);p.line(L(0,-7,-5,-14),'#2f9e4f',2.6);p.line(L(0,-7,1,-15),'#2f9e4f',2.6);p.line(L(0,-7,6,-13),'#2f9e4f',2.6)},
 ferro(p){p.c.scale(.48,.48);p.c.translate(0,10);pedra.ferro(p,0)},gelo(p){p.c.scale(.45,.45);p.c.translate(0,11);pedra.gelo(p,0)},
 la(p){for(const[x,y,r]of[[-6,3,7],[6,4,7],[0,-4,8],[-1,6,6]])p.shape(p.oval(x,y,r),'#fffaf0',1.8);p.line([[-4,-5],[0,-8],[4,-4],[1,0]],'#cbbfa4',1.6);p.line([[-8,4],[-4,1],[-3,6]],'#cbbfa4',1.5)},
 lenha(p){p.c.scale(.6,.6);p.c.translate(-2,0);pedra.lenha(p,0)},
 cristal(p){p.c.scale(.45,.45);p.c.translate(0,15);pedra.cristal(p,0)},helio(p){p.c.scale(.46,.46);p.c.translate(0,14);pedra.helio(p,0)},
 pop(p){p.shape(p.oval(0,0,12,11),'#ffb59f',2.4);p.dot(-4,0,1.9);p.dot(4,0,1.9);p.line([[-4,5],[0,7],[4,5]],INK,1.6)},
 martelo(p){p.line(L(-8,12,4,-4),'#8b5a34',4.5);p.shape(p.poly([-6,-10],[4,-15],[14,-1],[6,3]),'#8d96aa')},
 zzz(p){p.line([[-10,-2],[0,-2],[-10,10],[0,10]],INK,2.8);p.line([[2,-13],[11,-13],[2,-3],[11,-3]],INK,2.6)},
 escudo(p){p.shape([[-12,-11],[0,-14],[12,-11],[11,4],[0,14],[-11,4]],'#5b83ea');p.star(0,-1,6,'#ffe08a')},
 ok(p){p.line([[-11,0],[-3,9],[12,-10]],'#ffffff',5)},x(p){p.line(L(-9,-9,9,9),INK,4);p.line(L(9,-9,-9,9),INK,4)},
 menu(p){for(const y of[-7,0,7])p.line(L(-10,y,10,y),INK,3.2)},
 tubo(p){p.shape(p.poly([-4,-13],[4,-13],[4,-4],[12,12],[-12,12],[-4,-4]),'#7be08a')}
};
const SP={},IM={};
function desenhar(){
 for(const t in U)SP[t]=spr(78,84,39,72,8,(p,f)=>boneco(t,p,f));
 for(const t in E)SP[t]=t==='robozao'?spr(130,116,65,108,4,(p,f)=>robo(t,p,f)):spr(82,58,41,50,4,(p,f)=>robo(t,p,f));
 for(const t in B){const big=t==='fabrica';SP[t]=big?spr(190,190,95,160,2,(p,f)=>predio[t](p,f)):spr(136,150,68,128,2,(p,f)=>predio[t](p,f))}
 for(const t in pedra)SP[t]=spr(70,66,35,50,2,(p,f)=>pedra[t](p,f));
 for(const n of[1,2])SP['fab'+n]=spr(190,190,95,160,2,(p,f)=>arteBase[n](p,f));SP.fab3=SP.fabrica;for(const n of[1,2,3])IM['fab'+n]=recorte(SP['fab'+n].f[0]);
 SP.farelo=spr(320,190,160,95,1,p=>{p.c.globalAlpha=.55;p.fill(p.oval(0,0,140,74),'#8d8798');p.c.globalAlpha=.9;for(let i=0;i<90;i++){const a=sr()*TAU,q=Math.sqrt(sr());p.dot(Math.cos(a)*q*150,Math.sin(a)*q*84,1.4+sr()*2.4,['#ffd0dc','#f1ecf2','#c9d6f5'][i%3])}});
 SP.seca=spr(136,150,68,128,2,terraSeca);
 for(let e=1;e<4;e++)SP['nave'+e]=spr(136,150,68,128,2,(p,f)=>arteNave(p,f,e));
 rabisco.forEach((q,i)=>SP['rab'+i]=spr(120,130,58,72,1,p=>{p.c.globalAlpha=.8;q(p,P=>p.line(P,'#ffffff',3.4))}));
 SP.flor=spr(44,40,22,34,6,(p,f)=>{const cor=flores[f>>1],s=f%2?1.2:-1.2;for(const[x,h]of[[-11,14],[0,21],[11,12]]){p.line([[x*.5,2],[x*.8,-h*.5],[x+s,-h]],'#4a9a6a',2);for(let i=0;i<5;i++)p.shape(p.oval(x+s+Math.cos(i*TAU/5)*3.6,-h+Math.sin(i*TAU/5)*3.4,2.7),cor,1);p.dot(x+s,-h,1.9,'#fffaf0')}});
 IM.cartaz=spr(320,430,0,0,1,cartaz).f[0].toDataURL();
 for(const t in achado)SP[t]=spr(76,96,38,80,2,(p,f)=>achado[t](p,f));paginas.forEach((f,i)=>IM['pg'+i]=spr(240,165,0,0,1,p=>f(p)).f[0].toDataURL());
 SP.cratera=spr(150,100,75,50,3,(p,f)=>{const c=p.c;c.scale(1-f*.22,1-f*.2);p.fill(p.oval(0,0,62,36),'#9095a6');p.fill(p.oval(6,7,48,24),'#a5a9b8');p.line(p.oval(0,0,62,36,2.6,6.3),'#666b80',3.6);p.line(p.oval(0,0,62,36,.1,2.5),'#f4f5f8',4)});
 SP.mar=spr(300,200,150,100,2,(p,f)=>{const c=p.c;c.globalAlpha=.6;p.fill(f?[[-125,-10],[-90,-65],[-20,-55],[40,-78],[115,-40],[125,20],[70,60],[10,48],[-55,75],[-110,45]]:[[-120,15],[-100,-45],[-40,-75],[30,-50],[90,-62],[128,0],[85,55],[20,78],[-45,50],[-95,62]],'#a2a6b5')});
 SP.pedrinha=spr(30,24,15,14,3,(p,f)=>{p.shape(p.oval(0,0,8-f*1.6,6-f),'#9a9eae',1.8,'#5b6075')});
 SP.terra=spr(260,260,130,130,1,p=>{p.shape(p.oval(0,0,112),'#3b8fd9',4);p.shape([[-70,-50],[-30,-85],[10,-70],[0,-40],[-25,-25],[-20,10],[-50,0]],'#4fbf57',3);p.shape([[20,-10],[60,-30],[85,10],[60,60],[35,70],[30,30]],'#4fbf57',3);p.shape([[-50,40],[-15,35],[0,70],[-30,90]],'#4fbf57',3);p.line(p.oval(-20,-25,60,50,3.3,4.6),'#ffffff',6);p.dot(-16,8,7);p.dot(24,8,7);p.line([[-14,34],[4,44],[24,34]],INK,5)});
 for(const t in icon){const s=spr(36,36,18,18,1,p=>icon[t](p));IM[t]=s.f[0].toDataURL()}
 for(const e of[1,2,3])IM['nave'+e]=recorte(SP['nave'+e].f[0]);
 for(const t of[...Object.keys(U),...Object.keys(B),...Object.keys(E),...Object.keys(achado),...Object.keys(pedra)]){const q=recorte(SP[t].f[0]);IM['g_'+t]=q;IM[t]??=q}
}
function recorte(c){const g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data;let a=1e9,b=1e9,e=0,h=0;for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>40){a=Math.min(a,x);b=Math.min(b,y);e=Math.max(e,x);h=Math.max(h,y)}const k=Math.min(1,150/Math.max(e-a,h-b)),o=mk((e-a+4)*k,(h-b+4)*k);o.getContext('2d').drawImage(c,a-2,b-2,e-a+4,h-b+4,0,0,o.width,o.height);return o.toDataURL()}
const chao=(()=>{_s=5;const c=mk(768,768),g=c.getContext('2d');g.fillStyle='#bfc2cd';g.fillRect(0,0,768,768);g.lineCap='round';for(let i=0;i<1500;i++){const x=sr()*768,y=sr()*768,l=30+sr()*50;g.strokeStyle=['#cdd0d9','#b3b7c4','#c6c9d3','#abafbd'][i%4];g.globalAlpha=.5;g.lineWidth=2+sr()*3;for(const ox of[-768,0,768])for(const oy of[-768,0,768]){if(x+ox<-90||x+ox>858||y+oy<-90||y+oy>858)continue;g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+l,y+oy-l*.8);g.stroke()}}g.globalAlpha=.1;g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,768,768);return c})();
// chão, enfeites e estrelas de cada tamanho de planeta
let lua,deco,stars,jardim,ceuEscuro;
function fazChao(r){const m=(r/1250)**2,k=r/1250,q=n=>Math.round(n*m),d=[],st=[],J=[],C=[],p=new Path2D();for(let i=0;i<=120;i++){const a=i/120*TAU,x=r+22*Math.sin(a*5)+14*Math.sin(a*9+1);p[i?'lineTo':'moveTo'](Math.cos(a)*x,Math.sin(a)*x)}p.closePath();_s=99;
 for(let i=0;i<q(16);i++){const a=i*2.4,x=180+i*58*k/m;d.push(['mar',Math.cos(a)*x,Math.sin(a)*x,i%2,1.1+sr()*.9])}
 for(let i=0;i<q(210);i++){const a=sr()*TAU,x=Math.sqrt(sr())*(r-70),t=i<q(92)?'cratera':'pedrinha';if(t==='cratera'&&x<190)continue;d.push([t,Math.cos(a)*x,Math.sin(a)*x,i%3,t==='cratera'?.45+sr()*sr()*1.5:1])}
 for(let i=0;i<q(230);i++){const a=sr()*TAU,x=r+60+sr()*900*k;st.push([Math.cos(a)*x,Math.sin(a)*x,1.5+sr()*4])}
 // rabiscos perto da base e espalhados, flores em grupinhos
 [[0,96,-128],[1,-196,-70],[2,180,150],[6,-70,196]].forEach(([i,x,y])=>d.push(['rab'+i,x,y,0,.9]));
 for(let i=0;i<q(26);i++){const a=i*2.4+.7,x=300+i*32*k/m;d.push(['rab'+i%8,Math.cos(a)*x,Math.sin(a)*x,0,.8+sr()*.7])}
 for(let i=0;i<q(46);i++){const a=sr()*TAU,z=130+Math.sqrt(sr())*(r-230),x=Math.cos(a)*z,y=Math.sin(a)*z,c=i%3;for(let k=0;k<3+sr()*4;k++)J.push([x+(sr()-.5)*90,y+(sr()-.5)*60,c,.7+sr()*.5])}
 for(let i=0;i<q(620);i++){const a=sr()*TAU,z=Math.sqrt(sr())*(r-20);C.push([Math.cos(a)*z,Math.sin(a)*z,1+sr()*2.6,i%9===0])}
 return{lua:p,deco:d,stars:st,jardim:J,ceuEscuro:C}}
({lua,deco,stars,jardim,ceuEscuro}=fazChao(R));
const luz=(cor)=>{const c=mk(128,128),q=c.getContext('2d'),d=q.createRadialGradient(64,64,4,64,64,64);d.addColorStop(0,cor+'aa');d.addColorStop(.45,cor+'44');d.addColorStop(1,cor+'00');q.fillStyle=d;q.fillRect(0,0,128,128);return c};
const LUZ={quente:luz('#ffe9a0'),rosa:luz('#ff8fcb'),azul:luz('#a6e6ff'),lilas:luz('#c0a8ff')};
