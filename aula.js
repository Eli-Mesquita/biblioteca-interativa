/* AULA — exercícios de inglês tirados da própria história: vocabulário, gramática, escuta, passado, ditado, ordem e fala. */
const PAL={};DIC.split(/;(?=~?[a-zé',]+=)/).forEach(e=>{const i=e.indexOf('='),g=e[0]=='~',f=e.slice(g?1:0,i).split(','),pt=e.slice(i+1);f.forEach(w=>PAL[w]={b:f[0],pt,g})});
const NOMES=new Set('mycroft pound freewell whitechapel vane jack dorn californian annie rosy reed jacks gravesend liverpool bombay chris sam hill limehouse london paris canada india russia russian thames'.split(' '));
const norma=w=>w.toLowerCase().replace(/’/g,"'").replace(/^'+|'+$/g,'').replace(/'s$/,'');
const acha=w=>{const n=norma(w);return PAL[n]?{w:n,...PAL[n]}:null};
const embaralha=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},sorteia=a=>a[Math.random()*a.length|0];
/* pergunta | certa | erradas | explicação */
const GRAM=`She ___ in Cable Street.|lives|live;living|Com she, he e it, o verbo no presente ganha -s: she lives.
You ___ see the ship because of the fog.|cannot|not can;don't can|A negativa de can é cannot ou can't, sem "do".
___ you know this woman?|Do|Does;Are|Perguntas no presente com you usam do.
___ he have a knife?|Does|Do;Is|Perguntas no presente com he usam does, e o verbo fica sem -s.
There ___ four people in the pub.|are|is;have|There are = há, para mais de um. O verbo have não serve aqui.
There ___ a letter under the bed.|is|are;has|There is = há, para uma coisa só.
He is ___ killer.|the|a the;an|The indica alguém específico: o assassino.
She has ___ umbrella and a hat.|an|a;the a|Use an antes de som de vogal.
Look! The bear ___ to us.|is coming|comes;come|O que acontece agora usa be + -ing.
You ___ find some food, or you are going to die.|must|must to;musts|Depois de must vem o verbo sem to.
Yesterday I ___ at home.|was|am;were|O passado de am é was.
Where ___ you at six o'clock?|were|was;are|Com you, o passado de be é were.
I ___ the killer last night.|saw|see;seed|See é irregular: see, saw.
She ___ to the hospital yesterday.|went|goes;goed|Go é irregular: go, went.
They ___ like cold water.|don't|doesn't;not|Com they, a negativa usa don't.
He ___ speak English.|doesn't|don't;isn't|Com he, a negativa usa doesn't.
This is my friend. ___ name is Rosy.|Her|His;She|Her = dela. His = dele.
This is Jack. ___ ship is the Californian.|His|Her;He|His = dele. Her = dela.
The plane is ___ the snow.|in|at;to|Dentro da neve: in the snow.
The book is ___ the table.|on|in;at|Em cima de uma superfície: on.
The ship leaves ___ midnight.|at|in;on|Horas pedem at: at midnight, at six o'clock.
We are going to meet ___ Monday.|on|in;at|Dias da semana pedem on.
It is very cold ___ winter.|in|on;at|Meses, estações e anos pedem in.
The bear is ___ than the wolf.|bigger|big;biggest|Comparação com than: bigger than.
This is the ___ night of my life.|longest|longer;long|O superlativo de long é the longest.
Gold is ___ than snow.|heavier|more heavy;heavy|Heavy vira heavier: o y muda para i.
How ___ men are on the ship?|many|much;lot|Many é para o que se conta: men, ships.
How ___ water do you have?|much|many;any|Much é para o que não se conta: water, food.
I don't have ___ matches.|any|some;no|Em frases negativas, use any.
There is ___ smoke above the trees.|some|any;a|Em frases afirmativas, use some.
You are cold. You ___ make a fire.|should|should to;must to|Depois de should, o verbo vem sem to.
___ eat the red fruit! It is poisonous.|Don't|Not;No|Ordem negativa: Don't + verbo.
___ quiet! There is a wolf.|Be|Are;Is|Ordem com o verbo be: Be quiet!
I am going ___ the police.|to call|call;calling|Planos: be going to + verbo.
What is he ___ in his hand?|holding|hold;holds|Pergunta sobre agora: is he holding.
The three ___ are very cold.|women|womans;womens|O plural de woman é women.
I can see six ___.|wolves|wolfs;wolf|O plural de wolf é wolves.
Listen to ___! I am the captain.|me|I;my|Depois de verbo ou preposição, use me.
The dog is hungry. Give ___ some food.|it|he's;its|It serve de objeto para animais.
He ___ his arm when he fell.|broke|breaked;break|Break é irregular: break, broke.
You walk ___ through the snow.|slowly|slow;slower|Para dizer como, use o advérbio: slow + ly.
Can you ___ the bell?|hear|to hear;hears|Depois de can, o verbo vem sem to e sem -s.
Whose coat is this? It is ___.|Jack's|Jack;of Jack|Posse: nome + 's.
The snow is ___ cold, but I can walk.|very|much;many|Antes de adjetivo, use very.`.split('\n').map(l=>{const[q,c,e,d]=l.split('|');const t=q+c;/* frases com nomes ou cenas de uma história só aparecem nela */return{q,c,e:e.split(';'),d,h:/Cable|Rosy|Jack|police|killer|pub|knife/.test(t)?'londres':/bear|wol[fv]|plane|matches|snow/.test(t)?'survive':''}});
/* passado regular inventado, do jeito que o aluno costuma errar: runned, goed, taked */
const errado=a=>a.endsWith('e')?a+'d':/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(a)?a+a.slice(-1)+'ed':a+'ed';
/* para comparar fala e ditado: números por extenso e contrações abertas valem o mesmo */
const NUM='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const igual=t=>t.replace(/[’]/g,"'").toLowerCase().replace(/\b(\d+):00\b/g,"$1 o'clock").replace(/\b\d+\b/g,n=>NUM[n]||n).replace(/\b(can)(?:'t|not)\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/\blet's\b/g,'let us').replace(/\b(it|he|she|that|there|what|where|who|here)'s\b/g,'$1 is').replace(/\bo clock\b/g,"o'clock").replace(/\bok\b/g,'okay');
/* gramática que a pessoa errou volta mais vezes */
const refazer=g=>P.gr?.[g.q];
const Aula={
/* palavras de conteúdo das páginas já lidas */
vocab(h,cam){const s=new Set();for(const id of new Set(cam))for(const w of(HIST[h].sec[id].en.join(' ').match(/[A-Za-zé]+(?:['’][a-z]+)?/g)||[])){const a=acha(w);if(a&&!a.g&&!NOMES.has(a.w))s.add(a.w)}return[...s]},
curto:pt=>pt.split(';')[0].replace(/ \(.*?\)/g,''),
outras(w,n,pool){const pt=PAL[w].pt,r=[],v=embaralha(pool.length>14?pool:Object.keys(PAL).filter(x=>!PAL[x].g&&!NOMES.has(x)));const c=new Set([this.curto(pt)]);for(const x of v){const k=this.curto(PAL[x].pt);if(PAL[x].b!=PAL[w].b&&!c.has(k)&&!pt.includes(k)&&!PAL[x].pt.includes(this.curto(pt))){c.add(k);r.push(x);if(r.length==n)break}}return r},
/* uma pergunta de 3 opções; as palavras do caderno que estão vencendo têm preferência */
gera(h,cam,tipo){const P=this.vocab(h,cam),dev=Cad.devidas(P);tipo=tipo||sorteia(['sig','sig','gram','gram','ouvir','inv','passado','buraco']);
if(tipo=='gram'){const G=GRAM.filter(g=>!g.h||g.h==h),R=G.filter(g=>refazer(g)),g=R.length&&Math.random()<.4?sorteia(R):sorteia(G);return{g:g.q,tipo:'gramática',p:g.q.replace('___','_____'),o:embaralha([g.c,...g.e]),c:g.c,d:g.d}}
if(tipo=='passado'){const[a,b]=sorteia(IRREG.filter(x=>x[0]!=x[1])),e=new Set([errado(a)]);while(e.size<2){const x=sorteia(IRREG)[1];if(x!=b)e.add(x)}return{tipo:'passado',p:`Today: ${a}. Yesterday: _____`,o:embaralha([b,...e]),c:b,d:`${a} é irregular: ${a}, ${b} (${this.curto(PAL[a]?.pt||'')}).`,som:'w.'+b,w:b}}
if(tipo=='buraco'){const id=sorteia(cam),f=embaralha(frases(HIST[h].sec[id].en.join(' '))).find(x=>x.split(' ').length>4&&x.length<110&&this.alvoB(x));if(f){const w=this.alvoB(f),o=this.outras(norma(w),2,P);if(o.length==2)return{tipo:'leitura',p:f.replace(new RegExp(`(?<![a-zé])${w}(?![a-zé])`),'_____'),o:embaralha([w,...o]),c:w,d:`${w} = ${PAL[norma(w)].pt}`,w:norma(w)}}tipo='sig'}
const w=dev.length&&Math.random()<.6?sorteia(dev):sorteia(P.length?P:['snow','fire','help']),o=this.outras(w,2,P),pt=this.curto(PAL[w].pt),d=`${w} = ${PAL[w].pt}`;
if(tipo=='ouvir')return{tipo:'escuta',p:'Que palavra você ouviu?',o:embaralha([w,...o]),c:w,d,som:'w.'+w,toca:1,w};
if(tipo=='inv')return{tipo:'vocabulário',p:`Como se diz “${pt}”?`,o:embaralha([w,...o]),c:w,d,w,som:'w.'+w};
return{tipo:'vocabulário',p:`O que quer dizer “${w}”?`,o:embaralha([pt,...o.map(x=>this.curto(PAL[x].pt))]),c:pt,d,w,som:'w.'+w}},
alvoB(f){const L=(f.match(/[A-Za-zé]{4,}/g)||[]).filter(w=>{const a=acha(w);return a&&!a.g&&!NOMES.has(a.w)&&w[0]==w[0].toLowerCase()&&f.match(/[A-Za-zé]+/g).filter(x=>x==w).length==1});return L.length?L[f.length%L.length]:null},
limpa:t=>t.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9' ]/g,' ').replace(/(^|\s)'+|'+(\s|$)/g,' ').trim().split(/\s+/).filter(Boolean),
/* compara o que a pessoa escreveu ou disse com a frase certa: devolve cada palavra certa marcada como acertada ou não */
compara(certa,dita){const a=this.limpa(igual(certa)),b=this.limpa(igual(dita)),n=a.length,m=b.length,T=[...Array(n+1)].map(()=>Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)T[i][j]=a[i]==b[j]?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]);const r=[];let i=0,j=0;while(i<n){if(j<m&&a[i]==b[j]){r.push([a[i],1]);i++;j++}else if(j<m&&T[i][j+1]>=T[i+1][j])j++;else{r.push([a[i],0]);i++}}const ok=T[0][0];return{r,nota:n?ok/Math.max(n,m):0}},
/* peças para montar uma frase; intrusos = palavras que não entram */
pecas(f,intr=0){const w=f.split(' ');const x=embaralha(['is','do','a','to','he','are','at','not'].filter(y=>!w.map(norma).includes(y))).slice(0,intr);return embaralha([...w,...x].map((t,i)=>({t,i})))},
};
/* CADERNO — palavras guardadas, com revisão espaçada em 5 caixas (0, 1, 3, 7, 16 dias) */
const PRAZO=[0,1,3,7,16];
const Cad={get c(){return P.cad},hoje:()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),
poe(w,de){if(!PAL[w]||P.cad[w])return false;P.cad[w]={cx:0,em:this.hoje(),de};salvaP();return true},tira(w){delete P.cad[w];salvaP()},
devidas(pool){return Object.keys(P.cad).filter(w=>PAL[w]&&P.cad[w].em<=this.hoje()&&(!pool||pool.includes(w)))},
nota(w,ok){const c=P.cad[w];if(!c){if(!ok&&w&&PAL[w]&&!PAL[w].g)this.poe(w,'erro');return}c.cx=ok?Math.min(4,c.cx+1):0;c.em=this.hoje()+PRAZO[c.cx];salvaP()}};
/* FALA — reconhecimento de voz do navegador, quando existe; para() desliga o microfone */
const Fala={C:window.SpeechRecognition||window.webkitSpeechRecognition,no:false,ok(){return!!this.C&&!this.no},para(){const r=this.r;this.r=null;try{r?.abort()}catch(e){}},ouve(){this.para();return new Promise((ok,no)=>{const r=this.r=new this.C();r.lang='en-US';r.interimResults=false;r.maxAlternatives=3;let v=[];r.onresult=e=>{v=[...e.results[0]].map(x=>x.transcript)};r.onerror=e=>{if(['not-allowed','service-not-allowed','audio-capture'].includes(e.error))this.no=true;no(e.error)};r.onend=()=>v.length?ok(v):no('no-speech');try{r.start()}catch(e){no('erro')}})}};
