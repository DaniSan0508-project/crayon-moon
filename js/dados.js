// a demo é este mesmo jogo, com a marca data-demo na página: só a Lua, menu simples e um aviso no final (veja demo.sh)
const DEMO=document.documentElement.hasAttribute('data-demo');
const $=i=>document.getElementById(i),TAU=Math.PI*2,INK='#1d2350',CELL=40,N=144,H0=-2880; // a grade cabe no maior planeta
let R=1250; // raio do planeta de agora (veja tamanho, em estado.js)
const clamp=(v,a,b)=>v<a?a:v>b?b:v,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),rnd=(a,b)=>a+Math.random()*(b-a);

/* ---------- dados do jogo ---------- */
const RES={comida:'Comida',ferro:'Ferro',gelo:'Gelo',cristal:'Cristal',helio:'Hélio',lenha:'Lenha',la:'Lã',pele:'Pele'},RES0={...RES};
const U={
 explorador:{n:'Explorador',cor:'#e4452c',hp:45,sp:64,cap:8,rate:{comida:1,ferro:1,gelo:.9,cristal:.7,lenha:1},build:1,dmg:3,range:22,cd:1,cost:{comida:20},t:7,d:'Faz de tudo um pouco: coleta, planta e constrói.'},
 fazendeiro:{n:'Fazendeiro',cor:'#4aa84e',hp:45,sp:60,cap:16,rate:{comida:2.6},dmg:2,range:22,cd:1,cost:{comida:25,gelo:5},t:8,d:'Vai sozinho para uma plantação livre. Colhe muito mais.'},
 minerador:{n:'Minerador',cor:'#f08a24',hp:60,sp:56,cap:16,rate:{ferro:2.4,gelo:2.2,cristal:2,helio:1.5},dmg:5,range:22,cd:1,cost:{comida:30,ferro:10},t:9,d:'Cava rápido e é o único que coleta hélio.'},
 construtor:{n:'Construtor',cor:'#3b8fd9',hp:60,sp:62,build:3,dmg:3,range:22,cd:1,cost:{comida:30,ferro:20},t:9,d:'Constrói três vezes mais rápido e conserta tudo sozinho.'},
 cientista:{n:'Cientista',cor:'#9a63d6',hp:40,sp:56,dmg:2,range:22,cd:1,cost:{comida:30,cristal:10},t:10,d:'Só ele aplica melhorias: pesquisa no laboratório e evolui construções.'},
 medica:{n:'Médica',cor:'#f27fb2',hp:55,sp:68,heal:9,dmg:2,range:22,cd:1,cost:{comida:35,gelo:15},t:10,d:'Corre até quem está machucado e cura.'},
 batedor:{n:'Batedor',cor:'#ffc93c',hp:30,sp:96,see:215,dmg:1,range:22,cd:1.2,cost:{comida:15},t:5,d:'Galopa no seu cavalinho e enxerga longe. É frágil: não luta, não coleta e não constrói.'},
 escudeiro:{n:'Escudeiro',cor:'#b5713a',hp:190,sp:58,dmg:8,range:24,cd:.8,war:1,bom:'serra',cost:{comida:30,ferro:25},t:9,d:'Aguenta muita pancada e luta de perto. Forte contra serras.'},
 lancador:{n:'Lançador',cor:'#7b4fd6',hp:60,sp:60,dmg:15,range:175,cd:1.8,war:1,bom:'tanque',cost:{comida:35,cristal:10},t:11,d:'Atira bolas de giz de longe e acerta vários. Forte contra tanques.'},
 guarda:{n:'Guarda',cor:'#2f56c8',hp:100,sp:64,dmg:9,range:115,cd:.8,war:1,bom:'robozinho',cost:{comida:35,ferro:20},t:10,d:'Atira rápido com raio laser. Forte contra robozinhos.'},
 foguista:{n:'Foguista',cor:'#ff6a2b',hp:60,sp:62,cap:16,rate:{lenha:2.4},dmg:4,range:22,cd:1,cost:{comida:30,lenha:10},t:9,d:'Leva uma lanterna que aquece quem anda perto. Corta lenha muito mais rápido.'},
 borrachinha:{n:'Borrachinha',cor:'#ffb3c7',hp:80,sp:84,dmg:0,range:22,cd:9,cost:{},t:1,d:'Nossa amiga! Uma borracha pequenina que nunca quis apagar ninguém.'},
 piloto:{n:'Piloto',cor:'#14a3a0',hp:190,sp:108,dmg:20,range:140,cd:.9,war:1,fly:1,cost:{comida:50,cristal:30,helio:20},t:16,d:'Voa por cima de tudo num disco armado.'}
};
const B={
 capsula:{n:'Cápsula',hp:700,r:44,makes:['explorador','batedor'],pop:6,drop:Object.keys(RES),dmg:7,range:150,cd:1.1,d:'O coração da colônia. Se ela cair, acabou.'},
 plantacao:{n:'Plantação',hp:120,r:38,farm:1,flat:1,cost:{ferro:20},t:8,un:['ferro',30],d:'Cabem 2 trabalhadores. A terra cansa com o uso e precisa ser replantada.'},
 deposito:{n:'Barraca de lenha',hp:150,r:24,cost:{lenha:25},t:6,un:['fg',1],drop:['lenha','comida','la','pele','ferro'],d:'Guarda lenha, comida e lã. Faça perto de onde a nave fica longe.'},
 jardim:{n:'Jardim',hp:70,r:15,cost:{comida:20},t:5,un:['comida',5],d:'Traz a cor de volta, cura o chão ferido, protege a terra das plantações e faz os minérios por perto renderem mais.'},
 fogueira:{n:'Fogueira',hp:90,r:15,cost:{ferro:15,comida:10},t:5,un:['ferro',15],d:'Esquenta quem trabalha por perto. Quem está cansado vem descansar aqui e volta sozinho.'},
 casinha:{n:'Casinha',hp:200,r:28,pop:5,cost:{ferro:25},t:9,un:['ferro',15],d:'Cabem mais 5 bonecos na colônia.'},
 mina:{n:'Base de Mineração',hp:340,r:40,makes:'minerador',drop:['ferro','gelo','cristal','helio'],cost:{ferro:50},t:14,un:['ferro',60],d:'Forma mineradores. Coloque perto dos minérios: serve de depósito.'},
 estufa:{n:'Estufa',hp:260,r:40,makes:'fazendeiro',drop:['comida'],cost:{ferro:40,gelo:20},t:13,un:['gelo',30],d:'Forma fazendeiros e guarda comida.'},
 quartel:{n:'Quartel',hp:480,r:42,makes:['escudeiro','guarda','lancador'],cost:{ferro:90,cristal:20},t:18,un:['cristal',30],d:'Forma três tipos de guerreiro. Misture para vencer.'},
 enfermaria:{n:'Enfermaria',hp:280,r:38,makes:'medica',cost:{ferro:60,gelo:50},t:15,un:['gelo',100],d:'Forma médicas e cura quem fica perto.'},
 oficina:{n:'Oficina',hp:360,r:40,makes:'construtor',cost:{ferro:80,gelo:20},t:15,un:['ferro',150],d:'Forma construtores.'},
 torre:{n:'Torre Laser',hp:320,r:24,dmg:15,range:215,cd:.9,cost:{ferro:60,cristal:30},t:14,un:['cristal',60],d:'Atira sozinha em quem chegar perto.'},
 laboratorio:{n:'Laboratório',hp:300,r:40,makes:'cientista',lab:1,cost:{ferro:100,cristal:40},t:18,un:['cristal',90],d:'Forma cientistas e pesquisa melhorias.'},
 hangar:{n:'Hangar',hp:460,r:46,makes:'piloto',cost:{ferro:150,cristal:80,helio:30},t:24,un:['helio',40],d:'Forma pilotos de disco voador.'},
 nave:{n:'Nave',hp:500,r:46,t:20,cost:{ferro:80},un:['pg',3],d:'Montada em três etapas, seguindo o caderno. Leva a colônia para outros planetas.'},
 atelie:{n:'Ateliê',hp:260,r:38,drop:['la','pele'],cost:{lenha:40,ferro:20},un:['la',10],t:12,d:'Costura roupas para o frio.'},
 gigante:{n:'Fogueira gigante',hp:460,r:52,t:1,drop:[],d:'Quando acende, derrete o gelo por toda a volta e também serve de depósito.'},
 borrifador:{n:'Borrifador',hp:200,r:24,cost:{ferro:80,cristal:35},t:15,un:['sol',1],d:'Limpa o chão sozinho por uma área enorme. Só funciona em chão que já está limpo.'},
 pararaio:{n:'Para-raios',hp:260,r:15,cost:{ferro:45,cristal:5},t:9,un:['sol',1],d:'Engole os raios que caem por perto e ainda rende um pouco de cristal.'},
 ninho:{n:'Toca das Borrachas',hp:260,r:34,foe:1,t:14,d:'Aqui nascem os soldados delas.'},
 canudo:{n:'Canudão',hp:180,r:30,foe:1,dep:1,t:12,d:'Suga as riquezas do chão.'},
 apontador:{n:'Torre Apontador',hp:240,r:24,foe:1,dmg:9,range:170,cd:1.3,t:14,d:'Atira lascas em quem chega perto.'},
 fabrica:{n:'Base das Borrachas',hp:1700,r:64,foe:1,dmg:14,range:190,cd:1.2,d:'Cresce sozinha e manda soldados. Derrube para vencer.'}
};
const ORDER=['jardim','fogueira','casinha','plantacao','mina','estufa','quartel','torre','enfermaria','oficina','laboratorio','hangar'];
const E={
 sugadora:{hp:26,sp:50,dmg:2,range:22,cd:1.2,s:1},
 borracha:{hp:34,sp:46,dmg:5,range:24,cd:1.1,s:1},
 robozinho:{hp:36,sp:42,dmg:5,range:24,cd:1,s:1},serra:{hp:30,sp:76,dmg:7,range:22,cd:.8,s:1},
 seguranca:{hp:80,sp:44,dmg:7,range:26,cd:1.1,s:1},
 tanque:{hp:150,sp:29,dmg:16,range:125,cd:1.8,s:1},robozao:{hp:560,sp:25,dmg:36,range:44,cd:1.6,s:1}
};
const T={
 botas:{n:'Botas leves',d:'Todos andam 25% mais rápido',cost:{ferro:60,cristal:20},t:25},
 mochila:{n:'Mochilas grandes',d:'Carregam 60% a mais',cost:{ferro:80,gelo:40},t:30},
 broca:{n:'Broca turbo',d:'Coleta 40% mais rápida',cost:{ferro:90,cristal:40},t:35},
 capacete:{n:'Capacete duro',d:'Bonecos com 35% mais vida',cost:{ferro:100,gelo:60},t:40},
 laser:{n:'Laser forte',d:'Guardas, pilotos e torres batem 40% mais',cost:{cristal:90,helio:15},t:45}
};
const COR={ferro:'#c25a3c',gelo:'#8fdcff',cristal:'#ff5fb0',helio:'#a98af5',comida:'#ff8a24',lenha:'#a86a3c',la:'#f3ead6',pele:'#8a5a36'};
const have=t=>S.b.filter(b=>b.t===t&&b.done).length,cnt=t=>S.u.filter(u=>u.t===t).length;
const M=[
 ['Toque num explorador e depois numa pedra de ferro. Junte 15',()=>S.tot.ferro,15,'ferro',{comida:20}],
 ['Toque na Cápsula e crie mais 1 explorador',()=>S.made,1,'capsula',{ferro:10}],
 ['Toque em Construir e faça uma Casinha',()=>have('casinha'),1,0,{comida:20}],
 ['Mande alguém buscar gelo. Junte 30',()=>S.tot.gelo,30,'gelo',{comida:20}],
 ['Construa a Base de Mineração (libera com 60 de ferro)',()=>have('mina'),1,'ferro',{comida:30}],
 ['Forme 2 mineradores',()=>cnt('minerador'),2,'mina',{ferro:30}],
 ['Ache cristal cor-de-rosa e junte 30',()=>S.tot.cristal,30,'cristal',{comida:30}],
 ['As máquinas vêm aí: construa o Quartel',()=>have('quartel'),1,0,{comida:40}],
 ['Forme 3 guerreiros',()=>exer().length,3,'quartel',{ferro:40,cristal:10}],
 ['Construa o Laboratório (libera com 90 de cristal)',()=>have('laboratorio'),1,'cristal',{comida:40}],
 ['Forme um cientista e termine 1 pesquisa',()=>Object.keys(S.tech).length,1,'laboratorio',{cristal:20}],
 ['Mineradores acham hélio lilás longe da base. Junte 40',()=>S.tot.helio,40,'helio',{comida:50}],
 ['Construa o Hangar e forme 1 piloto',()=>cnt('piloto'),1,'hangar',{cristal:40}],
 ['Junte o exército e destrua a Base das Borrachas',()=>S.won?1:0,1,'fabrica',{}]
];
