/* Visual do Blender sobre o motor dos blocos: os blocos ficam invisíveis e continuam recebendo os cliques; por cima entram as peças exportadas do Blender com a luz já calculada (mapas A paredes, B móveis, C banheiro + LED). */
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`
vec3 CustomToneMapping( vec3 c ){ // AgX, a mesma curva de cor das fotos do Blender
  const mat3 A=mat3(0.842479062253094,0.0423282422610123,0.0423756549057051,0.0784335999999992,0.878468636469772,0.0784336,0.0792237451477643,0.0791661274605434,0.879142973793104);
  const mat3 B=mat3(1.19687900512017,-0.0528968517574562,-0.0529716355144438,-0.0980208811401368,1.15190312990417,-0.0980434501171241,-0.0990297440797205,-0.0989611768448433,1.15107367264116);
  c=A*(c*toneMappingExposure);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);
  vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
  c=pow(max(c,0.),vec3(1.28));float l=dot(c,vec3(.2126,.7152,.0722));c=l+(c-l)*1.12;
  c=clamp(B*c,0.,1.);return pow(c,vec3(2.2)); }`);
R.toneMapping=T.CustomToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=false;S.traverse(o=>{if(o.isLight)o.visible=false});S.background=new T.Color(0xdde6ec);
const U={led:{value:1}},INV=new T.MeshBasicMaterial({visible:false}),tl=new T.TextureLoader(),BM={},PEC={},SOLTAS=[];let pronto=false;
const falha=e=>{const d=$('espera');if(d)d.textContent='Não consegui carregar o apartamento. Confira a internet e recarregue a página.';console.error(e)};
const faz=(f,w)=>new Promise((ok,no)=>tl.load('img/'+f+'.jpg?v=550ba0a1',t=>{t.anisotropy=8;if(w)t.wrapS=t.wrapT=w;ok(t)},undefined,no));
/* cor, aspereza, metal, textura, repetição */
const RE=T.RepeatWrapping,MI=T.MirroredRepeatWrapping,MT={fendi:[0x7f7772,.42],claro:[0xc3cac0,.45],wood:[0,.45,0,'cor_wood',MI],porta:[0,.5,0,'cor_porta',MI],lam:[0,.38,0,'cor_lam',RE],piso:[0,.22,0,'cor_piso',RE],azulejo:[0,.12,0,'cor_azulejo',RE],cimento:[0,.42,0,'cimento',RE],cimento_piso:[0,.42,0,'cimento',RE],pedra:[0,.12,0,'pedra',MI],
 inox:[0xc9cbcc,.3,1],'inox geladeira':[0xbfc1c2,.42,1],alca:[0xd6d4cf,.28,1],cromo:[0xe6e8ea,.08,1],alu:[0xf1f1ee,.35],casco:[0xf3f2ee,.5],dentro:[0xe9edf0,.35],branco:[0xf4f4f1,.25],louca:[0xf7f7f4,.12],preto:[0x0b0c0d,.12],vidro:[0x030405,.05],puxa:[0x17181a,.55],ferro:[0x0c0c0d,.6],rodape:[0x6d7173,.5],areia:[0xcdb89b,.5],verde:[0x7d8f80,.5],amar:[0xd9c08a,.5],verm:[0xa8705a,.5],azul:[0x53758c,.5],tecido:[0xa9b6bd,.95],tecido2:[0xf1efe9,.95],tecido3:[0xc9d1c6,.95],parede:[0xefebe3,.85],mureta:[0xefebe3,.85],teto:[0xf7f6f3,.9],aro:[0xf1f1ee,.35],coco:[0x6a3d1c,.35],aguavaso:[0xa9d3df,.05]};
const lin=h=>new T.Color(h).convertSRGBToLinear();
function prepara(m){m.onBeforeCompile=s=>{s.uniforms.ledK=U.led;s.uniforms.ledMap={value:m.userData.led||null};
  s.fragmentShader=(m.userData.miudo?`#define MIUDO ${m.userData.miudo}\n`:'')+(m.userData.led?'#define LED\nuniform sampler2D ledMap;uniform float ledK;\n':'')+s.fragmentShader.replace('#include <lights_fragment_maps>',`vec3 lm=vec3(1.);
#ifdef USE_LIGHTMAP
  lm=pow(texture2D(lightMap,vUv2).rgb,vec3(2.2))*6.+.012;
  #ifdef LED
  lm+=pow(texture2D(ledMap,vUv2).rgb,vec3(2.2))*6.*ledK;
  #endif
  #ifdef MIUDO
  lm=mix(lm,vec3(.62,.6,.57)*MIUDO,.78);   // potes, roupas e sapatos: peça pequena demais para o mapa, usa luz média
  #endif
  irradiance+=lm*PI;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance+=getLightProbeIndirectRadiance(geometry.viewDir,geometry.normal,material.specularRoughness,maxMipLevel)*clamp(dot(lm,vec3(.45)),0.,1.15);
#endif`)};m.customProgramCacheKey=()=>'bl'+(m.userData.led?1:0)+(m.userData.miudo||'');return m}
function material(at,n,X){const k=n+'@'+at;if(BM[k])return BM[k];let m;
  if(n==='fosco'||n==='vidro_box')m=new T.MeshStandardMaterial({color:n==='fosco'?0xeef4f6:0xd5e9e4,transparent:true,opacity:n==='fosco'?.1:.13,roughness:.04,metalness:0,envMap:X.amb[n==='fosco'?'B':'C'],depthWrite:false});
  else if(n==='led'||n==='led_q')m=new T.MeshBasicMaterial({color:n==='led'?0xfffaf0:0xffe6bd,toneMapped:false});
  else{const d=MT[n]||MT.branco;m=new T.MeshStandardMaterial({color:d[3]?0xffffff:lin(d[0]),roughness:d[1],metalness:d[2]||0,envMap:X.amb[at]||X.amb.B,envMapIntensity:d[2]?2.3:1.8});if(d[3])m.map=X.cor[d[3]];if(X.luz[at]){m.lightMap=X.luz[at];if(at==='C')m.userData.led=X.luz.Cled}if(/^(areia|verde|amar|verm|azul)$/.test(n))m.userData.miudo=at==='C'?'0.8':'1.0';prepara(m)}
  m.name=k;return BM[k]=m}
/* quem continua visível do lado dos blocos: água, fogo, imagem do projetor, telas do micro-ondas e cotas */
const TOPO=new T.Group(),mTopo=new T.MeshBasicMaterial({color:0xf1eee8,toneMapped:false});S.add(TOPO);   // tampa clara nas paredes, só na vista de cima
function veste(){if(!TOPO.children.length){root.updateMatrixWorld(true);root.traverse(o=>{if(o.isMesh&&(o.material===C.parede||o.material===C.mureta)){const b=new T.Box3().setFromObject(o);if(b.max.y<2.4)return;const m=new T.Mesh(UB,mTopo);m.scale.set(b.max.x-b.min.x,.004,b.max.z-b.min.z);m.position.set((b.min.x+b.max.x)/2,2.504,(b.min.z+b.max.z)/2);TOPO.add(m)}});for(const q of MODS)if(q.z[1]>=240){const[a,b,c,d]=q.b,m=new T.Mesh(UB,mTopo);m.scale.set((c-a)/100,.004,(d-b)/100);m.position.set((a+c)/200,2.495,(b+d)/200);TOPO.add(m)}}
  const ve=new Set();for(const f of FR)if(f.alvo&&!/LED/.test(f.M.n))ve.add(f.alvo);for(const g of[cotas,rota,alc])ve.add(g);
  (function anda(o){if(ve.has(o)){o.traverse(q=>{if(q.material)q.material.toneMapped=false});return}if(o.userData.bl)return;if(o.isMesh){if(o.userData.fica)o.material.toneMapped=false;else{if(o.material===C.box)o.userData.vidro=1;o.material=INV}}for(const c of o.children)anda(c)})(root);
  for(const f of FR){if(f.alvo&&/LED/.test(f.M.n))f.alvo.visible=false;const g=PEC['frente_'+f.M.n+'/'+f.n];if(g){f.v.parent.add(g);f.b=g}pose(f)}
  SOLTAS.length=0;root.traverse(o=>{if(/^vivo_/.test(o.name)&&PEC[o.name])SOLTAS.push([o,PEC[o.name]])});for(const[o,g]of SOLTAS)o.parent.add(g);segue()}
function segue(){for(const[o,g]of SOLTAS){g.position.copy(o.position);g.quaternion.copy(o.quaternion);g.scale.set(1,1,1);if(/coco/.test(o.name))g.scale.copy(o.scale);g.visible=o.visible}}
const pose0=pose;pose=function(f){pose0(f);if(f.b){f.b.position.copy(f.v.position);f.b.quaternion.copy(f.v.quaternion)}if(f.alvo&&/LED/.test(f.M.n)){U.led.value=f.at;f.alvo.visible=false;if(PEC.led)PEC.led.visible=f.at>.3}};
const monta0=monta;monta=function(){monta0();if(pronto)veste()};
marca=function(f){if(hov===f)return;const pinta=(x,on)=>x&&x.b&&x.b.traverse(o=>{if(!o.isMesh||!o.material.isMeshStandardMaterial&&!o.userData.m)return;if(on){const m=o.material;if(!m.userData.claro){const c=m.clone();c.userData={led:m.userData.led,miudo:m.userData.miudo};if(m.lightMap)prepara(c);c.emissive=new T.Color(0x12402c);m.userData.claro=c}o.userData.m=m;o.material=m.userData.claro}else if(o.userData.m){o.material=o.userData.m;o.userData.m=null}});
  pinta(hov,0);pinta(f,1);hov&&hov.M.el&&hov.M.el.classList.remove('on');f&&f.M.el&&f.M.el.classList.add('on');hov=f;if(f)diz(`${f.M.n}: ${f.n}. Clique para ${f.t==='liga'?(f.go?'desligar':'ligar'):f.go?'fechar':'abrir'}.`);else $('dica').classList.add('some');NR()};
/* câmera: dentro dos cômodos a pessoa fica parada e olha em volta; a rodinha (ou pinça) anda; clicar no chão leva até lá */
let dentro=false;const ver0=ver;ver=function(k,ja){ver0(k,ja);const v=A.vistas.find(i=>i[0]===k);dentro=!!v[6];ctl.enableZoom=!dentro;ctl.enablePan=!dentro;ctl.rotateSpeed=dentro?-.38:1;ctl.minDistance=dentro?.001:.5;ctl.maxDistance=dentro?9:16;ctl.maxPolarAngle=dentro?Math.PI-.12:1.62;ctl.minPolarAngle=dentro?.12:0;
  if(dentro){const d=new T.Vector3().subVectors(pw(...v[3]),pw(...v[2])).setLength(.05),p=pw(...v[2]),a=p.clone().add(d);if(ja){cam.position.copy(p);ctl.target.copy(a);ctl.update()}else voo={p0:cam.position.clone(),a0:cam.position.clone().add(new T.Vector3().subVectors(ctl.target,cam.position).setLength(.05)),p,a,t:0}}
  TOPO.visible=!dentro;if(PEC.teto)PEC.teto.visible=dentro;NR()};
const raio=new T.Raycaster();function anda(m){if(!dentro||voo)return;const d=new T.Vector3().subVectors(ctl.target,cam.position);d.y=0;d.normalize().multiplyScalar(Math.sign(m));raio.set(cam.position,d);const h=raio.intersectObjects(root.children,true).find(q=>!q.object.isSprite&&!q.object.isLine&&q.object.parent.visible),li=h?h.distance-.28:9,p=Math.min(Math.abs(m),li);if(p<=0)return;d.multiplyScalar(p);cam.position.add(d);ctl.target.add(d);NR()}
cv.addEventListener('wheel',e=>{if(dentro){e.preventDefault();anda(-e.deltaY*.0022)}},{passive:false});
const dd=new Map();let pin=0;const sep=()=>{const[a,b]=[...dd.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
cv.addEventListener('pointerdown',e=>{dd.set(e.pointerId,[e.clientX,e.clientY]);if(dd.size===2)pin=sep()});cv.addEventListener('pointermove',e=>{if(!dd.has(e.pointerId))return;dd.set(e.pointerId,[e.clientX,e.clientY]);if(dd.size===2){const s=sep();anda((s-pin)*.006);pin=s}});for(const t of['pointercancel','pointerleave'])cv.addEventListener(t,e=>dd.delete(e.pointerId));
cv.addEventListener('pointerup',e=>{const um=dd.size===1,i=dd.get(e.pointerId);dd.delete(e.pointerId);if(!um||!dentro||voo||!toque||Math.hypot(e.clientX-toque[0],e.clientY-toque[1])>6)return;const f=pega(e);if(f)return;
  const h=ray.intersectObjects(root.children,true).find(q=>!q.object.isSprite&&!q.object.isLine&&q.object.parent.visible);if(!h||h.point.y>.05)return;const d=new T.Vector3().subVectors(ctl.target,cam.position),p=new T.Vector3(h.point.x,cam.position.y,h.point.z);voo={p0:cam.position.clone(),a0:ctl.target.clone(),p,a:p.clone().add(d),t:0}});
let toque=null;cv.addEventListener('pointerdown',e=>{toque=dd.size<2?[e.clientX,e.clientY]:null});
addEventListener('keydown',e=>{const m={ArrowUp:.25,w:.25,ArrowDown:-.25,s:-.25}[e.key];if(m)anda(m);const g={ArrowLeft:.14,a:.14,ArrowRight:-.14,d:-.14}[e.key];if(g&&dentro&&!voo){const d=new T.Vector3().subVectors(ctl.target,cam.position).applyAxisAngle(new T.Vector3(0,1,0),g);ctl.target.copy(cam.position).add(d);NR()}});
pega=function(e){const r=cv.getBoundingClientRect();mo.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mo,cam);let porta=null;   // o clique atravessa o vidro do box: só abre a porta se não houver nada clicável atrás
  for(const h of ray.intersectObjects(root.children,true)){let o=h.object,ok=true;if(o.isSprite||o.isLine)continue;while(o){if(!o.visible)ok=false;o=o.parent}if(!ok)continue;const f=h.object.userData.f||null;if(h.object.userData.vidro){porta=porta||f;continue}return f||porta}return porta};
let qn=0,qs=0,qu=0;S.onBeforeRender=()=>{segue();const t=performance.now(),d=t-qu;qu=t;if(d>250||d<4)return;qs+=d;if(++qn===40){if(qs/qn>42&&R.getPixelRatio()>1){R.setPixelRatio(1);tam()}qn=qs=0}};   // aparelho lento: baixa a resolução
(async()=>{const[A1,B1,C1,Cl,...cs]=await Promise.all([faz('luz_A'),faz('luz_B'),faz('luz_C'),faz('luz_Cled'),faz('amb_sala'),faz('amb_cozinha'),faz('amb_banheiro')]);
  const pm=new T.PMREMGenerator(R),am=t=>{t.encoding=T.sRGBEncoding;t.mapping=T.EquirectangularReflectionMapping;const r=pm.fromEquirectangular(t).texture;t.dispose();return r},X={luz:{A:A1,B:B1,C:C1,Cled:Cl},amb:{A:am(cs[0]),B:am(cs[1]),C:am(cs[2])},cor:{}};
  for(const t of[A1,B1,C1,Cl]){t.flipY=false;t.encoding=T.LinearEncoding;t.needsUpdate=true}
  await Promise.all(Object.values(MT).filter(d=>d[3]).map(async d=>{if(X.cor[d[3]])return;X.cor[d[3]]=1;const t=await faz(d[3],d[4]);t.flipY=false;t.encoding=T.sRGBEncoding;t.needsUpdate=true;X.cor[d[3]]=t}));
  const gl=await new Promise((ok,no)=>new T.GLTFLoader().load('img/apto.glb?v=550ba0a1',ok,undefined,no)),fixo=new T.Group(),teto=new T.Group(),led=new T.Group();fixo.add(teto,led);PEC.teto=teto;PEC.led=led;
  for(const o of[...gl.scene.children]){let u=null;o.traverse(q=>{if(q.userData.g)u=q.userData});if(!u)continue;o.traverse(q=>{if(q.isMesh){const G=q.geometry;if(!G.attributes.uv2&&G.attributes.uv)G.setAttribute('uv2',G.attributes.uv);   // peça lisa: o único UV é o da luz
      q.material=material(u.a,u.m,X);if(u.m==='fosco'||u.m==='vidro_box')q.renderOrder=2}});
    if(u.g!=='fixo'){const g=PEC[u.g]=PEC[u.g]||new T.Group();g.userData.bl=1;g.add(o)}else(u.m==='teto'||u.m==='led'||u.m==='aro'?teto:u.m==='led_q'?led:fixo).add(o);
    if(u.m==='espelho'){fixo.remove(o);const b=new T.Box3().setFromObject(o),w=b.max.x-b.min.x,h=b.max.y-b.min.y,e=new T.Reflector(new T.PlaneGeometry(w-.012,h-.012),{textureWidth:768,textureHeight:1280,clipBias:.003,color:0x7f7f7f,encoding:T.sRGBEncoding});e.position.set((b.min.x+b.max.x)/2,(b.min.y+b.max.y)/2,b.max.z+.001);e.material.toneMapped=false;fixo.add(e)}}
  S.add(fixo);pronto=true;monta();ver(vista,true);$('espera').remove();NR()})().catch(falha);
