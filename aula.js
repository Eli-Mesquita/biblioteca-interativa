/* AULA — todos os exercícios saem das frases das páginas que a pessoa leu: vocabulário, gramática, compreensão, escuta,
   passado, ditado, ordem e fala. banco() lista o que cada página permite; Sessao impede que um exercício se repita. */
const PAL={};DIC.split(/;(?=~?[a-zé',]+=)/).forEach(e=>{const i=e.indexOf('='),g=e[0]=='~',f=e.slice(g?1:0,i).split(','),pt=e.slice(i+1);f.forEach(w=>PAL[w]={b:f[0],pt,g})});
const NOMES=new Set('mycroft pound freewell whitechapel vane jack dorn californian annie rosy reed jacks gravesend liverpool bombay chris sam hill limehouse london paris canada india russia russian thames'.split(' '));
const norma=w=>w.toLowerCase().replace(/’/g,"'").replace(/^'+|'+$/g,'').replace(/'s$/,'');
const acha=w=>{const n=norma(w);return PAL[n]?{w:n,...PAL[n]}:null};
const embaralha=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},sorteia=a=>a[Math.random()*a.length|0];
/* passado regular inventado, do jeito que o aluno costuma errar: runned, goed, taked */
const errado=a=>a.endsWith('e')?a+'d':/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(a)?a+a.slice(-1)+'ed':a+'ed';
/* para comparar fala e ditado: números por extenso e contrações abertas valem o mesmo */
const NUM='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const igual=t=>t.replace(/[’]/g,"'").toLowerCase().replace(/\b(\d+):00\b/g,"$1 o'clock").replace(/\b\d+\b/g,n=>NUM[n]||n).replace(/\b(can)(?:'t|not)\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/\blet's\b/g,'let us').replace(/\b(it|he|she|that|there|what|where|who|here)'s\b/g,'$1 is').replace(/\bo clock\b/g,"o'clock").replace(/\bok\b/g,'okay');
/* formas erradas, do jeito que o aluno costuma trocar */
const ing=b=>b=='be'?'being':/[^e]e$/.test(b)?b.slice(0,-1)+'ing':/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(b)?b+b.slice(-1)+'ing':b+'ing';
/* SESSÃO — nenhum exercício volta na mesma sessão. A sessão vale para os dois livros, resiste a recarregar a página
   e termina depois de 6 horas sem uso. */
const Sessao={get u(){const s=P.sessao;if(!s||Date.now()-s.t>216e5)P.sessao={t:Date.now(),u:[]};return P.sessao.u},ja(k){return this.u.includes(k)},usa(...k){this.u.push(...k);P.sessao.t=Date.now();salvaP()}};
/* preposições em que só uma resposta serve */
const PREP=[[/\b(at) (?:midnight|home|night|six|half|you\b)/,'at',['in','on'],'Horas, home e night pedem at: at midnight, at home. E olhamos at alguém.'],[/\b(in) (?:the morning|winter|spring|summer|November|January|April|July|the middle|London|Canada|Bombay|India|Whitechapel|bed|prison)/,'in',['at','on'],'Lugares fechados, cidades, meses e estações pedem in.'],[/\blisten(?:s|ing)? (to)\b/,'to',['at','for'],'Listen sempre pede to.'],[/\bwait(?:s|ing)? (for)\b/,'for',['to','at'],'Esperar alguém ou algo: wait for.'],[/\blook(?:s|ing)? (at) /,'at',['to','in'],'Olhar para: look at.'],[/\bafraid (of)\b/,'of',['from','with'],'Ter medo de: afraid of.'],[/\bfull (of)\b/,'of',['with','from'],'Cheio de: full of.'],[/\b(?:lot|cup|piece|thousands|hundreds|pictures?|bottle|side|top|out|line) (of)\b/,'of',['from','for'],'A ligação é com of: a cup of tea, a lot of snow.'],[/\b(on) (?:Monday|the table|the floor|the ground|the wall)/,'on',['in','at'],'Em cima de uma superfície, ou com dias da semana: on.']];
const OBJ={me:['I','my'],him:['he','his'],them:['they','their'],us:['we','our']},POSS={my:['me','I'],his:['he','him'],her:['she','hers'],your:['you','yours'],their:['they','them'],our:['we','us']};
const BE={is:[['are','be'],'Uma pessoa ou coisa só (he, she, it) pede is.'],are:[['is','be'],'Com you, we, they e plural, o verbo é are.'],was:[['were','be'],'Passado de is: was, para uma pessoa ou coisa só.'],were:[['was','be'],'Passado de are: were, com you e com plural.'],am:[['is','are'],'Com I, o verbo é am.']};
const Aula={
/* palavras de conteúdo das páginas já lidas */
vocab(h,cam){const s=new Set();for(const id of new Set(cam))for(const w of(HIST[h].sec[id].en.join(' ').match(/[A-Za-zé]+(?:['’][a-z]+)?/g)||[])){const a=acha(w);if(a&&!a.g&&!NOMES.has(a.w))s.add(a.w)}return[...s]},
curto:pt=>pt.split(';')[0].replace(/ \(.*?\)/g,''),
outras(w,n,pool){const pt=PAL[w].pt,r=[],v=embaralha(pool.length>14?pool:Object.keys(PAL).filter(x=>!PAL[x].g&&!NOMES.has(x)));const c=new Set([this.curto(pt)]);for(const x of v){const k=this.curto(PAL[x].pt);if(PAL[x].b!=PAL[w].b&&!c.has(k)&&!pt.includes(k)&&!PAL[x].pt.includes(this.curto(pt))){c.add(k);r.push(x);if(r.length==n)break}}return r},
/* todos os exercícios que as frases de uma página permitem. Cada um: chave, frase de onde saiu, tipo, pergunta */
B:new Map(),
banco(h,id){const K=h+'.'+id;if(this.B.has(K))return this.B.get(K);const s=HIST[h].sec[id],fr=frases(s.en.join(' ')),B=[];
/* a frase com lacuna no trecho que começa em i */
fr.forEach((f,n)=>{const F=f,lac=(i,t)=>f.slice(0,i)+'_____'+f.slice(i+t.length),poe=(tipo,i,c,e,d,x={})=>{if(f.length<150&&new Set([c,...e]).size>2)B.push({k:`${tipo}|${F}|${i}`,F,n,h,id,tipo,p:lac(i,c),c,e,d,alvo:c,...x})};let m;
const cada=(re,fn)=>{for(const m of f.matchAll(re))fn(m,m.index+m[0].lastIndexOf(m[m.length-1]))};
cada(/(?<![A-Za-z'])(is|are|was|were|am)(?![A-Za-z'])/g,(m,i)=>poe('verbo be',i,m[1],BE[m[1]][0],BE[m[1]][1]));
cada(/\b(?:is|are|am|was|were|'m|'re) (?:not )?([a-z]+ing)\b/g,(m,i)=>{const b=PAL[m[1]]?.b;if(b&&b!=m[1])poe('ação em curso',i,m[1],[b,'to '+b],'Ação em andamento: be + verbo com -ing.')});
cada(/\b(?:can|cannot|can't|must|should|will|could) (?:not |only |never )?([a-z]+)\b/g,(m,i)=>{const w=m[1],a=PAL[w];if(a&&!a.g&&a.b==w)poe('can, must e will',i,w,['to '+w,ing(w)],'Depois de can, must, should e will, o verbo vem sem to e sem terminação.')});
cada(/\b(?:[Hh]e|[Ss]he|[Ii]t) ([a-z]+s)\b/g,(m,i)=>{const w=m[1],a=PAL[w];if(a&&!a.g&&a.b!=w&&/s$/.test(w)&&!/ss$/.test(w))poe('presente com he, she e it',i,w,[a.b,ing(a.b)],'Com he, she e it, o verbo no presente ganha -s.')});
cada(/(['?!,.]) (says) /g,(m,i)=>poe('presente com he, she e it',i,'says',['say','saying'],'Uma pessoa só fala: he says, the captain says.'));
cada(/\b(cannot)\b/g,(m,i)=>poe('negativa',i,'cannot',['not can',"don't can"],'A negativa de can é cannot ou can\'t, sem do.'));
cada(/\b(does not|do not|doesn't|don't)\b/g,(m,i)=>{const c=m[1],u=/does/.test(c),q=/n't/.test(c);poe('negativa',i,c,u?[q?"don't":'do not',q?"isn't":'is not']:[q?"doesn't":'does not',q?"aren't":'are not'],u?'Com he, she e it, a negativa usa does not.':'Com I, you, we, they e em ordens, a negativa usa do not.')});
cada(/\b(?:to|at|for|with|near|behind|from|of|tell|tells|told|see|sees|help|helps|believe|follow|gives|give|on|watches|asks) (me|him|them|us)\b/g,(m,i)=>poe('pronomes',i,m[1],OBJ[m[1]],`Depois de verbo ou preposição, use ${m[1]}.`));
cada(/\b(my|his|her|your|their|our)(?= ([a-z]+))/g,(m)=>{const a=PAL[f.slice(m.index+m[1].length+1).match(/^[a-z]+/)?.[0]];if(a&&!a.g)poe('de quem é',m.index,m[1],POSS[m[1]],{my:'my = meu, minha',his:'his = dele',her:'her = dela',your:'your = seu, sua',their:'their = deles, delas',our:'our = nosso, nossa'}[m[1]]+'. Vem antes do nome, sem artigo.')});
cada(/\b(an?) (?=([a-z]+))/g,(m)=>poe('a ou an',m.index,m[1],m[1]=='an'?['a','two']:['an','two'],m[1]=='an'?'An vem antes de som de vogal.':'A vem antes de som de consoante.'));
cada(/\b(many|much) [a-z]/g,(m)=>{const i=m.index,c=m[1];if(!/much (too|better|bigger)/.test(f.slice(i)))poe('many ou much',i,c,c=='many'?['much','very']:['many','very'],'Many é para o que se conta; much, para o que não se conta.')});
cada(/\b([a-z]+er) than\b/g,(m)=>{const c=m[1],b=PAL[c]?.b;if(b&&b!=c)poe('comparação',m.index,c,[b,c.replace(/er$/,'est')],`Comparação com than: ${c} than.`)});
for(const[re,c,e,d]of PREP)if((m=f.match(re)))poe('preposição',m.index+m[0].indexOf(m[1]+(m[0].startsWith(m[1])?'':'')),c,e,d);
for(const m of f.matchAll(/(?<![A-Za-z'])([a-z]+)(?![A-Za-z'])/g)){const v=IRREG.find(x=>x[1]==m[1]&&x[0]!=x[1]&&x[0]!='be');if(!v||/\b(the|The|go|then|turns?|your) $/.test(f.slice(0,m.index))||/\b(have|has|is|are|was|were|be) (not )?$/.test(f.slice(0,m.index)))continue;const[a,b]=v,e=errado(a);B.push({k:`passado|${F}|${m.index}`,F,n,h,id,tipo:'passado',p:lac(m.index,b)+` (${a}, no passado)`,c:b,e:[a,e==b?ing(a):e],d:`${a} é irregular: ${a}, ${b} (${this.curto(PAL[a]?.pt||'')}).`,alvo:b,som:'w.'+b,w:b})}
/* palavras de conteúdo: lacuna, sentido e escuta, sempre com a frase da história */
for(const m of f.matchAll(/(?<![A-Za-z'])([a-zé]{3,})(?![A-Za-z'])/g)){const w=m[1],a=PAL[w];if(!a||a.g||NOMES.has(w)||f.length>=150)continue;const x={F,n,h,id,w,alvo:w,d:`${w} = ${a.pt}`},pt=this.curto(a.pt);
B.push({...x,k:`leitura|${F}|${m.index}`,tipo:'leitura',p:lac(m.index,w),dica:pt,c:w,pal:1},{...x,k:`vocabulário|${F}|${m.index}`,tipo:'vocabulário',p:f,marca:[m.index,w.length],perg:`Nesta frase, o que quer dizer “${w}”?`,c:pt,pal:2,som:'w.'+w},{...x,k:`escuta|${F}|${m.index}`,tipo:'escuta',p:lac(m.index,w),perg:'Ouça e complete a frase com a palavra que você ouviu.',c:w,pal:1,som:'w.'+w,toca:1})}});
/* compreensão: qual frase da página diz isto? */
s.en.forEach((p,q)=>{const a=frases(p),b=frases(s.pt[q]||'');if(a.length!=b.length)return;const z=frases(s.en.slice(0,q).join(' ')||'').filter(Boolean).length;a.forEach((f,i)=>{const n=z+i,o=fr.filter((g,j)=>j!=n&&g.length<110&&g!=f&&g.length>14);if(f.length>14&&f.length<110&&o.length>1)B.push({k:'compreensão|'+f,F:f,n,h,id,tipo:'compreensão',perg:'Qual frase da história diz isto?',p:b[i],c:f,e:null,o3:o,d:'Releia a frase no texto depois de responder.',alvo:'',tudo:1})})});
this.B.set(K,B);return B},
/* escolhe um exercício que ainda não apareceu na sessão: primeiro da página aberta, depois das últimas lidas.
   A gramática que a pessoa mais erra tem preferência, sempre em frase nova. */
gera(h,cam,tipos){const ids=[...new Set(cam.slice().reverse())].filter(i=>HIST[h].sec[i]),er=P.gr||{},novo=q=>!Sessao.ja(q.k)&&(!tipos||tipos.includes(q.tipo));let L=[];
for(let volta=0;volta<3&&!L.length;volta++)for(const id of ids){/* 1ª volta: frase e palavra inéditas; 2ª: só a frase; 3ª: só o exercício */const c=this.banco(h,id).filter(q=>novo(q)&&(volta>1||!Sessao.ja('f|'+q.F))&&(volta>0||!q.alvo||!Sessao.ja('a|'+q.alvo)));if(c.length){L=c;break}}
if(!L.length)return null;const dev=new Set(Cad.devidas()),rev=L.filter(q=>q.w&&dev.has(q.w)),T=[...new Set(L.map(q=>q.tipo))];
if(rev.length&&Math.random()<.5)L=rev;else{const peso=t=>(er[t]?4:1)*(Sessao.ja('t|'+t)?1:2),tot=T.reduce((a,t)=>a+peso(t),0);let x=Math.random()*tot,t=T[0];for(const y of T){x-=peso(y);if(x<0){t=y;break}}L=L.filter(q=>q.tipo==t)}
return this.monta(sorteia(L),h,cam)},
monta(b,h,cam){const q={...b},V=this.vocab(h,cam);let e=q.e;if(q.pal){const o=this.outras(q.w,2,V);e=q.pal==2?o.map(x=>this.curto(PAL[x].pt)):o}if(q.o3)e=embaralha(q.o3).slice(0,2);q.o=embaralha([q.c,...e]);q.certa=q.p.replace('_____',q.c).replace(/ \([a-z]+, no passado\)$/,'');
Sessao.usa(...[q.k,'f|'+q.F,q.alvo&&'a|'+q.alvo,'t|'+q.tipo].filter(x=>x&&!Sessao.ja(x)));return q},
/* frase da história com a palavra do caderno: primeiro das páginas já lidas */
frase(w){const r=new RegExp(`(?<![A-Za-z'])${w}(?![A-Za-z'])`),V=[],N=[];for(const h in HIST)for(const id in HIST[h].sec)for(const f of frases(HIST[h].sec[id].en.join(' ')))if(f.length<120&&r.test(f))(P.vistas?.[h]?.[id]?V:N).push(f);const L=V.length?V:N,z=L.filter(f=>!Sessao.ja('cf|'+f));return sorteia(z.length?z:L)},
/* frase fixa para o glossário, das páginas lidas se houver */
exemplo(w){const r=new RegExp(`(?<![A-Za-z'])${w}(?![A-Za-z'])`,'i');let N='';for(const h in HIST)for(const id in HIST[h].sec)for(const f of frases(HIST[h].sec[id].en.join(' ')))if(f.length<120&&r.test(f)){if(P.vistas?.[h]?.[id])return f;N=N||f}return N},
limpa:t=>t.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9' ]/g,' ').replace(/(^|\s)'+|'+(\s|$)/g,' ').trim().split(/\s+/).filter(Boolean),
/* compara o que a pessoa escreveu ou disse com a frase certa: devolve cada palavra certa marcada como acertada ou não */
compara(certa,dita){const a=this.limpa(igual(certa)),b=this.limpa(igual(dita)),n=a.length,m=b.length,T=[...Array(n+1)].map(()=>Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)T[i][j]=a[i]==b[j]?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]);const r=[];let i=0,j=0;while(i<n){if(j<m&&a[i]==b[j]){r.push([a[i],1]);i++;j++}else if(j<m&&T[i][j+1]>=T[i+1][j])j++;else{r.push([a[i],0]);i++}}const ok=T[0][0];return{r,nota:n?ok/Math.max(n,m):0}},
/* peças para montar uma frase; intrusos = palavras que não entram */
pecas(f,intr=0){const w=f.split(' ');const x=embaralha(['is','do','a','to','he','are','at','not'].filter(y=>!w.map(norma).includes(y))).slice(0,intr);return embaralha([...w,...x].map((t,i)=>({t,i})))},
};
/* CADERNO — palavras guardadas, com revisão espaçada em 5 caixas (0, 1, 3, 7, 16 dias) */
const PRAZO=[0,1,3,7,16];
const Cad={get c(){return P.cad},hoje:()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),
/* f = a frase da história em que a palavra apareceu; q = quando entrou */
poe(w,de,f){if(!PAL[w]||P.cad[w])return false;P.cad[w]={cx:0,em:this.hoje(),de,q:Date.now(),...(f?{f}:{})};salvaP();return true},tira(w){delete P.cad[w];salvaP()},
devidas(pool){return Object.keys(P.cad).filter(w=>PAL[w]&&P.cad[w].em<=this.hoje()&&(!pool||pool.includes(w)))},
nota(w,ok){const c=P.cad[w];if(!c){if(!ok&&w&&PAL[w]&&!PAL[w].g)this.poe(w,'erro');return}c.cx=ok?Math.min(4,c.cx+1):0;c.em=this.hoje()+PRAZO[c.cx];salvaP()}};
/* FALA — reconhecimento de voz do navegador, quando existe; para() desliga o microfone */
const Fala={C:window.SpeechRecognition||window.webkitSpeechRecognition,no:false,ok(){return!!this.C&&!this.no},para(){const r=this.r;this.r=null;try{r?.abort()}catch(e){}},ouve(){this.para();return new Promise((ok,no)=>{const r=this.r=new this.C();r.lang='en-US';r.interimResults=false;r.maxAlternatives=3;let v=[];r.onresult=e=>{v=[...e.results[0]].map(x=>x.transcript)};r.onerror=e=>{if(['not-allowed','service-not-allowed','audio-capture'].includes(e.error))this.no=true;no(e.error)};r.onend=()=>v.length?ok(v):no('no-speech');try{r.start()}catch(e){no('erro')}})}};
