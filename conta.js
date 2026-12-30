/* CONTA — várias contas no mesmo aparelho, cada uma com nome, avatar e progresso próprios.
   Não há servidor: tudo fica no armazenamento do navegador. Para mudar de aparelho, a conta sai e entra por arquivo.
   Sem conta, o progresso fica na chave CH, a mesma das primeiras versões. */
const CH='biblioteca-interativa-1';
const novoP=()=>({cad:{},fins:{londres:{},survive:{}},fd:{},vistas:{londres:{},survive:{}},st:{certo:{},erro:{},cons:0,trad:0,ouv:0,seg:0},cfg:{som:true,vel:1,modo:'custo',antes:false,auto:false,letra:1,orig:false,esc:false},sv:{}});
const Conta={IX:'biblioteca-interativa-contas',l:[],at:null,visita:false,
AV:[['pound','o detetive'],['chris','a exploradora'],['annie','a moça de cabelo castanho'],['rapaz','o rapaz loiro'],['medica','a médica'],['capitao','o capitão'],['moca','a moça de coque'],['pescador','o pescador'],['menino','a criança de boné'],['amigo','o cachorro'],['lobo','o lobo'],['urso','o urso'],['coelho','o coelho'],['passaro','o passarinho']],
COR:[['#ffcf5a','amarelo'],['#8fd3f0','azul'],['#9be0b0','verde'],['#f5a6b8','rosa'],['#c3a2ff','roxo'],['#ff9a6a','laranja']],
le(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
poe(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},
indice(){const g=this.le(this.IX);this.l=Array.isArray(g?.l)?g.l.filter(c=>c&&/^[a-z0-9]+$/.test(c.id)&&typeof c.nome=='string'):[];return g},
inicia(){const g=this.indice();this.visita=!!g?.visita;this.at=this.l.some(c=>c.id==g?.at)?g.at:null},
grava(){return this.poe(this.IX,{at:this.at,l:this.l,visita:this.visita})},
chave(id=this.at){return id?CH+':'+id:CH},
eu(){return this.l.find(c=>c.id==this.at)||null},
/* junta o que foi salvo com os campos que surgiram depois */
abre(id=this.at){const p=novoP(),g=this.le(this.chave(id));if(!g||typeof g!='object')return p;const r={...p,...g,fins:{...p.fins,...g.fins},vistas:{...p.vistas,...g.vistas},st:{...p.st,...g.st},cfg:{...p.cfg,...g.cfg}};if(!['livre','sem'].includes(r.cfg.modo))r.cfg.modo=r.cfg.modo=='imersao'?'sem':'custo';return r},
/* erro no nome, ou '' se está bom */
nomeRuim(n,id){n=n.trim();return n.length<2?'Escreva um nome com pelo menos 2 letras.':n.length>20?'Use no máximo 20 letras.':this.l.some(c=>c.id!=id&&c.nome.toLowerCase()==n.toLowerCase())?'Já existe uma conta com esse nome neste aparelho.':''},
cria(nome,av,cor,p,id){this.indice();const c={id:id||Date.now().toString(36)+Math.random().toString(36).slice(2,8),nome:nome.trim(),av,cor};if(!this.poe(CH+':'+c.id,p||novoP()))return null;this.l=this.l.filter(x=>x.id!=c.id).concat(c);return this.grava()?c:null},
muda(id,o){this.indice();const c=this.l.find(x=>x.id==id);if(c)Object.assign(c,o);this.grava()},
apaga(id){this.indice();try{localStorage.removeItem(CH+':'+id)}catch(e){}this.l=this.l.filter(c=>c.id!=id);if(this.at==id)this.at=null;this.grava()},
temVisita(){const g=this.le(CH);return!!g&&(Object.keys(g.cad||{}).length>0||Object.values(g.vistas||{}).some(v=>Object.keys(v||{}).length>0))},
arquivo(p){const c=this.eu(),q=JSON.parse(JSON.stringify(p));for(const h in q.sv)q.sv[h]={e:q.sv[h].e};delete q.sessao;return JSON.stringify({app:'biblioteca-interativa',v:1,id:c.id,nome:c.nome,av:c.av,cor:c.cor,p:q})},
/* arquivo vindo de fora: só entram campos conhecidos, com o tipo certo */
importa(t){let g;try{g=JSON.parse(t)}catch(e){return null}if(g?.app!='biblioteca-interativa'||!g.p||typeof g.p!='object')return null;const p=novoP(),q=g.p,n=x=>Math.max(0,Number(x)||0),ob=x=>x&&typeof x=='object'?x:{};
for(const w in ob(q.cad))if(Object.hasOwn(PAL,w)){const c=ob(q.cad[w]);p.cad[w]={cx:Math.min(4,n(c.cx)|0),em:n(c.em),q:n(c.q),de:String(c.de||'').slice(0,40),...(c.f?{f:String(c.f).slice(0,300)}:{})}}
for(const h in HIST){const S=HIST[h].sec;for(const i in ob(q.fins?.[h]))if(Object.hasOwn(S,i)&&S[i].fim){p.fins[h][i]=Math.max(1,n(q.fins[h][i]));const d=n(q.fd?.[h+'.'+i]);if(d)p.fd[h+'.'+i]=d}for(const i in ob(q.vistas?.[h]))if(Object.hasOwn(S,i))p.vistas[h][i]=1;
const e=q.sv?.[h]?.e;if(e&&e.h==h&&Object.hasOwn(S,e.sec)&&!/[<>]/.test(JSON.stringify(e))&&[e.it,e.pi,e.cam].every(Array.isArray)&&[e.ene,e.ene0,e.hab,e.sor].every(Number.isFinite)&&e.m&&Object.keys(HIST[h].med).every(k=>Number.isFinite(e.m[k]))&&Object.hasOwn(HIST[h].perfis,e.perfil)){e.it=e.it.filter(i=>HIST[h].itens[i]||HIST[h].extra?.[i]);e.pi=e.pi.filter(i=>HIST[h].pistas[i]);e.cam=e.cam.filter(i=>Object.hasOwn(S,i));p.sv[h]={e,hist:[JSON.stringify(e)]}}
if(typeof q.txt?.[h]=='string')(p.txt=p.txt||{})[h]=q.txt[h].slice(0,8000)}
for(const k of['certo','erro'])for(const t in ob(q.st?.[k]))if(/^[\p{L}() -]{2,40}$/u.test(t))p.st[k][t]=n(q.st[k][t]);for(const k of['cons','trad','ouv'])p.st[k]=n(q.st?.[k]);
const c=ob(q.cfg);for(const k of['som','antes','auto','orig','esc'])if(typeof c[k]=='boolean')p.cfg[k]=c[k];if(c.modo=='imersao')p.cfg.modo='sem';else if(['livre','sem'].includes(c.modo))p.cfg.modo=c.modo;if([.9,1,1.2,1.45].includes(c.letra))p.cfg.letra=c.letra;if(c.vel==.75)p.cfg.vel=.75;
return{id:/^[a-z0-9]{8,24}$/.test(g.id)?g.id:null,nome:String(g.nome||'Visitante').replace(/\s+/g,' ').trim().slice(0,20)||'Visitante',av:this.AV.some(a=>a[0]==g.av)?g.av:'pound',cor:this.COR.some(a=>a[0]==g.cor)?g.cor:this.COR[0][0],p}}};
Conta.inicia();
