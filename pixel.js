/* PIXEL — transforma os desenhos de arte.js em pixel art.
   1. desenha o SVG grande  2. cada quadradinho fica com a cor que mais aparece nele
   3. troca a cor pela mais próxima de uma paleta curta (com pontilhado no fundo)  4. contorno escuro nas figuras
   Cada cena tem dois quadros, alternados por CSS (animação de dois quadros, como nos jogos antigos). */
const Px=(()=>{
const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),mix=(a,b,t)=>a.map((x,i)=>x*(1-t)+b[i]*t);
const FIGP=('#160a10 #2a1218 #43202a #5e2f26 #7c4630 #a0643c #c08850 #dcae72 #f4d7a0 #fff6e2 '+
'#5a0f1e #8c1a24 #c2281f #e8543a #ff8a3a #ffc23e #ffe99a #1e2a1c #34482a #527038 #7d9148 #a9bf5a '+
'#0f2e36 #1e5a60 #3a8f8a #7cc9b8 #d4f2e6 #23233a #3d4258 #5e666e #8b939a #b9c2c8 #e4eaec '+
'#24407a #3f6a9a #e2cb95 #efe0bd #e8b48c #f0ceb0 #c8501e #ffffff #2f1746 #4a1f6e #7a3f9c #b49cf0 #4a70d8 #a87f4e #8a5a30 #6a4325').split(' ').map(hex);
const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const perto=(r,g,b,P)=>{let m=1e9,k=0;for(let i=0;i<P.length;i++){const p=P[i],x=r-p[0],y=g-p[1],z=b-p[2],d=2*x*x+4*y*y+3*z*z;if(d<m){m=d;k=i}}return P[k]};
const xml=s=>s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');
/* quadro B: chama mais alta, água deslocada, corpo que respira */
const quadroB=s=>s.replace(/class="fl"/g,'style="transform:scale(.8,1.2);transform-box:fill-box;transform-origin:50% 100%"').replace(/class="ag"/g,'transform="translate(22 0)"').replace(/class="bo b2"/g,'').replace(/class="bo[^"]*"/g,'transform="scale(1.01 1.028)"');
const quadroA=s=>s.replace(/class="bo b2"/g,'transform="scale(1.01 1.028)"');
function abre(svg,W,H){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml(svg).replace('<svg ',`<svg width="${W}" height="${H}" `))})}
async function faz(svg,w,h,k,o){const W=w*k,H=h*k,im=await abre(svg,W,H),g=document.createElement('canvas');g.width=W;g.height=H;const x=g.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W,H);const s=x.getImageData(0,0,W,H).data;
const c=document.createElement('canvas');c.width=w;c.height=h;const y=c.getContext('2d'),out=y.createImageData(w,h),d=out.data,op=new Uint8Array(w*h),mem=new Map();
for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n={};let best=0,bk=-1,bp=0;
for(let v=0;v<k;v++)for(let u=0;u<k;u++){const p=((j*k+v)*W+i*k+u)*4,a=s[p+3],q=a<85?-2:a<190?-3:(s[p]>>4)<<8|(s[p+1]>>4)<<4|s[p+2]>>4,t=n[q]=(n[q]||0)+1;if(t>best){best=t;bk=q;bp=p}}
const z=(j*w+i)*4;if(bk==-2)continue;if(bk==-3){if((i+j)&1){d[z]=18;d[z+1]=8;d[z+2]=14;d[z+3]=255}continue}
const e=o.dit?(B[(j&3)*4+(i&3)]/15-.5)*o.dit:0,r=s[bp]+e,v=s[bp+1]+e,b=s[bp+2]+e,key=(r|0)<<20^(v|0)<<10^(b|0);let p=mem.get(key);if(!p){p=perto(r,v,b,o.pal);mem.set(key,p)}
d[z]=p[0];d[z+1]=p[1];d[z+2]=p[2];d[z+3]=255;op[j*w+i]=1}
if(o.borda){const[r,v,b]=hex(o.borda);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=j*w+i;if(op[q])continue;if(i&&op[q-1]||i<w-1&&op[q+1]||j&&op[q-w]||j<h-1&&op[q+w]){const z=q*4;d[z]=r;d[z+1]=v;d[z+2]=b;d[z+3]=255}}}
y.putImageData(out,0,0);return c}
const W=240,H=135,mem=new Map();
const copia=c=>{const n=document.createElement('canvas');n.width=c.width;n.height=c.height;n.getContext('2d').drawImage(c,0,0);return n};
function quadros(l,q){const k=l+'|'+(q||'');if(!mem.has(k)){if(mem.size>24)mem.delete(mem.keys().next().value);const[f,g]=camadas(l,q),P=(CEN[l][1]+' '+(CEN[l][3]||'')).trim().split(' ').map(hex);
mem.set(k,Promise.all([faz(quadroA(f),W,H,4,{pal:P,dit:16}),faz(quadroB(f),W,H,4,{pal:P,dit:16}),g&&faz(quadroA(g),W,H,4,{pal:FIGP,borda:'#160a10'}),g&&faz(quadroB(g),W,H,4,{pal:FIGP,borda:'#160a10'})]))}return mem.get(k)}
/* põe a cena em el; troca só quando o desenho está pronto */
async function cena(el,l,q){const v=el._v=(el._v||0)+1;el.setAttribute('role','img');el.setAttribute('aria-label',CEN[l][0]);let cs;try{cs=await quadros(l,q)}catch(e){if(el._v==v)el.innerHTML=camadas(l,q)[2];return}
if(el._v!=v)return;el.replaceChildren(...cs.map((c,i)=>{if(!c)return null;const n=copia(c);n.className='px q'+'ABAB'[i];return n}).filter(Boolean))}
return{cena}})();
