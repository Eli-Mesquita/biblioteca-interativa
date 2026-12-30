/* Confere a biblioteca antes de enviar. Uso: node verifica.js   (sai com erro se achar problema) */
const fs=require('fs'),vm=require('vm'),path=require('path');process.chdir(__dirname);
const X=vm.runInNewContext(['historia-londres','historia-survive','dicionario','motor','indice-voz','arte','aula'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')+';({HIST,Jogo,frases,PAL,IRREG,VOZI,CEN,FIG,GRAM,NOMES,Aula,acha,norma})',{window:{},P:{cad:{}},console});
const {HIST,Jogo,frases,PAL,IRREG,VOZI,CEN,FIG,GRAM,NOMES,acha,norma}=X;const er=new Set(),av=new Set();
const fala=(k,seg,txt)=>{const t=seg/(txt.length+4);if(t>.16||t<.03)er.add(`gravação de tamanho estranho: ${k} (${seg.toFixed(1)} s) "${txt.slice(0,50)}"`)};
const pal=(t,on)=>(t.match(/[A-Za-zé]+(?:['’][a-z]+)?/g)||[]).forEach(w=>{const n=norma(w);if(n.length>1&&!acha(w)&&!NOMES.has(n))er.add(`fora do dicionário: ${n} (${on})`)});
for(const h of Object.values(HIST)){const poe=new Set(),usa=new Set(),tudo=new Set([...Object.keys(h.perfis),...Object.keys(h.itens),...Object.keys(h.pistas),...Object.keys(h.extra||{})]);
const fx=(l,on)=>l.forEach(x=>{const m=x.match(/^([*+_-])?(_?\w+)/);if('*+'.includes(x[0])&&!tudo.has(x.slice(1)))er.add(`item ou pista sem nome: ${x} (${on})`);if(x[0]=='_')poe.add(x)});
for(const s of Object.values(h.sec)){const on=h.id+'.'+s.id;if(!CEN[s.cena])er.add(`cenário ausente: ${s.cena} (${on})`);if(s.fig&&!FIG[s.fig])er.add(`figura ausente: ${s.fig} (${on})`);if(s.en.length!=s.pt.length)er.add('parágrafos EN/PT diferentes: '+on);if(!s.fim&&!s.op.some(o=>!o.se))av.add('sem saída livre: '+on);
fx(s.fx,on);pal(s.en.join(' '),on);for(const o of s.op){fx(o.fx,on);for(const a of[o.a,o.b,o.foge])if(a&&!h.sec[a])er.add(`link quebrado: ${on} → ${a}`);if(o.fig&&!FIG[o.fig])er.add(`figura ausente: ${o.fig} (${on})`);(o.se||'').split('&').filter(Boolean).forEach(c=>{const n=c.replace('!','').replace(/[<>=]+\d+$/,'');usa.add(n);if(n[0]!='_'&&n!='clues'&&!h.med[n]&&!tudo.has(n))er.add(`condição desconhecida: ${c} (${on})`)});if(o.t=='fala'){pal(o.en,on);const v=VOZI[on+'.q'];v?fala(on+'.q',v[2]/4000-.4,o.en):er.add('sem voz: '+on+'.q')}}
const v=VOZI[on],f=frases(s.en.join(' '));if(!v)er.add('sem voz: '+on);else if(v[3].length!=f.length)er.add('frases e voz diferentes: '+on);else f.forEach((t,i)=>fala(on+' frase '+i,(v[3][i+1]??v[2]/4000)-v[3][i]-.42,t))}
for(const f of poe)if(!usa.has(f)&&!['_semrelogio','_fire'].includes(f))er.add(`marca nunca usada: ${f} (${h.id})`);for(const f of usa)if(f[0]=='_'&&!poe.has(f)&&f!='_fire')er.add(`marca nunca ligada: ${f} (${h.id})`);
const R=Object.keys(h.perfis).map(p=>[p,Jogo.alcance(h.id,p)]);for(const id in h.sec){const q=R.filter(r=>r[1].has(id)).map(r=>r[0]);if(!q.length)er.add(`página inalcançável: ${h.id}.${id}`);else if(q.length<3&&h.sec[id].fim)av.add(`final só para ${q}: ${id}`)}}
for(const [a,b] of IRREG)for(const w of[a,b])if(!PAL[w])er.add('verbo fora do dicionário: '+w);
for(const w in PAL){const v=VOZI['w.'+w];if(!v)er.add('palavra sem voz: '+w);else{const s=v[2]/4000;if(s>.75+.09*w.length||s<.2)er.add(`palavra com tamanho estranho: ${w} (${s.toFixed(1)} s)`)}}
for(const k in VOZI)if(k[1]=='.'&&!PAL[k.slice(2)])er.add('voz sem uso: '+k);
for(const g of GRAM)pal(g.q.replace('___',g.c),'gramática');
const tam={};for(const v of Object.values(VOZI))tam[v[0]]=Math.max(tam[v[0]]||0,v[1]+v[2]);for(const p in tam)if(!fs.existsSync(`voz/${p}.mp3`)||fs.statSync(`voz/${p}.mp3`).size!=tam[p])er.add('pacote de voz não bate com o índice: '+p);
console.log([...av].map(x=>'aviso: '+x).join('\n'));console.log([...er].map(x=>'ERRO: '+x).join('\n'));console.log(er.size?er.size+' erros':'Tudo certo.');process.exitCode=er.size?1:0;
