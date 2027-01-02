/* Visão 3D de um ambiente planejado. Tudo em centímetros, na mesma origem da planta
   (canto externo noroeste; x = leste, y = sul, z = altura). Cada ambiente está em ambientes.js. */
const $=i=>document.getElementById(i);
const HT=250,LS='ap-plan-';
const T=THREE,mat=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
const grain=(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,256);for(let i=0;i<70;i++){x.fillStyle=`rgba(90,50,20,${Math.random()*.16})`;x.fillRect(Math.random()*128,0,1+Math.random()*2,256)}return new T.CanvasTexture(c)})();
// azulejo do banheiro como no vídeo: placas claras de 58 × 30 cm com rejunte cinza
function azulejo(){const k=document.createElement('canvas');k.width=580;k.height=300;const x=k.getContext('2d');x.fillStyle='#9c9a95';x.fillRect(0,0,580,300);x.fillStyle='#efece5';x.fillRect(3,3,574,294);const t=new T.CanvasTexture(k);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.MeshLambertMaterial({map:t});m.userData.cm=[58,30];return m}
// material com textura de imagem em tamanho real (cm)
function imagem(f,l,a){const t=new T.TextureLoader().load(f,()=>NR());t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.MeshLambertMaterial({map:t});m.userData.cm=[l,a];return m}
const C={wood:mat(0xc79a6b,{map:grain}),claro:mat(0xb4c3b6),porta:mat(0xb0714a),casco:mat(0xeceae4),pedra:mat(0xc9c6c0),parede:mat(0xe9e6df),mureta:mat(0xe2ded5),piso:mat(0xb9c2c6),linha:mat(0x98a3a8),lam:mat(0xffffff),inox:mat(0xb9bdc1),
  preto:mat(0x22262a),vidro:mat(0x1b2328,{transparent:true,opacity:.8}),branco:mat(0xffffff),puxa:mat(0x3b3f42),alca:mat(0x3b3f42),dentro:mat(0xe9edf0),fosco:mat(0xeaf2f4,{transparent:true,opacity:.6}),alu:mat(0xdfe3e5),tecido:mat(0x8fa9bd),areia:mat(0xd8c7ae),
  verde:mat(0x4f9d76),amar:mat(0xe3b341),verm:mat(0xc8553d),azul:mat(0x3f7fae),rodape:mat(0x8a8f92),espelho:mat(0xbdd3da),box:mat(0xbfe0e4,{transparent:true,opacity:.28}),azulejo:azulejo(),cimento:imagem('img/cimento.jpg',120,60)};
// laminado: réguas de 19 × 120 cm; a textura repete a cada 240 × 152 cm
{const c=document.createElement('canvas');c.width=960;c.height=608;const x=c.getContext('2d');for(let l=0;l<8;l++)for(let k=-1;k<3;k++){const X=k*480+(l*175)%480,v=(l*37+k*53)%17-8;x.fillStyle=`rgb(${150+v},${104+v},${86+v})`;x.fillRect(X,l*76,480,76);x.fillStyle='#5d3d31';x.fillRect(X,l*76,2,76);x.fillRect(X,l*76,480,1);for(let g=0;g<14;g++){x.fillStyle=`rgba(70,36,24,${.03+.05*((g*7+l)%3)})`;x.fillRect(X,l*76+(g*31+k*11)%74,480,1)}}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;C.lam.map=t;C.lam.userData.cm=[240,152];t.encoding=T.sRGBEncoding}
const pinta=c=>{for(const k in c||{})if(typeof c[k]==='function')C[k]=c[k]();else{C[k]=mat(c[k]);C[k].color.convertSRGBToLinear()}};
/* micro-ondas de 20 L (46 × 26 × 33) solto dentro do nicho: corpo oco com prato, painel com relógio e números, e a porta à parte */
const liso=(h,b)=>{const m=new T.MeshPhongMaterial({color:h,specular:0x555555,shininess:b||60});m.color.convertSRGBToLinear();return m};
const tela=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'));const t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const MO={x:4.5,y:2.7,z:1.5,w:46,h:26,d:32,p:33.5};
function microondas(g){const{x,y,z,w,h,d,p}=MO,c=liso(0xb9bcbe),q=new T.MeshBasicMaterial({color:0xfff0cf}),e=1.6;
  B(g,w,e,d,x,y,z,c);B(g,w,e,d,x,y+h-e,z,c);B(g,e,h,d,x,y,z,c);B(g,w-p,h,d,x+p,y,z,c);B(g,w,h,1,x,y,z,c);for(const a of[3,w-6])for(const b of[3,d-5])B(g,3,1.2,2,x+a,y-1.2,z+b,C.puxa);
  B(g,p-2*e,h-2*e,.4,x+e,y+e,z+1,q).userData.fica=1;B(g,p-2*e,.3,d-2,x+e,y+e,z+1,q).userData.fica=1;const v=Y(g,24,.8,x+p/2,y+e+1.2,z+d/2,C.fosco);v.castShadow=false;
  const t=tela(300,624,a=>{a.fillStyle='#15171a';a.fillRect(0,0,300,624);a.fillStyle='#04110f';a.beginPath();a.rect(24,26,252,96);a.fill();a.fillStyle='#5dfbd0';a.font='700 74px ui-monospace,Menlo,Consolas,monospace';a.textAlign='center';a.textBaseline='middle';a.fillText('12:30',150,78);
    const bt=(s,i,j,l,cor,tx,f)=>{a.fillStyle=cor;a.beginPath();a.rect(24+i*88,146+j*76,l,62);a.fill();a.fillStyle=tx;a.font=f;a.fillText(s,24+i*88+l/2,146+j*76+33)};
    ['1','2','3','4','5','6','7','8','9','–','0','+'].forEach((s,i)=>bt(s,i%3,i/3|0,76,'#34383d','#ffffff','700 40px Figtree,sans-serif'));bt('Parar',0,4,120,'#7c2f2b','#ffffff','700 32px Figtree,sans-serif');bt('Ligar',1.5,4,120,'#1f7a4d','#ffffff','700 32px Figtree,sans-serif');
    a.fillStyle='#9aa0a6';a.font='600 26px Figtree,sans-serif';a.fillText('20 litros',150,566)});
  const n=new T.Mesh(new T.PlaneGeometry(w-p-.6,h-.6),new T.MeshBasicMaterial({map:t}));n.position.set(x+p+(w-p)/2,y+h/2,z+d+.06);n.userData.fica=1;g.add(n)}
function portaMicro(v){const{x,y,z,h,d,p}=MO,l=p-.3;v.position.set(x,y,z+d+.1);B(v,l,h,2.2,0,0,0,liso(0x16181a,90));
  const t=tela(64,64,a=>{a.fillStyle='#0a0c0e';a.fillRect(0,0,64,64);a.fillStyle='#2c3135';for(let i=0;i<8;i++)for(let j=0;j<8;j++){a.beginPath();a.arc(i*8+4,j*8+4,1.7,0,7);a.fill()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(6,4);
  B(v,l-7.4,h-6.4,.2,2.3,3.2,2.1,C.inox);const j=new T.Mesh(new T.PlaneGeometry(l-8.2,h-7.2),new T.MeshPhongMaterial({map:t,specular:0x666666,shininess:90}));j.position.set(2.7+(l-8.2)/2,h/2,2.35);j.userData.fica=1;v.add(j);
  B(v,1.3,h-7,1.2,l-3.2,3.5,3.4,C.inox);for(const b of[4.2,h-5.6])B(v,1.3,1.4,1.4,l-3.2,b,2.1,C.inox)}
/* bacia do vaso oca (x,z = centro, lx,lz = largura e comprimento, h = altura), com água e cocô no fundo */
function bacia(p,x,z,lx,lz,h){const m=C.branco.clone();m.side=T.DoubleSide;const o=new T.Mesh(new T.LatheGeometry([[.3,0],[.33,.3],[.5,.85],[.5,1],[.38,1],[.34,.75],[.22,.5],[0,.46]].map(q=>new T.Vector2(...q)),40),m);o.castShadow=o.receiveShadow=true;o.scale.set(lx,h,lz);o.position.set(x,0,z);p.add(o);
  const a=new T.Mesh(new T.CircleGeometry(.5,32),new T.MeshLambertMaterial({color:0xa9d3df}));a.rotation.x=-Math.PI/2;a.scale.set(lx*.56,lz*.56,1);a.position.set(x,h*.56,z);p.add(a);
  a.name='vivo_aguavaso';const c=new T.MeshPhongMaterial({color:0x5a3418,specular:0x2a1a10,shininess:30}),G2=new T.Group();G2.name='vivo_coco';G2.position.set(x,h*.56,z);p.add(G2);p=G2;x=z=0;let y=0;for(const[r,e]of[[3.3,1.9],[2.3,1.6],[1.2,1.2]]){const t=new T.Mesh(new T.TorusGeometry(r,e,10,24),c);t.rotation.x=Math.PI/2;t.position.set(x,y+e*.6,z);p.add(t);y+=e*1.35}const b=new T.Mesh(new T.ConeGeometry(1.3,2.8,14),c);b.position.set(x+.2,y+1.6,z);b.rotation.z=-.25;p.add(b);return{coco:G2,agua:a,y0:h*.56}}
/* descarga: a água desce pela borda, gira e leva tudo embora em 3,6 s; o cocô volta quando a tampa fecha */
function descarga(g,x,z,lx,lz,h){const V={};for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(.13+i*.055,.006,6,40,4.4),clara(0xf2fbff,.9));r.rotation.x=-Math.PI/2;r.scale.set(lx,lz,20);r.position.set(x,h*.58+i*.5,z);g.add(r)}
  const q=new T.Mesh(new T.CylinderGeometry(.37,.2,1,40,1,true),clara(0xd9f1fb,.5));q.material.side=T.DoubleSide;q.scale.set(lx,h*.42,lz);q.position.set(x,h*.76,z);g.add(q);for(const o of g.children)o.raycast=()=>{};
  return{alvo:g,V,anima(s,at,f){if(!f.go)return;f.t0=f.t0||s;const k=Math.min(1,(s-f.t0)/3.6),c=V.coco,a=k*k*38;g.children.forEach((o,i)=>{if(i<3){o.rotation.z=-a*(1+i*.15);o.material.opacity=.9*Math.sin(Math.PI*k)}});q.material.opacity=.5*Math.min(1,(1-k)*3);
    if(c.visible){const e=Math.max(0,1-k*1.25);c.rotation.y=-a;c.position.set(x+Math.cos(a)*lx*.12*Math.sin(Math.PI*k),V.y0-k*k*7,z+Math.sin(a)*lz*.12*Math.sin(Math.PI*k));c.scale.setScalar(Math.max(.01,e))}
    V.agua.position.y=V.y0+2.4*Math.sin(Math.PI*Math.min(1,k*1.6))*(k<.62?1:0)-(k>.62?2.2*Math.sin(Math.PI*(k-.62)/.38):0);if(k===1){c.visible=false;f.t0=0;muda(f,0)}}}}
function repoe(V){V.coco.visible=true;V.coco.scale.setScalar(1);V.coco.rotation.y=0;V.coco.position.set(V.coco.userData.x,V.y0,V.coco.userData.z)}
/* chuveiro: pingos em queda que abrem em cone, com respingo no piso */
function chuva(p,x,y,z1,z0){const g=new T.Group();p.add(g);const N=150,D=[...Array(N)].map((_,i)=>({a:i*2.399,r:Math.sqrt((i+.5)/N),o:Math.random()})),P=new Float32Array(N*6),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));const l=new T.LineSegments(geo,new T.LineBasicMaterial({color:0xcfeefc,transparent:true,opacity:.75,depthWrite:false}));l.frustumCulled=false;g.add(l);
  const on=[...Array(7)].map((_,i)=>{const r=new T.Mesh(new T.RingGeometry(.75,1,20),clara(0xd9f3ff,.7));r.rotation.x=-Math.PI/2;r.position.set(x+Math.cos(i*2.4)*(3+i*1.8),z0+.4,y+Math.sin(i*2.4)*(3+i*1.8));g.add(r);return r});for(const o of g.children)o.raycast=()=>{};
  return{alvo:g,anima(s,at){D.forEach((d,i)=>{const q=(s*1.5+d.o)%1,pt=(j,u)=>{const w=Math.min(1,u),r=d.r*(4+13*w);P[i*6+j]=x+Math.cos(d.a)*r;P[i*6+j+1]=z1-(z1-z0)*w*w*.45-(z1-z0)*w*.55;P[i*6+j+2]=y+Math.sin(d.a)*r};const vis=q<at*1.2?1:0;pt(0,q*vis);pt(3,Math.min(1,q+.055)*vis)});geo.attributes.position.needsUpdate=true;on.forEach((r,i)=>{const q=(s*1.7+i/7)%1;r.scale.setScalar(.6+q*3.4);r.material.opacity=at>.9?.7*(1-q):0})}}}
/* fita de LED quente: clarão na parede em volta de um retângulo (x1..x2, z1..z2) na profundidade y, com alcance r */
function clarao(p,x1,x2,z1,z2,y,r,f=.9){const w=x2-x1+2*r,h=z2-z1+2*r,q=4,t=tela(w*q,h*q,a=>{a.shadowColor='#ffcf8f';a.fillStyle='#ffdcab';for(const b of[r*q*1.5,r*q*.8,r*q*.35]){a.shadowBlur=b;a.fillRect(r*q,r*q,(x2-x1)*q,(z2-z1)*q)}});
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,opacity:f,depthWrite:false,blending:T.AdditiveBlending}));m.position.set((x1+x2)/2,(z1+z2)/2,y);m.raycast=()=>{};p.add(m);return m}
/* água: fio que desce de z1 até o fundo z0, com ondas no fundo; fogo: coroa de chamas azuis em volta do queimador */
const clara=(cor,op)=>new T.MeshBasicMaterial({color:cor,transparent:true,opacity:op,depthWrite:false});
function agua(p,x,y,z1,z0){const g=new T.Group();p.add(g);const k=document.createElement('canvas');k.width=32;k.height=128;const c=k.getContext('2d');c.fillStyle='#8fcdf0';c.fillRect(0,0,32,128);for(const[a,b,h]of[[3,10,60],[12,70,44],[20,24,70],[27,90,30]]){c.fillStyle='#f4fcff';c.fillRect(a,b,3,h)}
  const t=new T.CanvasTexture(k);t.wrapS=t.wrapT=T.RepeatWrapping;const m=clara(0xffffff,.85);m.map=t;const geo=new T.CylinderGeometry(.95,1.15,1,14,1,true);geo.translate(0,-.5,0);const f=new T.Mesh(geo,m);f.position.set(x,z1,y);g.add(f);
  const on=[0,1,2].map(()=>{const r=new T.Mesh(new T.RingGeometry(.8,1,28),clara(0x78bde4,.8));r.rotation.x=-Math.PI/2;r.position.set(x,z0+.4,y);g.add(r);return r});
  const go=[...Array(7)].map((_,i)=>{const s=new T.Mesh(new T.SphereGeometry(.35,6,5),clara(0x9fd6f5,.95));s.userData.a=i*2.4;g.add(s);return s});for(const o of g.children)o.raycast=()=>{};
  return{alvo:g,anima(s,at){f.scale.y=(z1-z0)*at;t.offset.y=s*2.2%1;f.scale.x=f.scale.z=1+.06*Math.sin(s*23);on.forEach((r,i)=>{const q=(s*1.1+i/3)%1;r.scale.setScalar(1+q*7);r.material.opacity=at>.95?.8*(1-q):0});go.forEach((d,i)=>{const q=(s*1.9+i/7)%1,r=1+q*5;d.visible=at>.95;d.position.set(x+Math.cos(d.userData.a)*r,z0+.5+9*q*(1-q)*1.6,y+Math.sin(d.userData.a)*r)})}}}
function fogo(p,x,y,z){const g=new T.Group();p.add(g);const geo=new T.ConeGeometry(1,1,7);geo.translate(0,.5,0);const fo=clara(0x2a6bff,.8),de=clara(0xa9dcff,.95),L=[];
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2,q=new T.Group();q.position.set(x+Math.cos(a)*5.2,z,y+Math.sin(a)*5.2);q.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);for(const[m,w,h]of[[fo,1.05,5],[de,.5,2.6]]){const c=new T.Mesh(geo,m);c.scale.set(w,h,w);c.raycast=()=>{};c.renderOrder=m===de?3:2;q.add(c)}g.add(q);L.push(q)}
  const br=new T.Mesh(new T.CircleGeometry(11,32),clara(0x3f7dff,.3));br.rotation.x=-Math.PI/2;br.position.set(x,z-1.3,y);br.raycast=()=>{};g.add(br);
  return{alvo:g,anima(s,at){const pega=at<1?1+Math.sin(at*Math.PI)*.9:1;L.forEach((q,i)=>{q.scale.y=Math.min(1,Math.max(.01,at*2.5-i/16*1.5))*pega*(.88+.12*Math.sin(s*19+i*1.7)+.1*Math.sin(s*31+i*2.9))});br.material.opacity=at*(.26+.05*Math.sin(s*17))}}}
/* imagem projetada na parede sul: ponto da lente, centro e largura da imagem (16:9), y da parede */
function projeta(l,c,w,yp){const h=w*9/16,k=document.createElement('canvas');k.width=640;k.height=360;const x=k.getContext('2d'),g=x.createLinearGradient(0,0,0,360);g.addColorStop(0,'#16324f');g.addColorStop(.6,'#e58a5b');g.addColorStop(1,'#f6d58b');x.fillStyle=g;x.fillRect(0,0,640,360);x.fillStyle='#fff3cf';x.beginPath();x.arc(430,190,34,0,7);x.fill();
  for(const[f,b,a]of[['#3c4a63',230,40],['#1d2a3d',285,26]]){x.fillStyle=f;x.beginPath();x.moveTo(0,360);for(let i=0;i<=640;i+=8)x.lineTo(i,b+Math.sin(i/70+b)*a+Math.sin(i/23)*a*.25);x.lineTo(640,360);x.fill()}
  const t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));o.rotation.y=Math.PI;o.position.set(c[0],c[1],yp-.6);const g2=new T.Group();root.add(g2);g2.add(o);
  const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[c[0]+a*w/2,c[1]+b*h/2,yp-1]),v=[];for(let i=0;i<4;i++)v.push(l[0],l[2],l[1],...q[i],...q[(i+1)%4]);const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(v,3));g2.add(new T.Mesh(G,new T.MeshBasicMaterial({color:0xffe9b8,transparent:true,opacity:.1,side:T.DoubleSide,depthWrite:false})));for(const m of g2.children)m.raycast=()=>{};return g2}   // a luz não atrapalha o clique
// granito da foto que o casal mandou; 30 cm por repetição, espelhada para não mostrar emenda
const pedraPreta=()=>{const t=new T.TextureLoader().load('img/pedra.jpg',NR);t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.MeshPhongMaterial({map:t,specular:0x0b0b0c,shininess:110});m.userData.cm=[30,30];return m};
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
  else if(k==='sapato')grade(21,26,(x,z,i)=>{for(const q of[-9,.5]){const m=[C.preto,C.branco,C.verm,C.azul,C.areia][i%5];B(g,8.5,4,26,x+q,0,z-13,m);B(g,8.5,5,13,x+q,4,z-13,m)}});
  else if(k==='lixo'){for(const[i,m]of[[0,C.verde],[1,C.rodape]])B(g,w/2-3,Math.min(h-4,32),d-10,2+i*w/2,0,4,m)}
  else if(k==='vassoura'){[C.azul,C.verm,C.wood].forEach((m,i)=>{const x=w*(i+.5)/3;Y(g,2.2,128,x,16,d/2,m);B(g,8.5,12,Math.min(d-3,9),x-4.2,4,Math.max(1,d/2-4.5),m)})}
  return g}

/* dir: n = encostado na parede norte (abre para o sul); w = parede da janela (abre para o leste); s = mureta (abre para o norte).
   x das frentes é contado da esquerda de quem está olhando o móvel. */
const MODS=[],FR=[];let LADO={};
function modulo(p,o){const[x1,y1,x2,y2]=o.b,w=o.dir==='w'?y2-y1:x2-x1,d=o.dir==='w'?x2-x1:y2-y1,h=o.z[1]-o.z[0],g=new T.Group();(p===root?LADO[o.dir]:p).add(g);
  g.position.set(o.dir==='s'?x2:x1,o.z[0],o.dir==='n'?y1:y2);g.rotation.y={n:0,w:Math.PI/2,s:Math.PI}[o.dir];
  const k=o.casco||C.casco,e=o.esp||1.5,f=o.raso?1:2;if(!o.vazio){if(!o.semLado)B(g,e,h,d-f,w-e,0,0,k);B(g,e,h,d-f,0,0,0,k);B(g,w,e,d-f,0,0,0,k);if(!o.semTopo)B(g,w,e,d-f,0,h-e,0,k);B(g,w,h,1,0,0,0,k)}
  const M={...o,w,d,h,g,fr:[]};MODS.push(M);
  for(const s of o.prat||[])B(g,w-2*e,1.5,d-5,e,s,1,k);
  if(o.extra)o.extra(g,w,h,d);for(const a of o.f||[])frente(M,a);return M}
function frente(M,a){const{g,d}=M,q=.2,w=a.w-2*q,h=a.h-2*q,x=a.x+q,y=a.y+q,esp=a.esp||1.8,v=new T.Group();g.add(v);const m=a.m||M.m||C.wood,f={...a,M,v,at:+!!a.on,go:+!!a.on,t:a.t};
  const px=a.t==='porta'&&a.lado==='d'?x+w:x,py=a.t==='cima'?y+h:y;v.position.set(px,py,d-esp);
  const ox=x-px,oy=y-py;
  if(a.desenha)a.desenha(v);   // aparelho que liga e desliga: 'alvo' aparece quando ligado
  else if(a.t==='vigia'){v.position.set(x,y+h/2,d-1);const r=new T.Mesh(new T.TorusGeometry(w/2-3,3,10,36),C.inox);r.position.set(w/2,0,2);const gl=new T.Mesh(new T.SphereGeometry(w/2-4,24,12,0,Math.PI*2,0,Math.PI/2),C.vidro);gl.rotation.x=Math.PI/2;gl.scale.y=.35;gl.position.set(w/2,0,1);v.add(r,gl)}
  else if(a.t==='corre'){B(v,w,h,.8,ox,oy,a.z||0,m);B(v,1.5,30,3,ox+w-5,oy+h/2-15,(a.z||0)-1,C.alu)}
  else{B(v,w,h,esp,ox,oy,0,m);
    if(a.visor)B(v,w-10,h*.55,.5,ox+5,oy+h*.14,esp,C.vidro);
    const pu=a.pm||C.alca;if(a.t==='porta'){const hx=a.lado==='d'?ox+2:ox+w-3,l=Math.min(h-4,a.alto||18);B(v,1,l,2,hx,a.baixo?oy+3:a.topo?oy+h-l-3:oy+(h-l)/2,esp,pu)}
    else if(a.t==='cima')B(v,Math.min(w-4,18),1,2,ox+w/2-Math.min(w-4,18)/2,oy+2,esp,pu);else B(v,Math.min(w-4,a.visor?w-10:22),1,2,ox+w/2-Math.min(w-4,a.visor?w-10:22)/2,oy+h-3.5,esp,pu)}
  if(a.t==='gaveta'){f.curso=Math.min(d-8,a.curso||48);const bw=w-3,bd=d-esp-3,bh=a.bh||Math.max(6,h-7),z=-bd,c=new T.Group();c.position.set(1.5,1.5,z);v.add(c);B(c,bw,1,bd,0,0,0,C.casco);B(c,1.2,bh,bd,0,0,0,C.casco);B(c,1.2,bh,bd,bw-1.2,0,0,C.casco);B(c,bw,bh,1.2,0,0,0,C.casco);
    if(a.k){const r=guarda(c,a.k,bw-3,a.h-5,bd-3);r.position.set(1.5,1,1.5)}for(const n of a.niveis||[]){B(c,bw,1,bd,0,n,0,C.inox);const r=guarda(c,a.k,bw-3,28,bd-3);r.position.set(1.5,n+1,1.5)}}
  else if(a.k){const r=guarda(g,a.k,a.w-4,Math.min(a.h,30),d-7);r.position.set(a.x+2,a.y+1.6,2)}
  for(const n of a.extraK||[]){const r=guarda(g,n[0],a.w-4,26,d-7);r.position.set(a.x+2,n[1],2)}
  v.traverse(o=>{o.userData.f=f});FR.push(f);M.fr.push(f);pose(f)}
function pose(f){if(f.aoFechar&&f.at===0)f.aoFechar();const s=f.at*f.at*(3-2*f.at),v=f.v;if(f.t==='liga')f.alvo.visible=f.at>(f.anima?0:.5);else if(f.t==='tampa')v.rotation.x=-1.66*s;else if(f.t==='corre')v.position.x=f.x+.2+f.curso*s;else if(f.t==='gaveta')v.position.z=f.M.d-(f.esp||1.8)+f.curso*s;else if(f.t==='porta')v.rotation.y=(f.lado==='d'?1:-1)*(f.ang||1.66)*s;else if(f.t==='vigia')v.rotation.y=-1.42*s;else if(f.t==='cima')v.rotation.x=-1.6*s;else v.rotation.x=1.5*s}

/* ---------- cena ---------- */
const cv=$('c'),R=new T.WebGLRenderer({canvas:cv,antialias:true});R.outputEncoding=T.sRGBEncoding;R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const S=new T.Scene();S.background=new T.Color(0xe9eeea);const root=new T.Group();root.scale.setScalar(.01);S.add(root);
S.add(new T.HemisphereLight(0xffffff,0xb9aea2,.66));const sol=new T.DirectionalLight(0xfff3e0,.46);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);sol.shadow.radius=3;sol.shadow.bias=-.002;S.add(sol,sol.target);
const cam=new T.PerspectiveCamera(50,1,.05,60),ctl=new T.OrbitControls(cam,cv);ctl.enableDamping=true;ctl.dampingFactor=.12;ctl.maxPolarAngle=1.62;ctl.minDistance=.5;ctl.maxDistance=16;
let sujo=true,sombra=true;const NR=()=>{sujo=true};ctl.addEventListener('change',NR);
const A=AMB[window.AMBIENTE],cfg={};let paredes=[],cotas=null,rota=null,alc=new T.Group(),alcSujo=false,voo=null,vista='geral',hov=null;
for(const o of A.opcoes||[]){let v=null;try{v=localStorage.getItem(LS+o.id)}catch(e){}cfg[o.id]=o.v.some(i=>i[0]===v)?v:o.v[0][0]}
const pw=(x,y,z)=>new T.Vector3(x/100,z/100,y/100);
function parede(n,ps){const g=new T.Group();root.add(g);for(const[x1,y1,x2,y2,z0,z1,m]of ps)W(g,x1,y1,x2,y2,z0,z1,m||C.parede).castShadow=false;const[a,b,c,d]=ps[0];paredes.push({g,n,x:(n[0]>0?c:a)/100,z:(n[1]>0?d:b)/100})}
function etiqueta(t,p,esc=1,cor=0x0b6b3a){const c=document.createElement('canvas'),x=c.getContext('2d');x.font='800 44px Figtree,sans-serif';const w=x.measureText(t).width+36;c.width=w;c.height=64;x.font='800 44px Figtree,sans-serif';x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(0,0,w,64,18):x.rect(0,0,w,64);x.fill();x.fillStyle='#'+cor.toString(16).padStart(6,'0');x.textBaseline='middle';x.fillText(t,18,34);
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));s.scale.set(w*.16*esc,64*.16*esc,1);s.position.copy(p);s.renderOrder=9;return s}
function monta(){while(root.children.length){const o=root.children.pop();o.parent=null}MODS.length=FR.length=paredes.length=0;for(const k of'nws')root.add(LADO[k]=new T.Group());esconde();
  A.monta(cfg);cotas=new T.Group();root.add(cotas);cotas.visible=ligado($('med'));rota=new T.Group();root.add(rota);if(A.caminho){rota.visible=ligado($('cam'));const c=A.caminho(cfg),pt=c.map(i=>new T.Vector3(i[0],i[2],i[1])),mm=new T.MeshBasicMaterial({color:0xf59a1b,depthTest:false,transparent:true});for(let i=1;i<pt.length;i++){const a=pt[i-1],b=pt[i],o=new T.Mesh(UC,mm);o.scale.set(2.2,a.distanceTo(b),2.2);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());o.renderOrder=7;rota.add(o)}c.forEach((i,n)=>rota.add(etiqueta(i[3],pt[n].clone().setY(pt[n].y+46),1.25)))}
  for(const[a,b,t]of A.cotas(cfg))risca(cotas,new T.Vector3(a[0],a[2],a[1]),new T.Vector3(b[0],b[2],b[1]),t,0x0b6b3a,A.esc);root.add(alc);alcSujo=true;
  lista();sombra=true;NR()}
function esconde(){const e=(A.vistas.find(i=>i[0]===vista)||[])[4]||'';for(const k of'nws')LADO[k].visible=!e.includes(k)}
/* quanto cada peça avança quando aberta, e quanto sobra até o próximo móvel de piso na frente dela (null = nada na frente) */
const alcance=f=>f.t==='gaveta'||f.t==='corre'?f.curso:f.t==='baixo'||f.t==='cima'?f.h:f.w;
function sobra(f){const M=f.M,[x1,y1,x2,y2]=M.b,n=alcance(f);if(M.z[0]>=90||f.t==='cima'||f.t==='corre')return null;const v=M.dir==='n'?[x1+f.x,x1+f.x+f.w]:M.dir==='s'?[x2-f.x-f.w,x2-f.x]:[y2-f.x-f.w,y2-f.x];let m=A.fim?(M.dir==='n'?A.fim.n-y2:A.fim.w-x2)-n:null;
  for(const o of MODS){if(o===M||o.z[0]>=90)continue;const[a,b,c,d]=o.b,l=M.dir==='w'?[b,d]:[a,c],k=M.dir==='n'?b-y2-n:M.dir==='s'?y1-n-d:a-x2-n;if(Math.min(v[1],l[1])-Math.max(v[0],l[0])>3&&k>=0&&(m===null||k<m))m=k}return m}
const medida=f=>f.t==='liga'?'clique para ligar ou desligar':f.t==='tampa'?'clique para levantar ou baixar':`${cm(f.w)} × ${cm(f.h)}, ${f.t==='cima'?'sobe':f.t==='corre'?'corre':'abre'} ${cm(alcance(f))}`;
function alcances(){alcSujo=false;while(alc.children.length)alc.remove(alc.children[0]);if(!ligado($('med')))return;cotas.visible=!FR.some(f=>f.go===1&&!f.desenha);root.updateMatrixWorld(true);
  for(const f of FR){if(f.go!==1||f.desenha||f.t==='cima'||f.t==='corre'||!f.M.g.parent.visible)continue;const n=alcance(f),y=f.t==='gaveta'?f.y+f.h+2:f.t==='baixo'?f.y+2:f.y+f.h/2,x=f.t==='porta'?(f.lado==='d'?f.x+f.w:f.x):f.x+f.w/2,pt=z=>f.M.g.localToWorld(new T.Vector3(x,y,z)).multiplyScalar(100),a=pt(f.M.d),b=pt(f.M.d+n),s=sobra(f);
    risca(alc,a,b,medida(f),0x0b6b3a);if(s!==null)risca(alc,b,pt(f.M.d+n+s),'sobra '+cm(s),0xd9480f)}}
function risca(g,p,q,t,cor,esc){const l=new T.Line(new T.BufferGeometry().setFromPoints([p,q]),new T.LineBasicMaterial({color:cor,depthTest:false,transparent:true}));l.renderOrder=8;g.add(l,etiqueta(t,p.clone().lerp(q,.5),esc,cor));
  for(const e of[p,q]){const k=new T.Mesh(UB,new T.MeshBasicMaterial({color:cor,depthTest:false,transparent:true}));k.scale.setScalar(2);k.position.copy(e);k.renderOrder=8;g.add(k)}}
const cm=v=>String(Math.round(v*10)/10).replace('.',',');
function lista(){const L=$('lista');L.textContent='';for(const M of MODS){if(!M.n)continue;const e=document.createElement('div');e.className='mod';const t=document.createElement('b'),s=document.createElement('span');t.textContent=M.n;s.textContent=M.med||`${cm(M.w)} × ${cm(M.h)} × ${cm(M.d)}`;t.append(s);const p=document.createElement('p');p.textContent=M.uso||'';const d=document.createElement('div');
    for(const f of M.fr){const b=document.createElement('button');b.textContent=f.n;{const m=document.createElement('small');m.textContent=medida(f);b.append(m)}b.setAttribute('aria-pressed',f.go===1);b.onclick=()=>muda(f);b.onmouseenter=()=>marca(f);b.onmouseleave=()=>marca(null);f.bt=b;d.append(b)}e.append(t,p,d);M.el=e;L.append(e)}}
function muda(f,v){f.go=v==null?1-f.go:v;f.bt&&f.bt.setAttribute('aria-pressed',f.go===1);alcSujo=true;NR()}
const brilho=new T.Color(0x0f5c3a);function marca(f){if(hov===f)return;for(const[x,on]of[[hov,0],[f,1]])if(x){x.v.traverse(o=>{if(o.isMesh){if(on){o.userData.m=o.material;o.material=o.material.clone();o.material.emissive.copy(brilho)}else if(o.userData.m){o.material.dispose();o.material=o.userData.m}}});x.M.el&&x.M.el.classList.toggle('on',!!on)}hov=f;f&&diz(`${f.M.n}: ${f.n}. Clique para ${f.t==='liga'?(f.go?'desligar':'ligar'):f.go?'fechar':'abrir'}.`);if(!f)$('dica').classList.add('some');NR()}
let quieto=0;function diz(t){const d=$('dica');d.textContent=t;d.classList.remove('some');clearTimeout(quieto);quieto=setTimeout(()=>d.classList.add('some'),6000)}
const ray=new T.Raycaster(),mo=new T.Vector2();function pega(e){const r=cv.getBoundingClientRect();mo.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mo,cam);
  for(const h of ray.intersectObjects(root.children,true)){let o=h.object,ok=true;if(o.isSprite||o.isLine)continue;while(o){if(!o.visible)ok=false;o=o.parent}if(ok)return h.object.userData.f||null}return null}
let dn=null;cv.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];voo=null});cv.addEventListener('pointermove',e=>{if(e.buttons)return;const f=pega(e);cv.style.cursor=f?'pointer':'grab';marca(f)});cv.addEventListener('pointerleave',()=>marca(null));
cv.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<6){const f=pega(e);if(f){muda(f);const h=hov;hov=null;if(h){hov=h;marca(null);marca(f)}f.M.el&&document.body.classList.contains('painel')&&f.M.el.scrollIntoView({block:'nearest'})}}dn=null});
function ver(k,ja){vista=k;esconde();alcSujo=true;sombra=true;const v=A.vistas.find(i=>i[0]===k);for(const b of $('vistas').children)b.setAttribute('aria-pressed',b.dataset.k===k);const p=pw(...v[2]),a=pw(...v[3]),e=v[5]?1:.74*Math.max(1,1.5/cam.aspect);cam.fov=v[5]||50;cam.updateProjectionMatrix();p.sub(a).multiplyScalar(e).add(a);if(ja){cam.position.copy(p);ctl.target.copy(a);ctl.update();NR()}else voo={p0:cam.position.clone(),a0:ctl.target.clone(),p,a,t:0}}
const bt=(par,t,fn,k)=>{const b=document.createElement('button');b.textContent=t;b.onclick=fn;if(k)b.dataset.k=k;$(par).append(b);return b};
for(const v of A.vistas)bt('vistas',v[1],()=>ver(v[0]),v[0]);
for(const[i,n]of[['tudo',1],['nada',0]])$(i).onclick=()=>FR.forEach(f=>f.t!=='liga'&&muda(f,n));
const liga=(b,fn)=>{b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);fn(on);NR()}},ligado=b=>b.getAttribute('aria-pressed')==='true';
liga($('med'),on=>{cotas.visible=on;alcSujo=true;if(on)diz('Abra uma gaveta ou porta: aparece a largura × altura, até onde ela vai e quanto sobra na frente, em cm.')});if(A.caminho)liga($('cam'),on=>{rota.visible=on});else $('cam').remove();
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
pinta(A.cores);C.marmore=pedraPreta();   // banheiro na mesma pedra preta da cozinha
monta();tam();ver(VISTA,true);diz(A.dica);$('load').remove();
document.fonts&&document.fonts.ready.then(()=>{const c=cotas;if(c)monta()});
let ult=performance.now();(function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-ult)/1000||0);ult=t;
  if(voo){voo.t=Math.min(1,voo.t+dt/.8);const s=1-Math.pow(1-voo.t,3);cam.position.lerpVectors(voo.p0,voo.p,s);ctl.target.lerpVectors(voo.a0,voo.a,s);if(voo.t===1)voo=null;NR()}
  for(const f of FR)if(f.at!==f.go){f.at=f.go>f.at?Math.min(f.go,f.at+dt/.55):Math.max(f.go,f.at-dt/.55);pose(f);sombra=true;NR()}
  for(const f of FR)if(f.anima&&f.at>0){f.anima(t/1000,f.at,f);NR()}   // água e fogo só gastam desenho enquanto ligados
  ctl.update();if(!sujo)return;sujo=false;if(alcSujo)alcances();for(const p of paredes)p.g.visible=(cam.position.x-p.x)*p.n[0]+(cam.position.z-p.z)*p.n[1]>-.02;
  if(sombra){R.shadowMap.needsUpdate=true;sombra=false}R.render(S,cam)})(ult);
