/* Visão 3D de um ambiente planejado. Tudo em centímetros, na mesma origem da planta
   (canto externo noroeste; x = leste, y = sul, z = altura). Cada ambiente está em ambientes.js. */
const $=i=>document.getElementById(i);
const HT=250,LS='ap-plan-';
const T=THREE,mat=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
const grain=(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,256);for(let i=0;i<70;i++){x.fillStyle=`rgba(90,50,20,${Math.random()*.16})`;x.fillRect(Math.random()*128,0,1+Math.random()*2,256)}return new T.CanvasTexture(c)})();
const C={wood:mat(0xc79a6b,{map:grain}),claro:mat(0xb4c3b6),porta:mat(0xb0714a),casco:mat(0xeceae4),pedra:mat(0xc9c6c0),parede:mat(0xe9e6df),mureta:mat(0xe2ded5),piso:mat(0xb9c2c6),linha:mat(0x98a3a8),lam:mat(0xffffff),inox:mat(0xb9bdc1),
  preto:mat(0x22262a),vidro:mat(0x1b2328,{transparent:true,opacity:.8}),branco:mat(0xffffff),puxa:mat(0x3b3f42),alca:mat(0x3b3f42),dentro:mat(0xe9edf0),fosco:mat(0xeaf2f4,{transparent:true,opacity:.6}),alu:mat(0xdfe3e5),tecido:mat(0x8fa9bd),areia:mat(0xd8c7ae),
  verde:mat(0x4f9d76),amar:mat(0xe3b341),verm:mat(0xc8553d),azul:mat(0x3f7fae),rodape:mat(0x8a8f92)};
// laminado: réguas de 19 × 120 cm; a textura repete a cada 240 × 152 cm
{const c=document.createElement('canvas');c.width=960;c.height=608;const x=c.getContext('2d');for(let l=0;l<8;l++)for(let k=-1;k<3;k++){const X=k*480+(l*175)%480,v=(l*37+k*53)%17-8;x.fillStyle=`rgb(${150+v},${104+v},${86+v})`;x.fillRect(X,l*76,480,76);x.fillStyle='#5d3d31';x.fillRect(X,l*76,2,76);x.fillRect(X,l*76,480,1);for(let g=0;g<14;g++){x.fillStyle=`rgba(70,36,24,${.03+.05*((g*7+l)%3)})`;x.fillRect(X,l*76+(g*31+k*11)%74,480,1)}}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;C.lam.map=t;C.lam.userData.cm=[240,152];t.encoding=T.sRGBEncoding}
const pinta=c=>{for(const k in c||{})if(typeof c[k]==='function')C[k]=c[k]();else{C[k]=mat(c[k]);C[k].color.convertSRGBToLinear()}};
/* mármore preto provisório, com veios claros; para usar uma foto: new T.TextureLoader().load('img/marmore.jpg',NR) no lugar do canvas */
let MARM=null;function marmore(){if(!MARM){let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#0e0e10';x.fillRect(0,0,1024,1024);
  for(let i=0;i<60;i++){const X=r()*1024,Y=r()*1024,q=60+r()*170,g=x.createRadialGradient(X,Y,0,X,Y,q);g.addColorStop(0,`rgba(96,98,104,${.05+r()*.07})`);g.addColorStop(1,'rgba(96,98,104,0)');x.fillStyle=g;x.fillRect(0,0,1024,1024)}
  const veio=(X,Y,a,n,l,o)=>{x.lineCap='round';for(let i=0;i<n;i++){const A=a+(r()-.5)*1.1,X2=X+Math.cos(A)*16,Y2=Y+Math.sin(A)*16;x.strokeStyle=`rgba(232,230,224,${o*(.35+r()*.65)})`;x.lineWidth=l*(.35+r());for(const dx of[-1024,0,1024])for(const dy of[-1024,0,1024]){x.beginPath();x.moveTo(X+dx,Y+dy);x.lineTo(X2+dx,Y2+dy);x.stroke()}if(l>1&&r()<.07)veio(X2,Y2,a+(r()<.5?-.8:.8),6+r()*14,l*.45,o*.75);X=X2;Y=Y2;a+=(r()-.5)*.16}};
  for(let i=0;i<9;i++)veio(r()*1024,r()*1024,.55+r()*.5,26+r()*40,1.6+r()*2.2,.75);for(let i=0;i<16;i++)veio(r()*1024,r()*1024,r()*6.3,10+r()*22,.8,.4);
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.encoding=T.sRGBEncoding;MARM=new T.MeshPhongMaterial({map:t,specular:0x3a3a3c,shininess:70});MARM.userData.cm=[110,110]}return MARM}
const UB=new T.BoxGeometry(1,1,1),UC=new T.CylinderGeometry(.5,.5,1,24);
const put=(p,g,m,w,h,d,x,y,z)=>{const o=new T.Mesh(g,m);o.scale.set(w,h,d);o.position.set(x+w/2,y+h/2,z+d/2);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const B=(p,w,h,d,x,y,z,m)=>put(p,UB,m,w,h,d,x,y,z);           // caixa pelo canto mínimo
const Y=(p,dm,h,x,y,z,m)=>put(p,UC,m,dm,h,dm,x-dm/2,y,z-dm/2); // cilindro em pé pelo centro
const W=(p,x1,y1,x2,y2,z0,z1,m)=>{const o=B(p,x2-x1,z1-z0,y2-y1,x1,z0,y1,m);const t=m.userData.cm;if(t){o.geometry=UB.clone();const u=o.geometry.attributes.uv,w=x2-x1,d=y2-y1,h=z1-z0;for(let i=0;i<24;i++){const f=i>>2;u.setXY(i,(u.getX(i)*(f<2?d:w)+(f<2?y1:x1))/t[0],(u.getY(i)*(f===2||f===3?d:h)-(f===2||f===3?y2:0))/t[1])}}return o}; // userData.cm = tamanho real de uma repetição da textura // caixa em coordenadas da planta

/* o que vai dentro: só volumes, para dar noção de escala */
function guarda(p,k,w,h,d){const g=new T.Group();p.add(g);const R=[C.branco,C.areia,C.tecido,C.verde,C.amar,C.verm];
  const grade=(sx,sz,fn)=>{let i=0;for(let x=sx/2+2;x<=w-sx/2-1;x+=sx)for(let z=sz/2+2;z<=d-sz/2-1;z+=sz)fn(x,z,i++)};
  if(k==='talher'){for(let i=1;i<4;i++)B(g,1,5,d-6,w*i/4,0,3,C.wood);for(let i=0;i<4;i++)for(let j=0;j<3;j++)B(g,1.2,1,19,w*i/4+2.5+j*2.3,0,6,C.inox)}
  else if(k==='panela')grade(22,24,(x,z,i)=>{const q=Math.min(h-3,12);Y(g,19,q,x,0,z,i%2?C.preto:C.inox);Y(g,3,2,x,q,z,C.puxa)});
  else if(k==='prato')grade(23,24,(x,z)=>{for(let i=0;i<5&&i*1.6<h-3;i++)Y(g,20,1,x,i*1.6,z,C.branco)});
  else if(k==='copo')grade(8.5,9,(x,z)=>Y(g,6.5,Math.min(11,h-2),x,0,z,C.fosco));
  else if(k==='pote')grade(12,13,(x,z,i)=>Y(g,10,Math.min(h-3,10+i%3*5),x,0,z,R[i%6]));
  else if(k==='garrafa')grade(8.5,9,(x,z,i)=>Y(g,6.5,Math.min(h-4,22+i%2*6),x,0,z,R[(i+3)%6]));
  else if(k==='roupa')grade(Math.min(w-3,26),22,(x,z,i)=>{for(let j=0;j<3&&j*5<h-5;j++)B(g,20,4.4,18,x-10,j*5,z-9,R[(i+j)%3])});
  else if(k==='lixo'){for(const[i,m]of[[0,C.verde],[1,C.rodape]])B(g,w/2-3,Math.min(h-4,32),d-10,2+i*w/2,0,4,m)}
  else if(k==='vassoura'){[C.azul,C.verm,C.wood].forEach((m,i)=>{const x=w*(i+.5)/3;Y(g,2.2,128,x,16,d/2,m);B(g,8.5,12,Math.min(d-3,9),x-4.2,4,Math.max(1,d/2-4.5),m)})}
  return g}

/* dir: n = encostado na parede norte (abre para o sul); w = parede da janela (abre para o leste); s = mureta (abre para o norte).
   x das frentes é contado da esquerda de quem está olhando o móvel. */
const MODS=[],FR=[];let LADO={};
function modulo(p,o){const[x1,y1,x2,y2]=o.b,w=o.dir==='w'?y2-y1:x2-x1,d=o.dir==='w'?x2-x1:y2-y1,h=o.z[1]-o.z[0],g=new T.Group();(p===root?LADO[o.dir]:p).add(g);
  g.position.set(o.dir==='s'?x2:x1,o.z[0],o.dir==='n'?y1:y2);g.rotation.y={n:0,w:Math.PI/2,s:Math.PI}[o.dir];
  const k=o.casco||C.casco,e=o.esp||1.5,f=o.raso?1:2;if(!o.vazio){if(!o.semLado)B(g,e,h,d-f,w-e,0,0,k);B(g,e,h,d-f,0,0,0,k);B(g,w,e,d-f,0,0,0,k);B(g,w,e,d-f,0,h-e,0,k);B(g,w,h,1,0,0,0,k)}
  const M={...o,w,d,h,g,fr:[]};MODS.push(M);
  for(const s of o.prat||[])B(g,w-2*e,1.5,d-5,e,s,1,k);
  if(o.extra)o.extra(g,w,h,d);for(const a of o.f||[])frente(M,a);return M}
function frente(M,a){const{g,d}=M,q=.2,w=a.w-2*q,h=a.h-2*q,x=a.x+q,y=a.y+q,esp=a.esp||1.8,v=new T.Group();g.add(v);const m=a.m||M.m||C.wood,f={...a,M,v,at:0,go:0,t:a.t};
  const px=a.t==='porta'&&a.lado==='d'?x+w:x,py=a.t==='cima'?y+h:y;v.position.set(px,py,d-esp);
  const ox=x-px,oy=y-py;
  if(a.t==='vigia'){v.position.set(x,y+h/2,d-1);const r=new T.Mesh(new T.TorusGeometry(w/2-3,3,10,36),C.inox);r.position.set(w/2,0,2);const gl=new T.Mesh(new T.SphereGeometry(w/2-4,24,12,0,Math.PI*2,0,Math.PI/2),C.vidro);gl.rotation.x=Math.PI/2;gl.scale.y=.35;gl.position.set(w/2,0,1);v.add(r,gl)}
  else{B(v,w,h,esp,ox,oy,0,m);
    if(a.visor)B(v,w-10,h*.55,.5,ox+5,oy+h*.14,esp,C.vidro);
    const pu=a.pm||C.alca;if(a.t==='porta'){const hx=a.lado==='d'?ox+2:ox+w-3,l=Math.min(h-4,a.alto||18);B(v,1,l,2,hx,a.baixo?oy+3:a.topo?oy+h-l-3:oy+(h-l)/2,esp,pu)}
    else if(a.t==='cima')B(v,Math.min(w-4,18),1,2,ox+w/2-Math.min(w-4,18)/2,oy+2,esp,pu);else B(v,Math.min(w-4,a.visor?w-10:22),1,2,ox+w/2-Math.min(w-4,a.visor?w-10:22)/2,oy+h-3.5,esp,pu)}
  if(a.t==='gaveta'){f.curso=Math.min(d-8,a.curso||48);const bw=w-3,bd=d-esp-3,bh=a.bh||Math.max(6,h-7),z=-bd,c=new T.Group();c.position.set(1.5,1.5,z);v.add(c);B(c,bw,1,bd,0,0,0,C.casco);B(c,1.2,bh,bd,0,0,0,C.casco);B(c,1.2,bh,bd,bw-1.2,0,0,C.casco);B(c,bw,bh,1.2,0,0,0,C.casco);
    if(a.k){const r=guarda(c,a.k,bw-3,a.h-5,bd-3);r.position.set(1.5,1,1.5)}for(const n of a.niveis||[]){B(c,bw,1,bd,0,n,0,C.inox);const r=guarda(c,a.k,bw-3,28,bd-3);r.position.set(1.5,n+1,1.5)}}
  else if(a.k){const r=guarda(g,a.k,a.w-4,Math.min(a.h,30),d-7);r.position.set(a.x+2,a.y+1.6,2)}
  for(const n of a.extraK||[]){const r=guarda(g,n[0],a.w-4,26,d-7);r.position.set(a.x+2,n[1],2)}
  v.traverse(o=>{o.userData.f=f});FR.push(f);M.fr.push(f);pose(f)}
function pose(f){const s=f.at*f.at*(3-2*f.at),v=f.v;if(f.t==='gaveta')v.position.z=f.M.d-(f.esp||1.8)+f.curso*s;else if(f.t==='porta')v.rotation.y=(f.lado==='d'?1:-1)*(f.ang||1.66)*s;else if(f.t==='vigia')v.rotation.y=-1.42*s;else if(f.t==='cima')v.rotation.x=-1.6*s;else v.rotation.x=1.5*s}

/* ---------- cena ---------- */
const cv=$('c'),R=new T.WebGLRenderer({canvas:cv,antialias:true});R.outputEncoding=T.sRGBEncoding;R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const S=new T.Scene();S.background=new T.Color(0xe9eeea);const root=new T.Group();root.scale.setScalar(.01);S.add(root);
S.add(new T.HemisphereLight(0xffffff,0xb9aea2,.66));const sol=new T.DirectionalLight(0xfff3e0,.46);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);sol.shadow.radius=3;sol.shadow.bias=-.002;S.add(sol,sol.target);
const cam=new T.PerspectiveCamera(50,1,.05,60),ctl=new T.OrbitControls(cam,cv);ctl.enableDamping=true;ctl.dampingFactor=.12;ctl.maxPolarAngle=1.62;ctl.minDistance=.5;ctl.maxDistance=16;
let sujo=true,sombra=true;const NR=()=>{sujo=true};ctl.addEventListener('change',NR);
const A=AMB[window.AMBIENTE],cfg={};let paredes=[],cotas=null,rota=null,voo=null,vista='geral',hov=null;
for(const o of A.opcoes||[]){let v=null;try{v=localStorage.getItem(LS+o.id)}catch(e){}cfg[o.id]=o.v.some(i=>i[0]===v)?v:o.v[0][0]}
const pw=(x,y,z)=>new T.Vector3(x/100,z/100,y/100);
function parede(n,ps){const g=new T.Group();root.add(g);for(const[x1,y1,x2,y2,z0,z1,m]of ps)W(g,x1,y1,x2,y2,z0,z1,m||C.parede);const[a,b,c,d]=ps[0];paredes.push({g,n,x:(n[0]>0?c:a)/100,z:(n[1]>0?d:b)/100})}
function etiqueta(t,p,esc=1){const c=document.createElement('canvas'),x=c.getContext('2d');x.font='800 44px Figtree,sans-serif';const w=x.measureText(t).width+36;c.width=w;c.height=64;x.font='800 44px Figtree,sans-serif';x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(0,0,w,64,18):x.rect(0,0,w,64);x.fill();x.fillStyle='#0b6b3a';x.textBaseline='middle';x.fillText(t,18,34);
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));s.scale.set(w*.16*esc,64*.16*esc,1);s.position.copy(p);s.renderOrder=9;return s}
function monta(){while(root.children.length){const o=root.children.pop();o.parent=null}MODS.length=FR.length=paredes.length=0;for(const k of'nws')root.add(LADO[k]=new T.Group());esconde();
  A.monta(cfg);cotas=new T.Group();root.add(cotas);cotas.visible=ligado($('med'));rota=new T.Group();root.add(rota);if(A.caminho){rota.visible=ligado($('cam'));const c=A.caminho(cfg),pt=c.map(i=>new T.Vector3(i[0],i[2],i[1])),mm=new T.MeshBasicMaterial({color:0xf59a1b,depthTest:false,transparent:true});for(let i=1;i<pt.length;i++){const a=pt[i-1],b=pt[i],o=new T.Mesh(UC,mm);o.scale.set(2.2,a.distanceTo(b),2.2);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());o.renderOrder=7;rota.add(o)}c.forEach((i,n)=>rota.add(etiqueta(i[3],pt[n].clone().setY(pt[n].y+7),1.25)))}const lm=new T.LineBasicMaterial({color:0x0b6b3a,depthTest:false,transparent:true});
  for(const[a,b,t]of A.cotas(cfg)){const p=new T.Vector3(a[0],a[2],a[1]),q=new T.Vector3(b[0],b[2],b[1]),l=new T.Line(new T.BufferGeometry().setFromPoints([p,q]),lm);l.renderOrder=8;cotas.add(l,etiqueta(t,p.clone().lerp(q,.5),A.esc));
    for(const e of[p,q]){const k=new T.Mesh(new T.SphereGeometry(1.3,8,6),new T.MeshBasicMaterial({color:0x0b6b3a,depthTest:false}));k.position.copy(e);k.renderOrder=8;cotas.add(k)}}
  lista();sombra=true;NR()}
function esconde(){const e=(A.vistas.find(i=>i[0]===vista)||[])[4]||'';for(const k of'nws')LADO[k].visible=!e.includes(k)}
const cm=v=>String(Math.round(v*10)/10).replace('.',',');
function lista(){const L=$('lista');L.textContent='';for(const M of MODS){if(!M.n)continue;const e=document.createElement('div');e.className='mod';const t=document.createElement('b'),s=document.createElement('span');t.textContent=M.n;s.textContent=M.med||`${cm(M.w)} × ${cm(M.h)} × ${cm(M.d)}`;t.append(s);const p=document.createElement('p');p.textContent=M.uso||'';const d=document.createElement('div');
    for(const f of M.fr){const b=document.createElement('button');b.textContent=f.n;b.setAttribute('aria-pressed',f.go===1);b.onclick=()=>muda(f);b.onmouseenter=()=>marca(f);b.onmouseleave=()=>marca(null);f.bt=b;d.append(b)}e.append(t,p,d);M.el=e;L.append(e)}}
function muda(f,v){f.go=v==null?1-f.go:v;f.bt&&f.bt.setAttribute('aria-pressed',f.go===1);NR()}
const brilho=new T.Color(0x0f5c3a);function marca(f){if(hov===f)return;for(const[x,on]of[[hov,0],[f,1]])if(x){x.v.traverse(o=>{if(o.isMesh){if(on){o.userData.m=o.material;o.material=o.material.clone();o.material.emissive.copy(brilho)}else if(o.userData.m){o.material.dispose();o.material=o.userData.m}}});x.M.el&&x.M.el.classList.toggle('on',!!on)}hov=f;f&&diz(`${f.M.n}: ${f.n}. Clique para ${f.go?'fechar':'abrir'}.`);if(!f)$('dica').classList.add('some');NR()}
let quieto=0;function diz(t){const d=$('dica');d.textContent=t;d.classList.remove('some');clearTimeout(quieto);quieto=setTimeout(()=>d.classList.add('some'),6000)}
const ray=new T.Raycaster(),mo=new T.Vector2();function pega(e){const r=cv.getBoundingClientRect();mo.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mo,cam);
  for(const h of ray.intersectObjects(root.children,true)){let o=h.object,ok=true;if(o.isSprite||o.isLine)continue;while(o){if(!o.visible)ok=false;o=o.parent}if(ok)return h.object.userData.f||null}return null}
let dn=null;cv.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];voo=null});cv.addEventListener('pointermove',e=>{if(e.buttons)return;const f=pega(e);cv.style.cursor=f?'pointer':'grab';marca(f)});cv.addEventListener('pointerleave',()=>marca(null));
cv.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<6){const f=pega(e);if(f){muda(f);const h=hov;hov=null;if(h){hov=h;marca(null);marca(f)}f.M.el&&document.body.classList.contains('painel')&&f.M.el.scrollIntoView({block:'nearest'})}}dn=null});
function ver(k,ja){vista=k;esconde();sombra=true;const v=A.vistas.find(i=>i[0]===k);for(const b of $('vistas').children)b.setAttribute('aria-pressed',b.dataset.k===k);const p=pw(...v[2]),a=pw(...v[3]),e=v[5]?1:.74*Math.max(1,1.5/cam.aspect);cam.fov=v[5]||50;cam.updateProjectionMatrix();p.sub(a).multiplyScalar(e).add(a);if(ja){cam.position.copy(p);ctl.target.copy(a);ctl.update();NR()}else voo={p0:cam.position.clone(),a0:ctl.target.clone(),p,a,t:0}}
const bt=(par,t,fn,k)=>{const b=document.createElement('button');b.textContent=t;b.onclick=fn;if(k)b.dataset.k=k;$(par).append(b);return b};
for(const v of A.vistas)bt('vistas',v[1],()=>ver(v[0]),v[0]);
$('tudo').onclick=()=>FR.forEach(f=>muda(f,1));$('nada').onclick=()=>FR.forEach(f=>muda(f,0));
const liga=(b,fn)=>{b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);fn(on);NR()}},ligado=b=>b.getAttribute('aria-pressed')==='true';
liga($('med'),on=>{cotas.visible=on});if(A.caminho)liga($('cam'),on=>{rota.visible=on});else $('cam').remove();
const painel=on=>{document.body.classList.toggle('painel',on);$('abre').setAttribute('aria-pressed',on)};$('abre').onclick=()=>painel(!document.body.classList.contains('painel'));$('fecha').onclick=()=>{painel(false);$('abre').focus()};addEventListener('keydown',e=>{if(e.key==='Escape')painel(false)});
/* dentro da capa (index.html), a tela cheia é da página de fora: assim não sai ao trocar de ambiente */
{let d=document;try{if(parent.document)d=parent.document}catch(e){}const t=()=>{$('tela').textContent=d.fullscreenElement?'Sair da tela cheia':'Tela cheia'};
d.addEventListener('fullscreenchange',t);addEventListener('pagehide',()=>d.removeEventListener('fullscreenchange',t));t();
$('tela').onclick=()=>{try{d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{})}catch(e){}}}
for(const o of A.opcoes||[]){const h=document.createElement('p');h.innerHTML='<b></b>';h.firstChild.textContent=o.n;const d=document.createElement('div');d.className='op';const nt=document.createElement('p');nt.className='mut';const pin=()=>{for(const b of d.children)b.setAttribute('aria-pressed',b.dataset.k===cfg[o.id]);nt.textContent=o.v.find(i=>i[0]===cfg[o.id])[2]};
  for(const[k,t]of o.v){const b=document.createElement('button');b.textContent=t;b.dataset.k=k;b.onclick=()=>{cfg[o.id]=k;try{localStorage.setItem(LS+o.id,k)}catch(e){}hov=null;monta();pin();if(o.vista)ver(o.vista)};d.append(b)}$('opcoes').append(h,d,nt);pin()}
function tam(){const r=cv.parentNode.getBoundingClientRect();R.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.updateProjectionMatrix();NR()}
new ResizeObserver(tam).observe(cv.parentNode);
const ct=pw(...A.centro);sol.position.set(ct.x+1.6,5.5,ct.z+2.6);sol.target.position.copy(ct);const sb=A.sombra||3;sol.shadow.mapSize.set(...(A.sombra?[2048,2048]:[1024,1024]));Object.assign(sol.shadow.camera,{left:-sb,right:sb,top:sb,bottom:-sb,near:.5,far:14});
pinta(A.cores);
monta();tam();ver('geral',true);diz(A.dica);$('load').remove();
document.fonts&&document.fonts.ready.then(()=>{const c=cotas;if(c)monta()});
let ult=performance.now();(function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-ult)/1000||0);ult=t;
  if(voo){voo.t=Math.min(1,voo.t+dt/.8);const s=1-Math.pow(1-voo.t,3);cam.position.lerpVectors(voo.p0,voo.p,s);ctl.target.lerpVectors(voo.a0,voo.a,s);if(voo.t===1)voo=null;NR()}
  for(const f of FR)if(f.at!==f.go){f.at=f.go>f.at?Math.min(f.go,f.at+dt/.55):Math.max(f.go,f.at-dt/.55);pose(f);sombra=true;NR()}
  ctl.update();if(!sujo)return;sujo=false;for(const p of paredes)p.g.visible=(cam.position.x-p.x)*p.n[0]+(cam.position.z-p.z)*p.n[1]>-.02;
  if(sombra){R.shadowMap.needsUpdate=true;sombra=false}R.render(S,cam)})(ult);
