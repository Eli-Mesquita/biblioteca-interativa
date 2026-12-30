/* MOTOR — lê as histórias e aplica as regras. Não toca na tela: dá para testar em Node.
   Regras: teste = 2 dados ≤ atributo; combate = 2 dados + Habilidade dos dois lados.
   O combate olha a situação (frio, fome, escuro, armas, pistas) e o preparo de quem joga: ver prepara() e rodada().
   Traduzir custa: a página inteira, 1 de Sorte; a cada 3 palavras avulsas, 1 de Energia: ver custoPagina() e traduzPalavra(). */
/* Acaso.f, quando existe, dá os números no lugar de Math.random (ver pesquisa.js). d = dados, i = intenção do inimigo */
const Acaso={f:null,n(k){return this.f?this.f(k):Math.random()}},D=()=>1+Math.floor(Acaso.n('d')*6);
const HIST={
londres:{nome:'Mystery in London',pt:'Mistério em Londres',txt:LONDRES,ini:'home',heroi:'Mycroft Pound',
 med:{time:{pt:'Tempo',en:'Time',ini:14,max:14,dica:'Meias horas até o navio partir. Se acabar, o Californian vai embora.'},warm:{pt:'Calor',en:'Warmth',ini:6,max:8,dica:'A neblina gela. Com 0, você perde 2 de Energia a cada página.'}},
 perfis:{observer:['Observer','Observador','+1 nos testes de Habilidade'],boxer:['Boxer','Lutador','+2 no ataque em combate; arromba portas'],linguist:['Linguist','Poliglota','Uma tentativa extra ao montar perguntas; fala russo']},
 itens:{lamp:['lamp','lanterna','Ilumina lugares escuros'],stick:['walking stick','bengala','+1 no ataque em combate'],whistle:['police whistle','apito da polícia','Chama a polícia uma vez'],coat:['warm coat','casaco quente','Você perde 1 ponto a menos de Calor'],kit:['first-aid kit','kit de primeiros socorros','Recupera 6 de Energia, uma vez'],glass:['magnifying glass','lupa','Revela detalhes no chão']},
 pistas:{button:['a gold button','um botão dourado'],mud:['Vane\'s lie','a mentira de Vane'],ledger:['the black book','o livro preto'],earring:['a man with an earring','um homem de brinco'],paid:['the big man\'s story','o relato do homem grande'],photo:['a picture of Jack Reed','o retrato de Jack Reed'],letter:['Jack\'s letter','a carta de Jack'],coat2:['the blue coat','o casaco azul'],names:['the two Jacks','os dois Jacks'],money:['false money','dinheiro falso'],captain:['the captain\'s word','a palavra do capitão'],knife:['Dorn\'s knife','a faca de Dorn'],vane:['Mr Vane\'s papers','os papéis de Vane']},
 morte(e){return e.m.warm<=0?'e_cold':'e_dead'}},
survive:{nome:'Survive!',pt:'Sobreviva!',txt:SURVIVE,ini:'plane',heroi:'Chris',
 med:{warm:{pt:'Calor',en:'Warmth',ini:6,max:8,dica:'Caminhar na neve gasta Calor. Fogo recupera.'},food:{pt:'Comida',en:'Food',ini:5,max:8,dica:'Cada caminhada gasta 1.'},water:{pt:'Água',en:'Water',ini:5,max:8,dica:'Cada caminhada gasta 1. Derreta neve no fogo.'}},
 perfis:{pilot:['Pilot','Piloto','Conserta o rádio e pousa melhor'],climber:['Climber','Alpinista','+1 nos testes de Habilidade; sobe montanhas'],nurse:['Nurse','Enfermagem','Descansar recupera o dobro; conhece plantas']},
 itens:{coat:['winter coat','casaco de inverno','Você perde 1 ponto a menos de Calor'],lighter:['cigarette lighter','isqueiro','Acende fogo sem teste'],bananas:['bananas','bananas','+4 de Comida, uma vez'],map:['map','mapa','Mostra um atalho'],whisky:['whisky','uísque','Será que ajuda?'],rope:['rope','corda','Descidas seguras e jangada'],knife:['hunting knife','faca de caça','+1 no ataque em combate']},
 extra:{lamp:['old lamp','lamparina velha','Acesa na mina']},
 pistas:{gold:['gold','ouro da mina'],claw:['a bear\'s claw','uma garra de urso']},
 morte(e){return e.m.warm<=0?'e_cold':e.m.food<=0?'e_hungry':e.m.water<=0?'e_thirsty':'e_dead'}}};
const CLIMAS=[['clear','céu limpo',1],['snow','neve',2],['storm','tempestade',3]];
for(const k in HIST){const h=HIST[k];h.id=k;h.sec={};let s,pt;for(const l of h.txt.trim().split('\n')){const c=l[0],f=l.slice(1).split('|').map(x=>x.trim());if(!l.trim())continue;
if(c=='#'){s={id:f[0],cena:f[1],fig:f[2]||'',fx:(f[3]||'').split(' ').filter(Boolean),en:[],pt:[],op:[]};h.sec[f[0]]=s;pt=0}
else if(c=='~'){pt=1;s.pt.push(f.join(' '))}
else if(c=='>')s.op.push({t:'ir',a:f[0],en:f[1],pt:f[2],se:f[3]||'',fx:(f[4]||'').split(' ').filter(Boolean)});
else if(c=='?'&&l[1]==' ')s.op.push({t:'teste',at:f[0],a:f[1],b:f[2],en:f[3],pt:f[4],se:f[5]||'',fx:(f[6]||'').split(' ').filter(Boolean)});
else if(c=='q'&&l[1]==' ')s.op.push({t:'fala',a:f[0],b:f[1],en:f[2],pt:f[3],pede:f[4],se:'',fx:[]});
else if(c=='!')s.op.push({t:'luta',a:f[0],b:f[1],foge:f[2],en:f[3],pt:f[4],hab:+f[5],en0:+f[6],fig:f[7],se:'',fx:[]});
else if(c=='$')s.fim={tipo:f[0],en:f[1],pt:f[2]};
else(pt?s.pt:s.en).push(l)}
h.finais=Object.values(h.sec).filter(x=>x.fim)}
const Jogo={
novo(k,perfil){const h=HIST[k],hab=D()+6,ene=D()+D()+12,sor=D()+6,m={};for(const i in h.med)m[i]=h.med[i].ini;return{h:k,perfil,hab,hab0:hab,ene,ene0:ene,sor,sor0:sor,it:[],pi:[],fl:[],m,sec:'',cam:[],camp:{},clima:0,n:0,tp:{},tw:[],tc:0,gs:{s:0,e:0},pr:{}}},
tem(e,x){return e.it.includes(x)||e.pi.includes(x)||e.fl.includes(x)||e.perfil==x},
pode(e,c){if(!c)return true;return c.split('&').every(x=>{const m=x.match(/^(\w+)(>=|<)(\d+)$/);if(m){const v=m[1]=='clues'?e.pi.length:e.m[m[1]];return m[2]=='<'?v<+m[3]:v>=+m[3]}return x[0]=='!'?!this.tem(e,x.slice(1)):this.tem(e,x)})},
opcoes(e){return HIST[e.h].sec[e.sec].op.filter(o=>this.pode(e,o.se))},
/* aplica efeitos; devolve a lista do que mudou, para a tela mostrar */
aplica(e,fx){const h=HIST[e.h],r=[];const muda=(k,v,fixo)=>{if(k=='stamina'){const a=e.ene;e.ene=fixo?v:Math.min(e.ene0,e.ene+v);if(e.ene!=a)r.push(['Energia',e.ene-a])}else if(k=='luck'){const a=e.sor;e.sor=Math.max(2,Math.min(12,e.sor+v));if(e.sor!=a)r.push(['Sorte',e.sor-a])}
else if(h.med[k]){if(k=='time'&&this.tem(e,'_semrelogio'))return;if(k=='warm'&&!fixo&&v<0&&this.tem(e,'coat'))v++;const a=e.m[k];e.m[k]=Math.max(0,Math.min(h.med[k].max,fixo?(k=='food'||k=='water'?Math.max(a,v):Math.min(a,v)):a+v));if(e.m[k]!=a)r.push([h.med[k].pt,e.m[k]-a])}};
for(const x of fx){let m;if(x=='pack'||x=='camp')continue;if(x=='walk'){const d=D();e.clima=d<4?0:d<6?1:2;e.fl=e.fl.filter(f=>f!='_fire');r.push(['clima',CLIMAS[e.clima][1]]);muda('warm',-CLIMAS[e.clima][2]);muda('food',-1);muda('water',-1)}
else if(m=x.match(/^(\w+)([+-]\d+)$/))muda(m[1],+m[2]);else if(m=x.match(/^(\w+)=(\d+)$/))muda(m[1],+m[2],1);
else if(x[0]=='*'){const p=x.slice(1);if(!e.pi.includes(p)){e.pi.push(p);r.push(['pista',p])}}else if(x[0]=='_'){if(!e.fl.includes(x))e.fl.push(x)}
else if(x[0]=='-'){const p=x.slice(1);/* quem perde a mochila pesada perde o ouro */if(p=='_heavy'&&e.fl.includes(p)&&e.pi.includes('gold')){e.pi=e.pi.filter(i=>i!='gold');r.push(['perde','gold'])}if(e.it.includes(p))r.push(['perde',p]);e.it=e.it.filter(i=>i!=p);e.fl=e.fl.filter(i=>i!=p)}
else if(x[0]=='+'){const p=x.slice(1);if(!e.it.includes(p)){e.it.push(p);r.push(['item',p])}}}return r},
/* entra numa página; pode desviar para um final por medidor zerado */
entra(e,id){const h=HIST[e.h];const s=h.sec[id];if(!s)throw new Error('página '+id);e.sec=id;e.cam.push(id);e.n++;let r=this.aplica(e,s.fx);if(s.fim)return r;
for(const k in e.m)if(k!='time'&&e.m[k]<=0){e.ene-=2;r.push([h.med[k].pt+' em zero: Energia',-2])}
if(e.ene<=0)return r.concat(this.entra(e,h.morte(e)));
if(e.h=='londres'&&e.m.time<=0&&!this.tem(e,'_semrelogio')&&id!='leaving')return r.concat(this.entra(e,'sailed'));return r},
alvo(e,at){return(at=='luck'?e.sor:e.hab+(e.perfil=='observer'||e.perfil=='climber'?1:0))},
testa(e,at,bonus=0){const d=[D(),D()],lim=this.alvo(e,at)+bonus,ok=d[0]+d[1]<=lim;if(at=='luck')e.sor=Math.max(2,e.sor-1);return{d,lim,ok}},
/* ---- COMBATE ---- */
/* chance de vencer só com golpes simples; ata e hab já somados */
chance(ata,hab,ene,en){let g=0,p=0;for(let a=1;a<7;a++)for(let b=1;b<7;b++)for(let c=1;c<7;c++)for(let d=1;d<7;d++){const x=a+b+ata-c-d-hab;if(x>0)g++;else if(x<0)p++}g/=g+p;const n=Math.ceil(ene/2),m=Math.ceil(en/2),T=[...Array(n+1)].map((_,i)=>Array(m+1).fill(i?0:0));for(let i=1;i<=n;i++){T[i][0]=1;for(let k=1;k<=m;k++)T[i][k]=g*T[i][k-1]+(1-g)*T[i-1][k]}return n<1?0:T[n][m]},
/* a situação muda o combate.
   mods: [de quem, quanto, motivo], tudo mostrado na tela */
prepara(e,o){const m=[],v=(n,t)=>m.push(['voce',n,t]),i=(n,t)=>m.push(['ini',n,t]),tem=x=>this.tem(e,x),bicho=['wolf','bear','mastim'].includes(o.fig);
if(tem('boxer'))v(2,'Você sabe lutar boxe');if(tem('stick'))v(1,'A bengala mantém o inimigo longe');if(tem('knife'))v(1,e.h=='survive'?'Você tem a faca de caça':'Você tem a faca de Dorn');if(tem('claw'))v(1,'A garra do urso dá coragem');
if(e.m.warm<=2)v(-1,'O frio deixa suas mãos lentas');if(e.h=='survive'){if(e.m.food<=1||e.m.water<=1)v(-1,'Fome ou sede tiram sua força');else if(e.m.warm>=5&&e.m.food>=4&&e.m.water>=4)v(1,'Você está aquecido e bem alimentado');if(e.clima==2&&!tem('coat'))v(-1,'A tempestade bate no seu rosto')}
if(['garden','canada','wolves','holdbad'].includes(e.sec)){if(tem('_fire')&&o.fig=='wolf')i(-1,'O lobo tem medo do seu fogo');else if(tem('lamp'))v(1,'A lanterna mostra o inimigo no escuro');else v(-1,e.sec=='holdbad'?'Está escuro e ele atacou de surpresa':'Está escuro e você enxerga mal')}
if(e.sec=='firehold')i(-1,'A fumaça queima os olhos dele');if(o.fig=='vane'&&tem('mud'))i(-1,'Você já conhece a mentira de Vane');if(o.fig=='dorn'&&e.pi.length>=5)i(-1,'Com tantas pistas, você prevê o que ele faz');if(o.fig=='thug'&&tem('whistle'))i(-1,'Ele viu o apito da polícia no seu bolso');
if(tem('_heavy'))v(-1,'O ouro pesa na mochila');
const so=q=>m.filter(x=>x[0]==q).reduce((a,x)=>a+x[1],0),V=so('voce'),L={o,mods:m,voce:V,hab:o.hab+so('ini'),en:o.en0,prox:0,rod:0},fraco=e.ene<=8;
/* o inimigo se ajusta à ficha sorteada e à Energia (de -2 a +3); quem se prepara muito enfrenta 1 ponto a mais, mas item, fogo, comida e pista sempre valem a pena */
let d=e.hab<=8?-1:e.hab>=11?1:0;if(fraco)d=-2;else{if(e.ene>=20)d++;if(V>=3)d++}L.hab+=d;if(d)m.push(['ini',d,d<0?(bicho?'O animal vê que você está fraco e se descuida':'O inimigo vê que você está fraco e se descuida'):(bicho?'O animal sente a sua força e fica mais feroz':'O inimigo vê a sua força e luta com tudo')]);
L.en0=L.en;L.ch0=this.chance(e.hab+V,L.hab,e.ene,L.en);this.intencao(L);return L},
ataque(e,L){return e.hab+L.voce+L.prox+(e.ene<=4?1:0)},
risco(e,L){const c=this.chance(this.ataque(e,L),L.hab,e.ene,L.en);return c>=.7?'vantagem sua':c>=.45?'luta equilibrada':c>=.22?'luta difícil':'muito perigosa'},
/* o que o inimigo vai fazer aparece em inglês: quem entende escolhe melhor */
GESTO:{mastim:{forte:['The dog runs at you with its mouth open.'],aberto:['The dog stops and looks at the door.'],comum:['The dog walks around you slowly.']},vane:{forte:['Mr Vane has the iron bar above his head.'],aberto:['Mr Vane turns his head and looks at the window.'],comum:['Mr Vane moves slowly and waits.']},thug:{forte:['The big man runs at you like a train.'],aberto:['The big man stops and drinks his beer.'],comum:['The big man looks at you and closes his hands.']},smuggler:{forte:['The man jumps at you with his knife.'],aberto:['The man looks back at his boat.'],comum:['The man walks slowly between the boxes.']},dorn:{forte:['Dorn jumps at you with the long knife.'],aberto:['Dorn hits a box and he falls to his knees.'],comum:['Dorn walks around you and smiles.']},wolf:{forte:['The wolf jumps at your face.'],aberto:['The wolf turns its head and listens.'],comum:['The wolf walks around you in the snow.']},bear:{forte:['The bear stands up and opens its arms.'],aberto:['The bear stops and smells your bag.'],comum:['The bear looks at you and does not move.']}},
intencao(L){const x=Acaso.n('i');let t=x<.32?'forte':x<.58?'aberto':'comum';if(t==L.int&&t!='comum')t='comum';L.int=t;L.gesto=(this.GESTO[L.o.fig]||this.GESTO.smuggler)[t][0]},
rodada(e,L,bonus=0,acao='golpe'){const a=[D(),D()],b=[D(),D()],def=acao=='defesa',it=L.int,A=a[0]+a[1]+this.ataque(e,L)+bonus+(def?2:it=='aberto'?2:0),B=b[0]+b[1]+L.hab;let r='empate',dano=0;L.prox=0;L.rod++;
if(def){if(A>=B){r='segura';L.prox=it=='forte'?2:1}else{r='apanha';dano=it=='forte'?2:1;e.ene-=dano}}
else if(A>B){r='acerta';dano=it=='aberto'?3:2;L.en-=dano}else if(B>A){r='apanha';dano=it=='forte'?4:2;e.ene-=dano}
const gesto=L.gesto;this.intencao(L);return{a,b,A,B,r,dano,it,gesto}},
sorteLuta(e,f,r){const t=this.testa(e,'luck');if(r=='acerta')f.en+=t.ok?-2:1;else e.ene+=t.ok?1:-1;return t},
/* ---- TRADUÇÃO ---- */
/* modo de tradução da leitura, escolhido antes de começar */
MODO:{livre:['Tradução livre','Traduza páginas e palavras quando quiser, sem gastar pontos.'],custo:['Tradução com custo','Cada página custa 1 de Sorte. Cada 3 palavras custam 1 de Energia.'],sem:['Sem tradução','Só o inglês. Você ainda pode ouvir cada palavra e guardá-la no caderno.']},
ajeita(e){if(this.fixo)e.modo=this.fixo;if(!Object.hasOwn(this.MODO,e.modo||''))e.modo=Object.hasOwn(this.MODO,P.cfg?.modo||'')?P.cfg.modo:'custo';e.tp=e.tp||{};e.tw=e.tw||[];e.tc=e.tc||0;e.gs=e.gs||{s:0,e:0};e.pr=e.pr||{};return e},
/* preço da página inteira agora; null = não dá para pagar; v 0 = já paga */
custoPagina(e){this.ajeita(e);if(e.modo=='sem')return null;if(e.modo=='livre')return{k:'',v:0};if(e.tp[e.sec])return{k:'',v:0};if(e.sor>3)return{k:'Sorte',v:1};if(e.ene>4)return{k:'Energia',v:2};return HIST[e.h].sec[e.sec].fim?{k:'Sorte',v:Math.min(1,e.sor)}:null},
traduzPagina(e){const c=this.custoPagina(e);if(!c)return null;if(e.modo=='livre')e.tp[e.sec]=1;if(c.k){e.tp[e.sec]=1;if(c.k=='Sorte'){e.sor-=c.v;e.gs.s+=c.v}else{e.ene-=c.v;e.gs.e+=c.v}}return c},
/* 3 palavras novas = 1 de Energia. Palavra já paga nesta partida, ou de página já paga, não custa de novo */
palavraPaga(e,w,sec=e.sec){this.ajeita(e);return e.tw.includes(w)||!!e.tp[sec]},
traduzPalavra(e,w){if(this.palavraPaga(e,w))return{n:e.tc,v:0};if(e.modo=='sem')return null;if(e.modo=='livre'){e.tw.push(w);return{n:e.tc,v:0}}if(e.tc>=2&&e.ene<=1)return null;e.tw.push(w);e.tc++;if(e.tc<3)return{n:e.tc,v:0};e.tc=0;e.ene--;e.gs.e++;return{n:3,v:1}},
/* voltar uma página não devolve o que se gastou com tradução */
volta(antes,agora){this.ajeita(antes);this.ajeita(agora);antes.sor=Math.max(2,antes.sor-(agora.gs.s-antes.gs.s));antes.ene=Math.max(1,antes.ene-(agora.gs.e-antes.gs.e));antes.modo=agora.modo;antes.gs={...agora.gs};antes.tp={...agora.tp};antes.tw=[...agora.tw];antes.tc=agora.tc;return antes},
usa(e,i){if(i=='kit'){e.it=e.it.filter(x=>x!=i);return this.aplica(e,['stamina+6'])}if(i=='bananas'){e.it=e.it.filter(x=>x!=i);return this.aplica(e,['food+4'])}return null},
/* páginas que um perfil consegue alcançar (sem olhar itens, marcas e medidores) */
alcance(k,pf){const h=HIST[k],V=new Set([h.ini,'e_dead','e_cold','e_hungry','e_thirsty','sailed']),F=[...V],fora=o=>o.se.split('&').some(c=>c[0]=='!'?c.slice(1)==pf:h.perfis[c]&&c!=pf);while(F.length){const s=h.sec[F.pop()];if(s)for(const o of s.op)if(!fora(o))for(const a of[o.a,o.b,o.foge])if(a&&!V.has(a)){V.add(a);F.push(a)}}return V},
/* acampamento: 3 ações por parada */
ACAO:{fogo:['Make a fire','Fazer fogo'],agua:['Melt some snow','Derreter neve'],armadilha:['Set a trap for a rabbit','Armar uma armadilha para coelho'],descanso:['Rest by the fire','Descansar perto do fogo']},
acampa(e,q,bonus=0){const c=e.camp[e.sec]||0;if(c>=3)return null;e.camp[e.sec]=c+1;const fogo=this.tem(e,'_fire');
if(q=='fogo'){let t=null;if(!this.tem(e,'lighter')){t=this.testa(e,'skill',bonus);if(!t.ok)return{t,r:[],en:'The wood is wet. There is no fire.',pt:'A lenha está molhada. Não pegou fogo.'}}return{t,r:this.aplica(e,['_fire','warm+4']),en:'You have a good fire. Your hands are warm again.',pt:'Você tem uma boa fogueira. Suas mãos se aquecem de novo.'}}
if(q=='agua'){if(!fogo){e.camp[e.sec]=c;return{r:[],en:'You need a fire first.',pt:'Primeiro você precisa de fogo.'}}return{r:this.aplica(e,['water+4']),en:'The snow turns into water. You drink slowly.',pt:'A neve vira água. Você bebe devagar.'}}
if(q=='armadilha'){const t=this.testa(e,'luck',bonus);return t.ok?{t,r:this.aplica(e,['food+4']),en:'You catch a rabbit. You cook it and you eat it.',pt:'Você pega um coelho. Cozinha e come.'}:{t,r:[],en:'You wait, but no animals come.',pt:'Você espera, mas nenhum animal aparece.'}}
const v=(fogo?4:2)*(e.perfil=='nurse'?2:1);return{r:this.aplica(e,['stamina+'+v,...(fogo?[]:['warm-1'])]),en:fogo?'You sleep near the fire. You feel stronger.':'You sleep a little, but it is cold.',pt:fogo?'Você dorme perto do fogo. Sente-se mais forte.':'Você dorme um pouco, mas está frio.'}}};
/* frases: a mesma divisão usada na gravação das vozes */
const frases=t=>t.split(/(?<=[.!?:]['"]?) (?=['"]?[A-ZÀ-Ý])/);
if(typeof module!='undefined')module.exports={HIST,Jogo,frases,D};
