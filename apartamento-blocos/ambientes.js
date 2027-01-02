/* Medidas em cm. Para mudar um móvel, altere b:[x1,y1,x2,y2] (planta) e z:[de,até] (altura). */
const G=(n,x,y,w,h,k,o)=>({t:'gaveta',n,x,y,w,h,k,...o}),P=(n,x,y,w,h,k,lado='e',o)=>({t:'porta',n,x,y,w,h,k,lado,...o}),BA=(n,x,y,w,h,k,o)=>({t:'cima',n,x,y,w,h,k,...o});
const PL=10,BH=87,TP=90;            // rodapé, topo do gabinete, topo da pedra
const A0=145,A1=213,A2=249;         // armário de cima: início, divisa do maleiro, topo (1 cm de ajuste no teto)
const rodape=(l,x1,y1,x2,y2)=>W(LADO[l],x1,y1,x2,y2,0,PL,C.puxa);
function pedraFuro(l,x1,y1,x2,y2,a,b,c,d){for(const r of[[x1,y1,x2,b],[x1,d,x2,y2],[x1,b,a,d],[c,b,x2,d]])if(r[2]>r[0]&&r[3]>r[1])W(LADO[l],...r,BH,TP,C.pedra)}
function cuba(l,x1,y1,x2,y2,f,m){W(LADO[l],x1,y1,x2,y2,f,f+1,m);for(const r of[[x1-1,y1,x1+.3,y2],[x2-.3,y1,x2+1,y2],[x1,y1-1,x2,y1+.3],[x1,y2-.3,x2,y2+1]])W(LADO[l],...r,f,TP+.4,m)}
// aparelho que liga com clique; 'desenha' e 'efeito' usam as coordenadas da planta
function aparelho(l,n,uso,b,z,fs){modulo(LADO[l],{n,dir:'n',b,z,vazio:1,uso,f:fs.map(f=>({t:'liga',x:0,y:0,w:b[2]-b[0],h:z[1]-z[0],n:f.n,...f.efeito,desenha(v){v.position.set(-b[0],-z[0],-b[1]);f.desenha(v)}}))})}
function torneira(l,x,y,dz,n,fundo,z=TP,h=28){const a=Math.min(y,y+dz),b=Math.max(y,y+dz);aparelho(l,n,'Clique para abrir e fechar a água.',[x-2,a-1.5,x+2,b+1.5],[z,z+h+1],[{n:'Água',efeito:agua(LADO[l],x,y+dz,z+h-4.5,fundo),
  desenha(v){Y(v,2.4,h,x,z,y,C.inox);W(v,x-1,a,x+1,b,z+h-1,z+h+1,C.inox);Y(v,2,4,x,z+h-4.5,y+dz,C.inox);W(v,x+1,y-.7,x+6,y+.7,z+4,z+5.4,C.inox)}}])}

const AMB={
cozinha:{cores:{wood:0x938b87,claro:0x938b87,alca:0xc4c1bc,pedra:()=>pedraPreta()},   // fendi da foto de referência: portas, gavetas e painéis; puxador em alumínio
 dica:'Clique em qualquer porta ou gaveta para abrir. Arraste para girar. Em Opções dá para comparar as versões.',centro:[145,115,90],
 opcoes:[{id:'lava',n:'Lava e seca',vista:'janela',v:[['chao','No chão','No chão sobra a bancada embaixo da janela: mais 70 × 100 cm de apoio ao lado da pia.'],['alta','Elevada','Base de 40 cm com gavetão para roupa suja. A porta fica na altura da cintura, mas some parte da bancada e a máquina cobre uns 15 cm da parte de baixo da janela.']]},
  {id:'pia',n:'Na mureta',vista:'pia',v:[['gavetao','Gavetões','Três gavetões de 60 cm para panelas, potes e pratos.'],['louca','Lava-louças','Nicho para lava-louças de 8 serviços (referência: 55 × 60,4 × 52,3 cm). Os gavetões saem.']]}],
 caminho:()=>[[240,97,100,'1 · geladeira'],[110,165,96,'2 · pia'],[147,60,96,'3 · fogão']],
 vistas:[['geral','Cozinha toda',[226,322,190],[132,80,112],'',66],['dentro','Por dentro',[226,262,150],[118,60,105],'',74],['parede','Parede principal',[155,262,130],[150,40,122],'s',62],['janela','Janela e lavanderia',[252,140,165],[30,116,95],'',72],['pia','Mureta',[150,18,165],[135,190,62],'n',66],['cima','De cima',[146,118,410],[146,117,0],'',50]],
 cotas:c=>{const q=(x,y,t)=>[[x,76,94],[y,76,94],t],r=[q(29,72,'43'),q(72,117,'45'),q(117,177,'60'),q(177,197,'20'),[[200,98,94],[280,98,94],'nicho 80'],
   [[150,72,2],[150,158,2],'passagem 86'],[[82,218,112],[200,218,112],'pia 120'],[[200,222,2],[280,222,2],'entrada 80'],[[10,104,c.lava==='alta'?130:94],[10,160,c.lava==='alta'?130:94],'máquina 60'],[[198,72,0],[198,72,90],'90'],[[198,50,90],[198,50,145],'55'],[[198,50,145],[198,50,249],'104']];return r},
 monta(c){
  // casca: paredes, shafts, janela, mureta, piso
  W(root,10,10,280,222,-2,0,C.piso);for(let x=70;x<280;x+=60)W(root,x,10,x+.5,222,0,.1,C.linha);for(let y=70;y<222;y+=60)W(root,10,y,280,y+.5,0,.1,C.linha);W(root,0,222,290,420,-2,0,C.lam);
  parede([0,1],[[0,0,290,10,0,HT]]);parede([-1,0],[[280,0,290,222,0,HT]]);
  parede([1,0],[[0,10,10,98,0,HT],[0,98,10,198,0,110],[0,98,10,198,220,HT],[0,198,10,225,0,HT],[10,10,29,65,0,HT],[3,98,6,198,110,196,C.fosco],[2,98,8,101,110,220,C.alu],[2,195,8,198,110,220,C.alu],[2,146,8,150,110,196,C.alu],[2,98,8,198,110,113,C.alu],...[197,202,207,212,217].map(z=>[2,98,8,198,z,z+2,C.alu])]);
  parede([0,-1],[[10,198,80,225,0,HT]]);
 this.moveis(c)},
 moveis(c){
  W(LADO.s,80,215,200,225,0,108,C.mureta);W(LADO.s,80,212,206,236,108,111,C.pedra);

  /* parede principal, da esquerda para a direita */
  const F0=117,F1=F0+60;
  rodape('n',29,10,72,54);rodape('n',72,10,197,64);
  modulo(root,{n:'Embaixo do tanque',dir:'n',b:[29,10,72,60],z:[PL,BH],uso:'Produtos de limpeza e balde. O sifão e o registro ficam acessíveis.',semTopo:1,f:[P('Porta esquerda',0,0,21.5,77,'garrafa','e',{ang:1.35}),P('Porta direita',21.5,0,21.5,77,null,'d',{ang:1.35})]});
  modulo(root,{n:'Gaveteiro',dir:'n',b:[72,10,117,70],z:[PL,BH],uso:'Talheres em cima, utensílios no meio, panos e potes embaixo.',f:[G('Talheres',0,62,45,15,'talher'),G('Utensílios',0,43,45,19,'pote'),G('Potes',0,0,45,43,'pote',{bh:24})]});
  modulo(root,{n:'Forno e cooktop',dir:'n',b:[F0,10,F1,70],z:[PL,BH],casco:C.preto,uso:'Forno de embutir embaixo do cooktop de 4 bocas. Confira o nicho no manual do modelo.',prat:[38],f:[{t:'baixo',n:'Forno',x:0,y:14,w:60,h:59,m:C.preto,visor:1,pm:C.inox},G('Assadeiras',0,0,60,14,null,{bh:8})]});
  modulo(root,{n:'Porta-temperos',dir:'n',b:[177,10,197,70],z:[PL,BH],uso:'Gaveta vertical: óleo, azeite e temperos ao lado do fogo. Também afasta o cooktop da geladeira.',f:[G('Temperos e óleos',0,0,20,77,'garrafa',{bh:9,niveis:[38]})]});
  W(LADO.n,197,10,200,80,0,A2,C.wood);                                    // painel entre cooktop e geladeira
  pedraFuro('n',29,10,72,62,34,18,67,54);cuba('n',34,18,67,54,64,C.branco);torneira('n',50,14,12,'Torneira do tanque',65);
  W(LADO.n,72,10,197,72,BH,TP,C.pedra);
  W(LADO.n,72,10,197,11,TP,A0,C.branco);
  aparelho('n','Cooktop 4 bocas','Clique em uma boca para acender ou apagar.',[F0+1,17,F1-1,66],[TP,TP+4],[['de trás, esquerda',16,30],['da frente, esquerda',16,53],['de trás, direita',44,30],['da frente, direita',44,53]].map(([n,dx,y],i)=>{const x=F0+dx;return{n:'Boca '+n,efeito:fogo(LADO.n,x,y,TP+2.4),
   desenha(v){const e=dx<30,t=y<40;W(v,e?F0+1:F0+30,t?17:41.5,e?F0+30:F1-1,t?41.5:66,TP,TP+1,C.preto);Y(v,11,2,x,TP+1,y,C.puxa);W(v,x-9,y-.6,x+9,y+.6,TP+3,TP+4,C.puxa);W(v,x-.6,y-9,x+.6,y+9,TP+3,TP+4,C.puxa);Y(v,3,2,F0+21+i*6,TP+1,63.5,C.inox)}}}));

  const cima=(n,x1,x2,uso,f,o)=>modulo(root,{n,dir:'n',b:[x1,10,x2,48],z:[A0,A2],m:C.claro,uso,f,...o}),t=A1-A0,m=A2-A1;
  cima('Aéreo da lavanderia',29,62,'Sabão, amaciante e cabides, em cima do tanque. No maleiro, o que você quase não usa.',[P('Porta',0,0,33,t,'garrafa','d',{baixo:1,extraK:[['pote',34]]}),BA('Maleiro',0,t,33,m,'pote')],{prat:[32,t]});
  {const a=62,w=55;cima('Micro-ondas e despensa',a,a+w,'Nicho de 52 × 32 cm com micro-ondas de 20 L, mantimentos em cima e maleiro até o teto.',[{t:'porta',n:'Micro-ondas',x:MO.x,y:MO.y,w:MO.p,h:MO.h,lado:'e',ang:1.5,desenha:portaMicro},P('Porta esquerda',0,35,w/2,t-35,'pote'),P('Porta direita',w/2,35,w/2,t-35,'pote','d',{ang:1.5}),BA('Maleiro',0,t,w,m,'pote')],{prat:[33.5,t],extra:microondas})}
  modulo(root,{n:'Coifa e armário',dir:'n',b:[F0,10,F1,48],z:[172,A2],m:C.claro,uso:'Depurador de 60 cm, a 70 cm do cooktop. Confira se a tomada alta alcança. Pratos e copos em cima.',prat:[41],f:[P('Esquerda',0,0,30,41,'prato','e',{baixo:1}),P('Direita',30,0,30,41,'copo','d',{baixo:1}),BA('Maleiro',0,41,60,m,'pote')]});
  W(LADO.n,F0,11,F1,58,160,171.5,C.inox);W(LADO.n,F0+2,13,F1-2,56,159.4,160,C.puxa);
  cima('Aéreo estreito',177,197,'Copos, xícaras e café.',[P('Porta',0,0,20,t,'copo','e',{baixo:1,extraK:[['copo',24],['copo',46]]}),BA('Maleiro',0,t,20,m,'copo')],{prat:[22.5,44.5,t]});

  const g=modulo(root,{n:'Geladeira',dir:'n',b:[209,20,271,95.5],z:[2,187],casco:C.dentro,esp:4,med:'62 × 185 × 75,5',uso:'Modelo padrão de 400 L em um nicho de 80 × 197 cm, com 9 cm de cada lado e 10 cm atrás e em cima.',prat:[45,75,118],f:[{t:'porta',n:'Refrigerador',x:0,y:0,w:62,h:122,lado:'d',m:C.inox,esp:6,topo:1,alto:34,k:'pote',extraK:[['garrafa',47],['pote',77]]},{t:'porta',n:'Freezer',x:0,y:122,w:62,h:63,lado:'d',m:C.inox,esp:6,baixo:1,alto:26,k:'pote'}]});
  modulo(root,{n:'Em cima da geladeira',dir:'n',b:[200,10,280,70],z:[199,A2],m:C.claro,uso:'Armário fundo até o teto: panelas grandes, caixas e eletros. Precisa de grelha para o ar quente sair.',f:[P('Esquerda',0,0,40,50,'panela','e',{baixo:1}),P('Direita',40,0,40,50,'pote','d',{baixo:1})]});

  /* parede da janela */
  modulo(root,{n:'Vassouras e rodos',dir:'w',b:[10,66,29,97.5],z:[0,A2],uso:'Coluna do chão ao teto no canto que ficaria vazio entre a parede e a janela.',prat:[168,207],f:[P('Vassouras',0,PL,31.5,160,'vassoura','d',{alto:30,extraK:[]}),P('Alto',0,170,31.5,79,'pote','d',{baixo:1})]});
  const alta=c.lava==='alta',z=alta?40:0;
  if(alta)modulo(root,{n:'Base da máquina',dir:'w',b:[10,99,74,160],z:[0,40],uso:'Gavetão para roupa suja. A base precisa ser reforçada: a máquina pesa cerca de 75 kg vazia e vibra.',f:[G('Roupa suja',0,5,61,34,'roupa',{bh:24})]});
  modulo(root,{n:'Lava e seca',dir:'w',b:[14,99.5,74,159.5],z:[z+.5,z+85.5],med:'60 × 85 × 60',casco:C.branco,uso:alta?'Abertura frontal, com a porta na altura da cintura.':'Abertura frontal, embaixo da bancada da janela.',
   extra(g,w,h,d){const a=new T.Mesh(new T.CylinderGeometry(20,20,3,32),C.puxa);a.rotation.x=Math.PI/2;a.position.set(w/2,38,d-.6);g.add(a);B(g,w,h,1,0,0,d-2,C.branco);B(g,w-4,10,.6,2,h-13,d-1,C.dentro);B(g,16,5,.6,w-22,h-10.5,d-.6,C.puxa)},
   f:[{t:'vigia',n:'Porta da máquina',x:w0(60,46),y:15,w:46,h:46}]});
  if(alta)W(LADO.w,10,99,76,160.5,126,128,C.wood);
  W(LADO.w,10,alta?161:98,80,198,BH,TP,C.pedra);
  modulo(root,{n:'Em cima da janela',dir:'w',b:[10,98,40,198],z:[222,A2],m:C.claro,uso:'Maleiro raso. Não cobre a veneziana, que é a ventilação da cozinha.',f:[BA('Esquerda',0,0,50,27,'pote'),BA('Direita',50,0,50,27,'pote')]});

  /* pia e mureta */
  rodape('s',80,166,200,215);
  modulo(root,{n:'Canto atrás da pia',dir:'s',b:[10,162,80,198],z:[PL,BH],uso:'Aproveita o canto cego. O acesso é por dentro do armário ao lado: bom para panela grande e garrafão.',semLado:1,f:[]});
  modulo(root,{n:'Embaixo da pia',dir:'s',b:[80,160,140,215],z:[PL,BH],uso:'Lixeira embutida dupla de um lado. Do outro, porta que dá acesso ao canto atrás da pia.',semLado:1,semTopo:1,f:[G('Lixeira',0,0,30,77,'lixo',{bh:12}),P('Acesso ao canto',30,0,30,77,null,'d')]});
  if(c.pia==='louca'){
   modulo(root,{n:'Lava-louças',dir:'s',b:[140,160,200,215],z:[PL,BH],med:'nicho 57 × 63 × 55',uso:'Divide a água e o esgoto com a pia. O nicho é justo na profundidade, então o modelo tem de ser escolhido antes da marcenaria.',prat:[12.5],extra(g,w,h,d){B(g,54,1,d-10,3,16,3,C.inox);B(g,54,1,d-10,3,42,3,C.inox);const r=guarda(g,'prato',50,18,d-10);r.position.set(5,17.5,3);const q=guarda(g,'copo',50,14,d-10);q.position.set(5,43.5,3)},
    f:[{t:'baixo',n:'Lava-louças',x:0,y:14,w:60,h:63,m:C.inox},G('Gaveta rasa',0,0,60,14,'talher',{bh:8})]});
  }else modulo(root,{n:'Gavetões',dir:'s',b:[140,160,200,215],z:[PL,BH],uso:'Gavetão aproveita mais que porta: você vê tudo de cima, sem agachar.',f:[G('Panos e tampas',0,57,60,20,'pote'),G('Pratos e potes',0,29,60,28,'prato'),G('Panelas',0,0,60,29,'panela')]});
  pedraFuro('s',80,158,202,215,86,166,134,206);cuba('s',86,166,134,206,72,C.inox);torneira('s',110,210,-17,'Torneira da pia',73)
 }},

quarto:{dica:'Clique no projetor, acima da cama, para ligar e desligar. Os móveis do quarto ainda são provisórios.',centro:[440,135,80],
 vistas:[['geral','Quarto todo',[440,560,330],[440,120,70]],['dentro','Por dentro',[352,262,162],[500,90,80],'',72],['armario','Guarda-roupa',[700,130,190],[320,95,115]],['tela','Da cama',[473,48,112],[480,255,138],'',74],['cima','De cima',[441,148,620],[441,147,0]]],
 cotas:()=>[[[290,262,2],[590,262,2],'300'],[[586,10,2],[586,255,2],'245'],[[345,175,2],[404,175,2],'59'],[[300,290,2],[370,290,2],'porta 70'],[[480,32,190],[480,254,190],'222 até a parede'],[[390,254,92],[570,254,92],'imagem 180'],[[520,14,0],[520,14,178],'178']],
 monta(c){
  W(root,290,10,590,255,-2,0,C.lam);W(root,290,255,380,295,-2,0,C.lam);
  parede([0,1],[[280,0,600,10,0,HT]]);parede([1,0],[[280,10,290,294,0,HT]]);parede([0,-1],[[380,255,600,265,0,HT],[370,265,380,294,0,HT],[290,285,300,294,0,HT],[300,285,370,294,211,HT]]);
  parede([-1,0],[[590,10,600,100,0,HT],[590,100,600,220,0,105],[590,100,600,220,215,HT],[590,220,600,265,0,HT],[594,100,596,220,105,215,C.fosco],[592,158,598,162,105,215,C.alu],[592,100,598,220,105,108,C.alu]]);
  this.moveis(true)},
 moveis(on){
  modulo(root,{n:'Projetor',dir:'n',b:[460,10,500,38],z:[178,181],vazio:1,med:'base 40 × 28',uso:'Prateleira acima da cabeceira, apontada para a parede em frente à cama. Imagem de uns 180 cm de largura. Precisa de uma tomada ali em cima.',f:[{t:'liga',n:'Imagem',x:0,y:0,w:40,h:14,on,alvo:projeta([480,32,187],[480,148],180,255),
   desenha(v){v.position.set(0,0,0);B(v,40,3,28,0,0,0,C.wood);B(v,14,11,14,13,3.5,5,C.branco);B(v,10,7,1,15,5.5,19,C.preto);Y(v,5,1.2,20,9,20,C.vidro).rotation.x=Math.PI/2}}]});
  modulo(root,{n:'Guarda-roupa até o teto',dir:'w',b:[290,12,345,172],z:[0,A2],m:C.claro,uso:'Provisório: 4 portas, 2 gavetões e maleiro.',prat:[48,A1],f:[G('Gavetão esquerdo',0,8,80,40,'roupa',{bh:26}),G('Gavetão direito',80,8,80,40,'roupa',{bh:26}),...[0,1,2,3].map(i=>P('Porta '+(i+1),i*40,48,40,A1-48,'roupa',i%2?'d':'e',{alto:40,ang:1.55})),BA('Maleiro esquerdo',0,A1,80,A2-A1,'roupa'),BA('Maleiro direito',80,A1,80,A2-A1,'roupa')]});
  modulo(root,{n:'Cama com baú',dir:'n',b:[404,14,542,202],z:[0,32],uso:'Provisório: casal padrão, 138 × 188 cm.',f:[G('Gavetão esquerdo',0,2,69,29,'roupa',{curso:40,bh:20}),G('Gavetão direito',69,2,69,29,'roupa',{curso:40,bh:20})]});
  W(root,404,14,542,202,32,55,C.branco);W(root,403,80,543,203,40,57,C.tecido);W(root,410,20,470,55,55,66,C.claro);W(root,476,20,536,55,55,66,C.claro);W(root,404,10,590,14,0,110,C.wood);
  for(const x of[545])modulo(root,{n:'Mesa de cabeceira',dir:'n',b:[x,14,x+44,52],z:[28,58],uso:'Provisório, suspensa.',f:[G('Gaveta',0,1,44,28,'pote',{bh:12})]});
 }}};
/* banheiro: louças, chuveiro e ralos ficam onde a construtora deixou */
AMB.banheiro={dica:'Clique no espelho (LED), na torneira, no chuveiro, na tampa e na descarga do vaso, na porta e no box.',centro:[490,325,90],fim:{n:385,w:516},
 opcoes:[{id:'par',n:'Parede e piso',v:[['cinza','Cinza, como na foto','Porcelanato cinza de 60 × 120 no lugar do revestimento da construtora. É uma reforma à parte.'],['obra','Da construtora','Mantém o azulejo claro e o piso que já vêm no apartamento.']]},{id:'box',n:'Box do chuveiro',vista:'box',v:[['correr','De correr','Vidro de 8 mm com uma folha fixa e outra que corre. Fecha tudo, mas a passagem fica em 48 cm.'],['fixo','Vidro fixo','Só uma folha de 48 cm, sem porta. A entrada fica com 52 cm e é mais fácil de limpar, mas pode espirrar água para fora.']]}],
 vistas:[['geral','Banheiro todo',[478,690,365],[488,318,112],'s'],['dentro','Da porta',[398,362,160],[530,300,92],'',82],['pia','Pia e espelho',[446,383,150],[427,266,116],'',82],['vaso','Torre e espelho',[432,381,150],[490,268,128],'',84],['privada','Vaso',[452,372,150],[491,308,38],'',52],['box','Box',[402,345,165],[560,338,100],'',70],['cima','De cima',[490,326,470],[490,325,0]]],
 cotas:c=>[[[390,382,2],[590,382,2],'200'],[[586,285,2],[586,385,2],'100'],[[453,268,2],[453,385,2],'120'],[[520,345,2],[590,345,2],'box 70'],[[391,314,70],[453,314,70],'bancada 62'],[[454,287,208],[514,287,208],'torre 60'],[[516,287,96],[516,287,206],'110'],[[393,272,201],[451,272,201],'espelho 58'],[[491,332,40],[491,385,40],'53 livres'],c.box==='fixo'?[[518,333,100],[518,385,100],'entrada 52']:[[518,337,100],[518,385,100],'passagem 48']],
 monta(c){
  W(root,390,265,590,385,-2,0,C.piso);for(const x of[450,510,570])W(root,x,265,x+.5,385,0,.1,C.linha);W(root,390,325,590,325.5,0,.1,C.linha);W(root,300,294,390,385,-2,0,C.lam);const z=c.par==='obra'?C.azulejo:C.cimento;if(c.par!=='obra')W(root,390,265,590,385,.1,.2,z);
  parede([0,1],[[380,255,600,265,0,HT,z],[520,265,590,285,0,HT,z]]);parede([0,-1],[[380,385,600,395,0,HT,z]]);
  parede([1,0],[[380,265,390,314,0,HT,z],[380,375,390,385,0,HT,z],[380,314,390,375,211,HT,z]]);
  parede([-1,0],[[590,265,600,294,0,HT,z],[590,375,600,385,0,HT,z],[590,294,600,375,0,150,z],[590,294,600,375,220,HT,z],[593,294,596,375,150,220,C.fosco],[592,294,598,297,150,220,C.alu],[592,372,598,375,150,220,C.alu],[592,294,598,375,150,153,C.alu],[592,294,598,375,217,220,C.alu],[592,294,598,375,172,175,C.alu]]);
  this.moveis(c);
  modulo(root,{n:'Porta do banheiro',dir:'w',b:[386,314,390,375],z:[0,209],vazio:1,med:'61 × 209',uso:'A da construtora. Abre para dentro e encosta na parede, sem bater na pia nem no vaso.',f:[{t:'porta',n:'Porta',x:0,y:0,w:61,h:209,lado:'e',ang:1.5,m:C.porta,esp:3.5,pm:C.inox,alto:12}]})},
 moveis(c={}){
  /* bancada e prateleira grossas em pedra preta, cuba de apoio e frontão, como na foto que ele mandou */
  const MB=C.marmore;
  modulo(root,{n:'Bancada de pedra',dir:'n',b:[391,265,453,312],z:[28,78],vazio:1,med:'62 × 46, duas peças de 16 e 14 de altura',uso:'Em cima, a cuba de apoio. Embaixo, uma prateleira grossa para toalhas. O cano passa por dentro das duas peças.',f:[]});
  W(root,391,265,453,312,62,78,MB);W(root,391,265,453,308,28,42,MB);W(root,391,265,453,267,78,88,MB);Y(root,5,20,422,42,272,C.branco);Y(root,5,28,422,0,272,C.branco);
  for(const r of[[398,277,446,279],[398,306,446,308],[398,279,400,306],[444,279,446,306]])W(root,...r,78,90,C.branco);W(root,400,279,444,306,78,79.5,C.branco);Y(root,5,.4,422,79.5,293,C.inox);
  for(const[x,q]of[[402,C.tecido],[413.5,C.branco]]){const o=Y(root,11,30,x,32.5,287,q);o.rotation.x=Math.PI/2}
  torneira('n',422,271.5,16,'Torneira do banheiro',80,78,26);
  const led=new T.Group();LADO.n.add(led);clarao(led,393,451,98,198,265.9,30,1);clarao(led,393,451,61,61.6,265.8,17,.8);clarao(led,457.2,457.8,99,203,265.8,11,.85);
  W(led,456,265.9,456.8,267,98,204,new T.MeshBasicMaterial({color:0xfff0d2}));
  aparelho('n','Espelho com LED','Espelho de 58 × 100 afastado 3 cm da parede, com fita de LED atrás. A fita segue na torre e embaixo da bancada. Clique no espelho para apagar e acender.',[393,265,451,270],[98,198],[{n:'LED',efeito:{alvo:led,on:true},desenha(v){W(v,393,268,451,269,98,198,C.rodape);W(v,394,269,450,269.4,99,197,C.espelho);W(v,400,265,444,268,108,188,C.puxa)}}]);
  modulo(root,{n:'Torre de nichos',dir:'n',b:[454,265,514,285],z:[96,206],vazio:1,med:'60 × 110 × 20',uso:'Pedra de 2 cm, com 3 nichos abertos e tomada. Fica 20 cm acima da caixa do vaso, para não atrapalhar a descarga.',f:[]});
  for(const x of[454,512])W(root,x,265,x+2,285,96,206,MB);for(const z of[96,132,168,204])W(root,456,265,512,285,z,z+2,MB);
  W(root,496,265.3,507,266.2,147,153,C.branco);for(const[x,q]of[[467,C.tecido],[479,C.branco]]){const o=Y(root,11,17,x,139.5-8.5,275,q);o.rotation.x=Math.PI/2;o.position.y=139.6}Y(root,7,14,464,170,275,C.areia);Y(root,8,9,474,170,275,C.branco);Y(root,8,11,498,98,275,C.branco);
  const ag=new T.Group(),DE=descarga(ag,18,45,36,44,38);
  modulo(root,{n:'Vaso sanitário',dir:'n',b:[473,265,509,332],z:[0,76],vazio:1,med:'36 × 76 × 67',uso:'O da construtora, no mesmo lugar. Clique na tampa para levantar e no botão de cima para dar descarga.',f:[{t:'liga',n:'Descarga',x:0,y:0,w:5,h:2,...DE,desenha(v){v.position.set(0,0,0);Y(v,5,1.6,18,75.8,8,C.inox)}},{t:'tampa',n:'Tampa',aoFechar(){DE.V.coco&&repoe(DE.V)},x:0,y:0,w:36,h:38,desenha(v){v.position.set(18,38.6,22.5);const t=Y(v,37,2.6,0,0,22.5,C.branco);t.scale.z=45;B(v,14,2.6,3,-7,0,-1,C.branco)}}],extra(g){B(g,34,40,17,1,36,0,C.branco);B(g,22,36,16,7,0,8,C.branco);g.add(ag);Object.assign(DE.V,bacia(g,18,45,36,44,38));DE.V.coco.userData={x:18,z:45}}});
  W(root,517,285,520,385,0,2,C.marmore);
  aparelho('n','Chuveiro','Clique no chuveiro ou no registro para abrir e fechar a água.',[547,285,563,305],[108,210],[{n:'Água',efeito:chuva(LADO.n,555,298,202.5,.4),desenha(v){B(v,14,7,14,548,203,291,C.branco);B(v,3,3,8,553.5,206,285,C.branco);for(const z of[110,195])Y(v,5,3,555,z,287,C.inox)}}]);W(root,556,328,568,340,0,.3,C.alu);
  /* box */
  const fx=c.box==='fixo';
  modulo(root,{n:'Box de vidro',dir:'w',b:[516,285,520,385],z:[2,192],vazio:1,med:fx?'48 × 190':'100 × 190',uso:'Vidro temperado de 8 mm. Meça o vão depois do azulejo pronto, em cima e embaixo.',f:fx?[]:[{t:'corre',n:'Porta de correr',x:0,y:0,w:52,h:188,m:C.box,curso:48,z:2.4}],
   extra(g){B(g,fx?48:50,188,.8,fx?52:50,0,.6,C.box);B(g,fx?48:100,2,4,fx?52:0,188,0,C.alu);if(!fx)B(g,100,1,4,0,0,0,C.alu)}});
  for(const z of[95,122])W(root,566,361,590,385,z,z+2,C.marmore);                                                  // prateleiras de canto em pedra, abaixo da janela
  /* acessórios: toalheiro na parede sul, papeleira e lixeira entre a pia e o vaso */
  W(LADO.s,456,377,513,379,150,152,C.inox);for(const x of[457,510])W(LADO.s,x,378,x+2,385,150,152,C.inox);W(LADO.s,464,375.5,504,380.5,98,152.6,C.tecido);
  W(root,457,265,469,267,68,70,C.inox);{const r=Y(root,10,10,463,62,272,C.branco);r.rotation.z=Math.PI/2}W(root,456,272,469,296,0,28,C.alu)}};
function w0(t,w){return(t-w)/2}

/* sala: por enquanto só o banco com sapateira, na parede da porta, do lado da maçaneta, fora do giro da porta */
AMB.sala={moveis(){
  modulo(root,{n:'Banco com sapateira',dir:'w',b:[10,418,48,538],z:[0,41],med:'120 × 46 × 38',uso:'Sente para calçar ou tirar. Embaixo, aberto, os sapatos do dia, para arejar; nas gavetas, os outros. Cabem uns 9 pares.',prat:[17.5],f:[G('Gaveta perto da porta',0,19,60,22,'sapato',{bh:12}),G('Outra gaveta',60,19,60,22,'sapato',{bh:12})],
   extra(g){B(g,120,5,38,0,41,0,C.tecido);guarda(g,'sapato',117,15,34).position.set(1.5,1.6,2)}});
  modulo(root,{n:'Porta de entrada',dir:'w',b:[6,544,10,624],z:[0,211],vazio:1,med:'80 × 211',uso:'Abre para dentro e encosta na parede do canto, sem passar pelo banco.',f:[{t:'porta',n:'Porta',x:0,y:0,w:80,h:211,lado:'e',ang:1.55,m:C.porta,esp:3.5,pm:C.inox,alto:12}]})}};

/* projeto inteiro: casca do 403 + os mesmos móveis das páginas de cozinha e quarto */
AMB.geral={dica:'O projeto inteiro. Arraste para girar, role para chegar perto e clique nas portas e gavetas.',centro:[300,322,60],sombra:4.8,esc:2,
 opcoes:AMB.cozinha.opcoes.map(o=>({...o,vista:'cozinha'})),caminho:AMB.cozinha.caminho,
 vistas:[['geral','Projeto todo',[300,735,1010],[300,332,75]],['cozinha','Cozinha',[215,345,275],[135,95,85],'',62],['sala','Sala',[190,790,560],[150,420,30],'',56],['entrada','Sapateira',[262,425,165],[22,520,52],'',66],['quarto1','Quarto 1',[430,300,560],[440,128,30],'',50],['banho','Banheiro',[488,420,560],[489,322,40],'',40],['quarto2','Quarto 2',[440,760,520],[440,505,20],'',50],['cima','De cima',[300,324,1330],[300,323,0]]],
 cotas:()=>[[[14,420,3],[278,420,3],'270'],[[240,226,3],[240,634,3],'410'],[[12,140,3],[278,140,3],'270'],[[292,240,3],[588,240,3],'300'],[[574,12,3],[574,254,3],'245'],[[392,372,3],[588,372,3],'200'],[[292,600,3],[588,600,3],'300'],[[310,397,3],[310,634,3],'240'],[[52,418,50],[52,538,50],'banco 120']],
 monta(c){
  W(root,5,5,595,640,-3,-.1,C.lam);W(root,10,10,280,222,-.1,.1,C.piso);W(root,390,265,590,385,-.1,.1,C.piso);
  for(let x=70;x<280;x+=60)W(root,x,10,x+.5,222,.1,.2,C.linha);for(let y=70;y<222;y+=60)W(root,10,y,280,y+.5,.1,.2,C.linha);
  const jan=(x,y1,y2,a,b)=>[[x+3,y1,x+6,y2,a,b,C.fosco],[x+2,y1,x+8,y1+3,a,b,C.alu],[x+2,y2-3,x+8,y2,a,b,C.alu],[x+2,(y1+y2)/2-2,x+8,(y1+y2)/2+2,a,b,C.alu],[x+2,y1,x+8,y2,a,a+3,C.alu],[x+2,y1,x+8,y2,b-3,b,C.alu]],
   vao=(x,y1,y2,a,b)=>[[x,y1,x+10,y2,0,a],[x,y1,x+10,y2,b,HT],...jan(x,y1,y2,a,b)];
  parede([0,1],[[0,0,600,10,0,HT]]);parede([0,-1],[[0,635,600,645,0,HT]]);
  parede([1,0],[[0,10,10,98,0,HT],...vao(0,98,198,110,220),[0,198,10,230,0,HT],...vao(0,230,320,8,220),[0,320,10,544,0,HT],[0,544,10,624,211,HT],[0,624,10,635,0,HT],[10,10,29,65,0,HT],[10,198,80,225,0,HT]]);
  parede([-1,0],[[590,10,600,100,0,HT],...vao(590,100,220,105,215),[590,220,600,294,0,HT],...vao(590,294,375,150,220),[590,375,600,455,0,HT],...vao(590,455,574,105,215),[590,574,600,635,0,HT]]);
  for(const r of[[280,10,290,294],[290,285,300,294],[370,285,380,294],[380,255,590,265],[380,265,390,314],[380,375,390,385],[370,385,590,395],[290,385,300,395],[280,385,290,635],[520,265,590,285]])W(root,...r,0,HT,C.parede);
  for(const r of[[300,285,370,294],[300,385,370,395],[380,314,390,375]])W(root,...r,211,HT,C.parede);
  for(const[x,y,a,b]of[[300,219,4,66],[300,395,4,66]])W(root,x,y,x+a,y+b,0,209,C.porta);W(root,390,371,446,375,0,209,C.porta);   // portas internas abertas
  const orig={...C};pinta(AMB.cozinha.cores);AMB.cozinha.moveis(c);for(const q of[[390,265,520,265.3,0,HT],[520,285,590,285.3,0,HT],[519.7,265,520,285,0,HT],[390,384.7,590,385,0,HT],[390,265,390.3,314,0,HT],[390,375,390.3,385,0,HT],[390,314,390.3,375,211,HT],[589.7,285,590,294,0,HT],[589.7,375,590,385,0,HT],[589.7,294,590,375,0,150],[589.7,294,590,375,220,HT],[390.3,265.3,589.7,384.7,.1,.2]])W(root,...q,C.cimento);AMB.banheiro.moveis();Object.assign(C,orig);AMB.quarto.moveis();AMB.sala.moveis()}};
