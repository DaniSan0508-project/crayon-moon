/* ---------- interface ---------- */
const im=(t,c='')=>`<img src="${IM[t]}" alt="" class="${c}">`;
const custo=c=>`<span class="cost">${Object.keys(c).map(k=>`<span data-c="${k},${c[k]}">${im(k)}${c[k]}</span>`).join('')}</span>`;
$('res').innerHTML='';
function aviso(s,t,fn,bad){const d=document.createElement('button');d.className='toast paper tap'+(bad?' bad':'');d.innerHTML=im(t)+'<span></span>';d.lastChild.textContent=tx(s);d.onclick=()=>{fn&&fn();d.remove()};$('toasts').prepend(d);while($('toasts').children.length>2)$('toasts').lastChild.remove();setTimeout(()=>d.remove(),bad?7000:5000)}
let alvoCam=null;const foco=o=>{alvoCam={x:o.x,y:o.y}};
let dk='';
const trab=()=>sel.filter(u=>u.k==='u'&&U[u.t].build),parados=()=>S.u.filter(u=>u.st==='idle'&&!U[u.t].war&&u.t!=='batedor'&&u.t!=='medica'&&u.t!=='construtor'),exer=()=>S.u.filter(u=>U[u.t].war);
const FAZ={idle:'parado',move:'andando',gather:'coletando',ret:'levando para a base',build:'construindo',attack:'lutando',heal:'curando',lab:'no laboratório'};
function dock(){const s=sel[0];let k,h;
 if(place){k='p'+place.t;h=`<div class="head">${im(place.t)}<div><b>${B[place.t].n}</b><p id="pl"></p></div></div><div class="row"><button class="big paper" data-a="cancel">${im('x')}${tx('Cancelar')}</button><button class="big green paper" data-a="ok" id="okb">${im('ok')}${tx('Construir aqui')}</button></div>`}
 else if(sheet){k='s'+lista().map(t=>+abre(t)).join('');const o=[...lista()].sort((a,b)=>abre(b)-abre(a));h=`<div class="head"><div><b>${tx('O que vamos construir?')}</b><p>${tx('Colete minérios para liberar novas bases.')}</p></div><button class="x paper" data-a="close" aria-label="${tx('Fechar')}">${im('x')}</button></div><div class="cards">${o.map(t=>abre(t)?`<button class="card paper" data-b="${t}">${im(t,'p')}<b>${B[t].n}</b>${custo(B[t].cost)}<span>${B[t].d}</span></button>`:`<div class="card lock paper">${im(t,'p')}<b>${B[t].n}</b><span>${t==='nave'?tx('Libera com as 3 páginas do caderno'):tx('Libera com {0} de {1}',B[t].un[1],RES[B[t].un[0]].toLowerCase())}</span><span data-un="${t}"></span></div>`).join('')}</div>`}
 else if(s&&s.k==='b'){const d=B[s.t];k='b'+s.id+s.done+(s.t==='nave'?s.et:'')+(s.rq||'')+Object.keys(S.tech).length;h=`<div class="head">${im(s.t==='nave'?'nave'+s.et:s.t)}<div><b>${d.n}</b><p>${d.d}</p><span class="bar"><u id="hp"></u></span></div><button class="x paper" data-a="close" aria-label="${tx('Fechar')}">${im('x')}</button></div>`;
  if(!s.done)h+=`<button class="big paper" style="width:100%" data-a="help">${im('martelo')}${tx('Chamar alguém para construir')}</button>`;
  else if(s.t==='nave'){const c=CUSTO_ET[s.et];h+=c?`<button class="train paper" style="width:100%" data-a="etapa">${im('nave'+(s.et+1),'p')}<span><b style="font-size:21px">${tx(s.et===1?'Montar o motor':'Fazer as asas e pintar')}</b>${custo(c)}</span></button>`:`<div class="row"><button class="big paper" data-a="mapa">${im('olho')}${tx('Mapa dos planetas')}</button><button class="big red paper" data-a="tripula">${im('nave3')}${tx('Escolher tripulação')}</button></div>`}
  else{if(Array.isArray(d.makes))h+=`<div class="cards">${d.makes.map(t=>`<button class="card paper mk" data-t="${t}">${im(t,'p')}<b>${U[t].n}</b>${custo(U[t].cost)}<span>${U[t].d}</span></button>`).join('')}<button class="q paper" style="flex:none" data-a="unq"><span id="ql"></span><span class="bar"><u id="qp" style="background:#3b8fd9"></u></span></button></div>`;
   else if(d.makes){const u=U[d.makes];h+=`<div class="row"><button class="train paper" data-t="${d.makes}">${im(d.makes,'p')}<span><b style="font-size:20px">${tx('Criar {0}',u.n)}</b>${custo(u.cost)}</span></button><button class="q paper" data-a="unq"><span id="ql"></span><span class="bar"><u id="qp" style="background:#3b8fd9"></u></span></button></div><p style="margin:5px 2px 0;font-size:15px;line-height:1.15">${u.d}</p>`}
   if(d.lab)h+=s.rq?`<div style="margin-top:7px;font-size:16px">${tx('Pesquisando {0}',T[s.rq].n)} <span id="rs"></span><span class="bar"><u id="rp" style="background:#9a63d6"></u></span></div>`:`<div class="cards" style="margin-top:8px">${Object.keys(T).filter(t=>!S.tech[t]).map(t=>`<button class="card paper" data-r="${t}"><b>${T[t].n}</b>${custo(T[t].cost)}<span>${T[t].d}</span></button>`).join('')||tx('Tudo pesquisado!')}</div>`}}
 else if(s&&s.k==='u'){const by2={};sel.forEach(u=>by2[u.t]=(by2[u.t]||0)+1);const t=Object.keys(by2);k='u'+sel.map(u=>u.id+(u.auto?'a':'')).join();
  h=`<div class="head">${t.slice(0,3).map(x=>im(x)).join('')}<div><b>${t.length===1&&sel.length===1?U[s.t].n:t.map(x=>by2[x]+' '+U[x].n.toLowerCase()).join(', ')}</b><p id="fz"></p>${sel.length===1?'<span class="bar"><u id="hp"></u></span>':''}</div><button class="x paper" data-a="close" aria-label="${tx('Soltar seleção')}">${im('x')}</button></div><div class="row">${trab().length?`<button class="big paper" data-a="build">${im('martelo')}${tx('Construir')}</button>`:''}${sel.some(u=>u.t==='batedor')?`<button class="big paper${sel.some(u=>u.auto)?' on':''}" data-a="auto">${im('olho')}${tx('Explorar sozinho')}</button>`:''}<button class="big blue paper" data-a="same">${im(s.t)}${tx('Todos iguais')}</button><button class="big paper" data-a="laco" id="lc">${im('laco')}${tx('Laço')}</button></div>`}
 else{k='d';h=`<div class="row"><button class="big paper" data-a="build">${im('martelo')}${tx('Construir')}</button><button class="big paper" data-a="idle">${im('zzz')}<span id="pn"></span></button><button class="big blue paper" data-a="army">${im('escudo')}<span id="an"></span></button><button class="big paper" data-a="laco" id="lc">${im('laco')}${tx('Laço')}</button></div>`}
 if(k!==dk){dk=k;$('dock').innerHTML=h}
 const T1=(i,v)=>{const e=$(i);if(e&&e.textContent!==v)e.textContent=v},W1=(i,v)=>{const e=$(i);if(e)e.style.width=clamp(v*100,0,100)+'%'};
 T1('pn',tx('Parados {0}',parados().length));T1('an',tx('Defesa {0}',exer().length));$('lc')?.classList.toggle('on',!!laco);
 if(place){T1('pl',tx(place.ok?'Arraste o desenho ou toque no lugar.':'Aqui não cabe. Tente outro lugar.'));$('okb').classList.toggle('off',!place.ok)}
 if(s){W1('hp',s.k==='u'?s.hp/maxhp(s):s.hp/B[s.t].hp);if(s.k==='u')T1('fz',sel.length===1?`${tx(FAZ[s.st]).replace(/^./,c=>c.toUpperCase())}. ${U[s.t].d}`:tx('Toque no mapa para mandar o grupo.'));if(s.k==='b'){T1('ql',s.q.length?tx('Fila {0}',s.q.length):tx('Fila vazia'));W1('qp',s.qt);if(s.rq){W1('rp',s.rt);T1('rs',S.u.some(u=>u.st==='lab')?'':tx('(precisa de um cientista)'))}}}
 document.querySelectorAll('#dock [data-c]').forEach(e=>{const[a,b]=e.dataset.c.split(',');e.classList.toggle('no',S.res[a]<+b)});
 document.querySelectorAll('#dock [data-un]').forEach(e=>{const t=e.dataset.un;e.textContent=`${Math.floor(tenho(t))}/${B[t].un[1]}`});
}
let rk='',mk2='';
function hud(){const f=v=>v>=10000?(v/1000|0)+'k':Math.floor(v),k=resv().map(r=>f(S.res[r]))+'|'+pop()+'/'+cap();
 if(!$('res').children.length)$('res').innerHTML=resv().map(r=>`<span id="r_${r}" title="${RES[r]}">${im(r)}<i style="font-style:normal"></i></span>`).join('')+`<span id="r_pop" title="${tx('Bonecos')}">${im('pop')}<i style="font-style:normal"></i></span><button id="menuB" aria-label="Menu">${im('menu')}</button>`;
 if(k!==rk){rk=k;for(const r of resv())$('r_'+r).lastChild.textContent=f(S.res[r]);$('r_pop').lastChild.textContent=pop()+'/'+cap();$('r_pop').style.color=pop()>=cap()?'#c42410':''}
 if(bump){const e=$('r_'+bump);if(e){e.classList.remove('up');void e.offsetWidth;e.classList.add('up')}bump=''}
 const m=missoes()[S.mis],v=m?Math.min(m[2],Math.floor(m[1]())):0,q=S.mis+'|'+v;if(q!==mk2){mk2=q;$('mis').hidden=!m;if(m)$('mis').innerHTML=`${tx(m[0])}<i><u style="width:${v/m[2]*100}%"></u></i>`}
 const n=Math.ceil(S.next),w=$('wave');const q2=ondas().length;const maq=tx(q2>1?'{0} máquinas':'{0} máquina',q2);w.textContent=q2?maq:S.cap?tx('Páginas {0}/{1}',S.pg,CAPS[S.cap].pg):S.won?tx('Lua em paz'):S.next>0?tx('Onda {0} em {1}',S.wave+1,`${n/60|0}:${String(n%60).padStart(2,'0')}`):tx('Tropa delas {0}/{1}',Math.min(tropa().length,metaF()),metaF());$('corB').lastChild.textContent=tx('Cor {0}%',corPct<10?Math.round(corPct*10)/10:Math.round(corPct));w.classList.toggle('hot',q2>0||!S.cap&&!S.won&&n<20);
 dock();mini()}
function pega(t){if(!pode(B[t].cost)){sfx('no');aviso(tx('Faltam recursos para {0}',B[t].n),t,null,1);return}
 const c={x:cam.x,y:cam.y+20};place={t,x:c.x,y:c.y};for(let i=0;i<260;i++){const a=i*.6,r=i*2.2,x=c.x+Math.cos(a)*r,y=c.y+Math.sin(a)*r;if(cabe(t,x,y)){place.x=x;place.y=y;break}}place.ok=cabe(t,place.x,place.y);sheet=0;sfx('tap')}
const cabe=(t,x,y)=>Math.hypot(x,y)<R-70&&visto(x,y)&&livre(x,y,B[t].r,20);
function chama(b){let w=trab();if(!w.length){const c=S.u.filter(u=>U[u.t].build).sort((a,c)=>(a.st==='idle'?0:400)+dist(a,b)-(c.st==='idle'?0:400)-dist(c,b));w=c.slice(0,1)}w.forEach(u=>setU(u,'build',b.id));if(!w.length)aviso('Precisa de um explorador ou construtor',b.t,null,1)}
$('dock').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,s=sel[0];
 if(b.dataset.b)return pega(b.dataset.b);
 if(b.dataset.t){const t=b.dataset.t,c=U[t].cost;if(pop()>=cap()){sfx('no');aviso(cap()>=70?'A colônia está lotada!':'Sem espaço: construa uma Casinha','casinha',()=>{sel=[];sheet=1},1)}else if(!pode(c)){sfx('no');aviso(tx('Faltam recursos para {0}',U[t].n),t,null,1)}else if(s.q.length>=5)sfx('no');else{paga(c);s.q.push(t);sfx('ok')}return dock()}
 if(b.dataset.r){const t=b.dataset.r;if(!pode(T[t].cost)){sfx('no');aviso(tx('Faltam recursos para {0}',T[t].n),'laboratorio',null,1)}else{paga(T[t].cost);s.rq=t;s.rt=0;sfx('ok');if(!cnt('cientista'))aviso('Crie um cientista para a pesquisa andar','cientista')}return dock()}
 sfx('tap');
 if(a==='build')sheet=1;if(a==='close'){sheet=0;sel=[]}if(a==='cancel')place=null;
 if(a==='ok'&&place){if(!place.ok||!pode(B[place.t].cost)){sfx('no');return}paga(B[place.t].cost);const n=newB(place.t,place.x,place.y,0);chama(n);sel=[];place=null;sfx('ok')}
 if(a==='help')chama(s);if(a==='tripula')return tripula([]);if(a==='mapa')return mapa();
 if(a==='etapa'){const c=CUSTO_ET[s.et];if(!pode(c)){sfx('no');aviso(tx('Faltam recursos para {0}',B.nave.n),'nave',null,1);return}paga(c);s.et++;s.done=0;s.p=0;sel=[];chama(s);sfx('ok')}
 if(a==='unq'&&s.q.length){const t=s.q.pop();paga(U[t].cost,1);if(!s.q.length)s.qt=0}
 if(a==='auto'){const q=sel.filter(u=>u.t==='batedor'),v=!q.some(u=>u.auto);q.forEach(u=>{setU(u,'idle');u.auto=v?1:0});if(v)sel=[]}
 if(a==='same')sel=S.u.filter(u=>u.t===s.t);
 if(a==='idle'){const p=parados();if(p.length){sel=p;foco(p[0])}else aviso('Ninguém parado. Todo mundo trabalhando!','explorador')}
 if(a==='army'){const p=exer();if(p.length){sel=p;foco(p[0])}else aviso('Você ainda não tem guerreiros. Construa um Quartel.','quartel')}
 if(a==='laco'){laco=!laco;if(laco)aviso('Desenhe um círculo em volta dos bonecos','explorador')}
 dock()});
$('mis').onclick=()=>{const h=missoes()[S.mis]?.[3];if(!h)return;if(h==='pagina'){const p=perto({x:0,y:0},S.p,p=>p.t==='pagina');if(p){p.dica=p.sig=1;foco(p);sfx('tap')}return}const c={x:0,y:0},o=h==='fabrica'||B[h]?S.b.find(b=>b.t===h):perto(c,S.n,n=>n.t===h);if(o){if(o.k==='b'&&h!=='fabrica'){sheet=0;sel=[o]}revela(o.x,o.y,120);foco(o);sfx('tap')}else sfx('no')};
$('wave').onclick=()=>{const e=ondas()[0];if(e){revela(e.x,e.y,140);return foco(e)}if(S.cap)return caderno();if(S.ia)aviso(tx('As Borrachas estão no nível {0}. Derrote as sugadoras delas para atrasar o ataque.',nivelF()),'sugadora')};
const mm=e=>{const r=mc.getBoundingClientRect();cam.x=((e.clientX-r.left)/r.width*192-96)/MK;cam.y=((e.clientY-r.top)/r.height*192-96)/MK;alvoCam=null};mc.onpointerdown=e=>{mc.setPointerCapture(e.pointerId);mm(e)};mc.onpointermove=e=>{if(e.buttons)mm(e)};
$('corB').onclick=()=>aviso('Plante jardins para trazer a cor de volta. Borrachas e chão ferido apagam a cor.','jardim');
