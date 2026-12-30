/* PIXEL — transforma os desenhos de arte.js em pixel art de 320 × 180.
   1. desenha o SVG grande   2. cada quadradinho fica com a cor que mais aparece nele   3. contorno colorido nas figuras
   (a cor da própria roupa, mais escura)   4. luz do ambiente nas figuras, brilho dos lampiões e do fogo, tom da cena.
   São dois quadros por cena, alternados por CSS, e uma camada leve de neve, brasas, neblina ou poeira. */
const Px=(()=>{
const W=320,H=180,K=3,mem=new Map(),hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const xml=s=>s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');
/* quadro B: chama mais alta, água deslocada, corpo que respira */
const qdB=s=>s.replace(/class="fl"/g,'style="transform:scale(.8,1.2);transform-box:fill-box;transform-origin:50% 100%"').replace(/class="ag"/g,'transform="translate(20 0)"').replace(/class="bo b2"/g,'').replace(/class="bo[^"]*"/g,'transform="scale(1.008 1.02)"');
const qdA=s=>s.replace(/class="bo b2"/g,'transform="scale(1.008 1.02)"');
const tela=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
function abre(svg){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml(svg).replace('<svg ',`<svg width="${W*K}" height="${H*K}" `))})}
async function faz(svg,borda){const w=W*K,im=await abre(svg),g=document.createElement('canvas');g.width=w;g.height=H*K;const x=g.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,H*K);const s=x.getImageData(0,0,w,H*K).data,c=tela(),y=c.getContext('2d'),out=y.createImageData(W,H),d=out.data,op=new Uint8Array(W*H);
for(let j=0;j<H;j++)for(let i=0;i<W;i++){let best=0,bp=-1,nq=[],nn=[],np=[];
for(let v=0;v<K;v++)for(let u=0;u<K;u++){const p=((j*K+v)*w+i*K+u)*4,a=s[p+3],q=a<20?-2:(a>>6)<<12|(s[p]>>4)<<8|(s[p+1]>>4)<<4|s[p+2]>>4;let t=nq.indexOf(q);if(t<0){t=nq.length;nq.push(q);nn.push(0);np.push(p)}nn[t]++}
for(let t=0;t<nq.length;t++)if(nn[t]>best){best=nn[t];bp=nq[t]==-2?-1:np[t]}
if(bp<0)continue;const z=(j*W+i)*4,a=s[bp+3];
/* degraus de cor: faixas limpas em vez de degradê */
for(let e=0;e<3;e++)d[z+e]=Math.min(255,Math.round(s[bp+e]/9)*9);d[z+3]=a>215?255:a;if(a>215)op[j*W+i]=1}
if(borda)for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=j*W+i;if(op[q])continue;const n=i&&op[q-1]?q-1:i<W-1&&op[q+1]?q+1:j<H-1&&op[q+W]?q+W:j&&op[q-W]?q-W:-1;if(n>=0){const z=q*4,p=n*4;d[z]=d[p]*.26+14;d[z+1]=d[p+1]*.2+8;d[z+2]=d[p+2]*.3+30;d[z+3]=255}}
y.putImageData(out,0,0);return c}
/* brilho em degraus, para não parecer borrão */
function brilho(x,L,f,m=1){for(const[X,Y,r,c,a]of L){const[R,G,B]=hex(c),cx=X*.4,cy=Y*.4,rr=r*.4*(f?1.05:1),n=7;x.globalCompositeOperation='screen';for(let i=n;i>0;i--){x.fillStyle=`rgba(${R},${G},${B},${(a*m*.95/n).toFixed(3)})`;const q=Math.round(rr*i/n);for(let y=-q;y<=q;y++){const m=Math.round(Math.sqrt(q*q-y*y));x.fillRect(Math.round(cx)-m,Math.round(cy)+y,2*m,1)}}}x.globalCompositeOperation='source-over'}
function junta(b,f,p,B){const c=tela(),x=c.getContext('2d');x.drawImage(b,0,0);brilho(x,p.luz,B);if(f){const g=tela(),y=g.getContext('2d');y.drawImage(f,0,0);if(p.amb){y.globalCompositeOperation='multiply';y.globalAlpha=.6;y.fillStyle=p.amb;y.fillRect(0,0,W,H);y.globalAlpha=1;y.globalCompositeOperation='destination-in';y.drawImage(f,0,0)}
/* a luz do ambiente também toca as figuras, bem de leve */
y.globalCompositeOperation='source-atop';for(const[X,Y,r,k,a]of p.luz){const q=y.createRadialGradient(X*.4,Y*.4,0,X*.4,Y*.4,r*.5);q.addColorStop(0,k+'48');q.addColorStop(1,k+'00');y.fillStyle=q;y.fillRect(0,0,W,H)}x.drawImage(g,0,0)}
const t=TOM[p.tom];if(t){x.globalCompositeOperation=t[0];x.globalAlpha=t[2];x.fillStyle=t[1];x.fillRect(0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
if(p.amb){/* cantos um pouco mais escuros, em três degraus */
x.fillStyle='rgba(18,10,48,.10)';for(let i=0;i<3;i++){const m=3+i*4;x.fillRect(0,0,W,m);x.fillRect(0,H-m,W,m);x.fillRect(0,m,m,H-2*m);x.fillRect(W-m,m,m,H-2*m)}}return c}
const copia=c=>{const n=tela();n.getContext('2d').drawImage(c,0,0);return n};
function quadros(k,p){if(!mem.has(k)){if(mem.size>24)mem.delete(mem.keys().next().value);
mem.set(k,Promise.all([faz(qdA(p.b)),faz(qdB(p.b)),p.f&&faz(qdA(p.f),1),p.f&&faz(qdB(p.f),1)]).then(([a,b,c,d])=>[junta(a,c,p,0),junta(b,d,p,1)]))}return mem.get(k)}
/* partículas: um quadro a cada 90 ms, só na cena principal, parada quando ninguém vê */
const quieto=matchMedia('(prefers-reduced-motion:reduce)');let relogio=0;
const COR={neve:['#ffffff','#e4f2ff'],brasa:['#ffb04a','#ff7a3a'],nevoa:['#d8d0ff','#c0b8f0'],po:['#fff0c0','#ffe0a0']};
function particulas(el,tipo){clearInterval(relogio);if(!tipo||quieto.matches)return;const c=tela();c.className='px';el.append(c);const x=c.getContext('2d'),n={neve:46,brasa:16,nevoa:7,po:18}[tipo],a=[...Array(n)].map((_,i)=>({x:Math.random()*W,y:Math.random()*H,v:.4+Math.random(),f:Math.random()*6.3,s:i%4==0?2:1}));let t=0;
const pinta=()=>{if(!c.isConnected)return clearInterval(relogio);if(document.hidden||c.getBoundingClientRect().bottom<0)return;t++;x.clearRect(0,0,W,H);for(const p of a){x.fillStyle=COR[tipo][p.s-1];if(tipo=='neve'){p.y+=p.v*1.3;p.x+=Math.sin(t/14+p.f)*.5-.35;x.globalAlpha=.95;x.fillRect(p.x|0,p.y|0,p.s,p.s)}else if(tipo=='brasa'){p.y-=p.v*.8;p.x+=Math.sin(t/8+p.f)*.5;x.globalAlpha=Math.max(0,Math.min(.9,(p.y-20)/120));x.fillRect(p.x|0,p.y|0,1,1)}else if(tipo=='nevoa'){p.x+=p.v*.3;x.globalAlpha=.09;const y=95+(p.f*13|0);x.fillRect((p.x*1.4|0)-90,y,90,5);x.fillRect((p.x*1.4|0)-74,y-3,56,11)}else{p.x+=Math.sin(t/20+p.f)*.2;p.y-=.06;x.globalAlpha=.25+.25*Math.sin(t/9+p.f);x.fillRect(p.x|0,p.y|0,1,1)}
if(p.y>H)p.y=0;if(p.y<0)p.y=H;if(p.x>W)p.x=0;if(p.x<0)p.x=W}x.globalAlpha=1};pinta();relogio=setInterval(pinta,90)}
/* põe a cena em el; troca só quando o desenho está pronto. o = {duelo, item, vivo} */
async function cena(el,chave,o={}){const v=el._v=(el._v||0)+1,p=palco(chave,o);el.setAttribute('role','img');el.setAttribute('aria-label',Pesq.s?'Illustration':p.desc);let cs;try{cs=await quadros(chave+'|'+(o.duelo||'')+'|'+(o.item||''),p)}catch(e){if(el._v==v)el.innerHTML=p.b+(p.f?p.f.replace('<svg ','<svg style="position:absolute;inset:0" '):'');return}
if(el._v!=v)return;el.replaceChildren(...cs.map((c,i)=>{const n=copia(c);n.className='px q'+'AB'[i];return n}));if(o.foco){const q=Math.max(0,Math.min(1,(p.foco-.28)/.44));for(const c of el.children)c.style.objectPosition=q*100+'% 50%'}if(o.vivo)particulas(el,p.ar)}
/* avatar: a cabeça da figura, recortada em 60 × 60 */
const ros=new Map();
async function rosto(el,n){if(!ros.has(n))ros.set(n,faz(retrato(n),1).then(c=>{const d=c.getContext('2d').getImageData(0,0,W,H).data;let x0=W,x1=0,y0=H;const op=(x,y)=>d[(y*W+x)*4+3]>215;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(op(x,y)&&y<y0)y0=y;for(let y=y0;y<Math.min(H,y0+46);y++)for(let x=0;x<W;x++)if(op(x,y)){x0=Math.min(x0,x);x1=Math.max(x1,x)}const g=document.createElement('canvas');g.width=g.height=60;g.getContext('2d').drawImage(c,/lobo|amigo|coelho/.test(n)?x0-4:Math.round((x0+x1)/2)-30,y0-4,60,60,0,0,60,60);return g}));
const g=await ros.get(n),c=document.createElement('canvas');c.width=c.height=60;c.getContext('2d').drawImage(g,0,0);el.replaceChildren(c)}
return{cena,rosto}})();
