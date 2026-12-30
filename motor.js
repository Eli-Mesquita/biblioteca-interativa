/* MOTOR — lê as histórias e aplica as regras. Não toca na tela: dá para testar em Node.
   Regras: teste = 2 dados ≤ atributo; combate = 2 dados + Habilidade dos dois lados, quem perde a rodada perde 2 de Energia. */
const D=()=>1+Math.floor(Math.random()*6);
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
else if(c=='q'&&l[1]==' ')s.op.push({t:'fala',a:f[0],b:f[1],en:f[2],pt:f[3],se:'',fx:[]});
else if(c=='!')s.op.push({t:'luta',a:f[0],b:f[1],foge:f[2],en:f[3],pt:f[4],hab:+f[5],en0:+f[6],fig:f[7],se:'',fx:[]});
else if(c=='$')s.fim={tipo:f[0],en:f[1],pt:f[2]};
else(pt?s.pt:s.en).push(l)}
h.finais=Object.values(h.sec).filter(x=>x.fim)}
const Jogo={
novo(k,perfil){const h=HIST[k],hab=D()+6,ene=D()+D()+12,sor=D()+6,m={};for(const i in h.med)m[i]=h.med[i].ini;return{h:k,perfil,hab,hab0:hab,ene,ene0:ene,sor,sor0:sor,it:[],pi:[],fl:[],m,sec:'',cam:[],camp:{},clima:0,n:0}},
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
atq(e){return e.hab+(e.perfil=='boxer'?2:0)+(['stick','knife'].some(x=>e.it.includes(x))?1:0)+(e.pi.includes('claw')?1:0)},
rodada(e,o,f,bonus){const a=[D(),D()],b=[D(),D()],A=a[0]+a[1]+this.atq(e)+bonus,B=b[0]+b[1]+o.hab;let r='empate';if(A>B){f.en-=2;r='acerta'}else if(B>A){e.ene-=2;r='apanha'}return{a,b,A,B,r}},
sorteLuta(e,f,r){const t=this.testa(e,'luck');if(r=='acerta')f.en+=t.ok?-2:1;else e.ene+=t.ok?1:-1;return t},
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
