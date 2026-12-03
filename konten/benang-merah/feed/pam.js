/* ---- Pam: pemasar & admin media sosial, painterly. Sama kanvas kepala dengan utas2/sulam (340 lebar) ---- */
const PT=['#5BA8A6','#4E9896','#6CB8B4','#468B89'],PH=['#55534F','#3E3C39','#67645F'],PC=['#2E2E33','#26262B','#38383E'];
const PCOL={turq:'#5BA8A6',turq2:'#468B89',char:'#2E2E33',hair:'#4A4844',beige:'#D8CFC0',orange:'#E0803E',bag:'#B5603A'};
function pam(g,e){const keep=P;P=g;
  // blazer shoulders + lapels + turtleneck
  paint('M54 432C52 350 100 308 170 308C240 308 288 350 286 432Z',PCOL.turq,PT,90,[6,14],[30,90],0);
  paint('M146 312L170 432L194 312Z',PCOL.char,PC,10,[3,6],[10,30],1.57);
  paint('M142 314L120 360L138 380L118 432H150Z',PCOL.turq2,[],0);paint('M198 314L220 360L202 380L222 432H190Z',PCOL.turq2,[],0);
  for(const [x,y] of [[96,400],[104,408],[250,396]])el('circle',{cx:x,cy:y,r:2.2,fill:'#2F6E6C',opacity:.7});
  paint('M142 270H198V326C186 336 154 336 142 326Z',PCOL.char,PC,14,[3,6],[10,30],0);
  for(let i=0;i<3;i++)el('path',{d:`M144 ${290+i*12}q26 6 52 0`,stroke:'#45454C','stroke-width':2.5,fill:'none'});
  // ears + face
  paint('M42 200a26 30 0 1 0 52 0a26 30 0 1 0 -52 0Z',C.skin,SK,10,[3,6],[8,20]);paint('M246 200a26 30 0 1 0 52 0a26 30 0 1 0 -52 0Z',C.skin,SK,10,[3,6],[8,20]);
  el('path',{d:'M58 194q10 -6 14 6M282 194q-10 -6 -14 6',stroke:'#C98E70','stroke-width':3,fill:'none','stroke-linecap':'round'});
  paint('M78 180C76 104 118 74 170 74C222 74 264 104 262 186C260 252 222 288 170 288C118 288 80 252 78 180Z','#F0D2B4',SK,90,[6,14],[30,80],1.3);
  for(const x of [104,236])el('circle',{cx:x,cy:232,r:26,fill:'#EE8F6A',opacity:.55,filter:'url(#blur)'});
  // curly hair: union of puffs
  let H='';const puff=(x,y,r)=>H+=`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
  for(let a=184;a<=356;a+=14){const t=a*Math.PI/180;puff(170+108*Math.cos(t),156+84*Math.sin(t),30)}
  for(const x of [112,150,190,228])puff(x,96,32);puff(170,80,34);
  for(const [x,y,r] of [[100,134,22],[134,126,22],[172,122,22],[208,126,22],[242,136,20],[80,168,20],[262,170,20]])puff(x,y,r);
  paint(H,PCOL.hair,PH,170,[3,8],[14,40],.6);
  for(const [x,y] of [[104,70],[150,58],[200,60],[240,86],[120,108],[176,100],[226,112],[92,140],[150,130],[200,134]])
    el('path',{d:`M${x} ${y}q10 -9 20 0`,stroke:'#7A7772','stroke-width':3,fill:'none','stroke-linecap':'round',opacity:.7});
  for(const [x,y] of [[96,150],[140,142],[184,140],[228,148]])el('path',{d:`M${x} ${y}q8 8 16 0`,stroke:'#33312E','stroke-width':3,fill:'none','stroke-linecap':'round',opacity:.7});
  // pin benang merah di kerah
  el('circle',{cx:112,cy:378,r:7,fill:C.red});el('path',{d:'M112 384c-6 14 4 22 -4 34',stroke:C.red,'stroke-width':3,fill:'none','stroke-linecap':'round'});
  el('path',{d:'M166 214q-8 14 4 20q10 4 14 -4',fill:'#E58A6E',opacity:.9});
  facePam(e);P=keep;}
function facePam(e){const L=130,R=210,Y=190;
  const eye=(x,y,px=3,py=2,r=17,top=0)=>{el('ellipse',{cx:x,cy:y,rx:r,ry:r*1.08,fill:'#fff',stroke:'#2A1A14','stroke-width':2.4});el('ellipse',{cx:x+px,cy:y+py,rx:8,ry:9,fill:'#1C1A1A'});el('circle',{cx:x+px+3,cy:y+py-4,r:2.6,fill:'#fff'});
    if(top)el('path',{d:`M${x-r-2} ${y-r-2}H${x+r+2}V${y-r+top}Q${x} ${y-r+top+4} ${x-r-2} ${y-r+top}Z`,fill:'#F0D2B4',stroke:'#2A1A14','stroke-width':2.4})};
  const brow=(a=0,b=0)=>L2(`M${L-14} ${Y-30+a}q14 -6 28 -1M${R-14} ${Y-31+b}q14 -5 28 1`,3);
  if(e==='senang'){eye(L,Y,4,2);eye(R,Y,4,2);brow();el('path',{d:'M150 240q20 22 42 0Z',fill:'#9A3324'});el('path',{d:'M160 252q11 6 22 0',fill:'#E07A6A'});}
  if(e==='tenang'){eye(L,Y,-2,3);eye(R,Y,-2,3);brow();L2('M156 246q14 8 28 0',3);}
  if(e==='bosan'){eye(L,Y,6,4,17,16);eye(R,Y,6,4,17,16);L2(`M${L-14} ${Y-26}h28M${R-14} ${Y-26}h28`,3);L2('M158 250h24',3);}
  if(e==='semangat'){eye(L,Y-2,0,-3);eye(R,Y-2,0,-3);brow(-6,-6);el('path',{d:'M146 236q24 34 48 0Z',fill:'#9A3324'});el('path',{d:'M158 254q12 8 24 0',fill:'#E07A6A'});
    for(const [x,y] of [[50,96],[296,90]])el('path',{d:`M${x} ${y-10}l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z`,fill:'#F2C14E'});}
  if(e==='gugup'){eye(L,Y+2,-4,4,16);eye(R,Y+2,-4,4,16);L2(`M${L-14} ${Y-24}q14 -10 28 -4M${R-14} ${Y-28}q14 -4 28 4`,3);L2('M152 250q6 -6 12 0t12 0t12 0',3);
    el('path',{d:'M262 130c4 10 -2 16 -6 10c-2 -4 2 -8 6 -10Z',fill:'#9FD0F0'});}
  if(e==='kaget'){eye(L,Y,0,0,19);eye(R,Y,0,0,19);brow(-10,-10);el('ellipse',{cx:170,cy:248,rx:10,ry:13,fill:'#9A3324'});}}
function pamFull(root,expr='senang'){const keep=P;const G=el('g',{},root);const INK=el('g',{filter:'url(#wob)'});const ink=_ink(INK);
 P=G;el('ellipse',{cx:0,cy:1188,rx:160,ry:16,fill:'#2A1A14',opacity:.16,filter:'url(#blur)'});
 P=el('g',{filter:'url(#rough)'},G);
 // orange sneakers
 for(const [ox,d] of [[-42,-1],[42,1]]){
  paint(`M${ox-22*d} 1112H${ox+20*d}C${ox+42*d} 1130 ${ox+54*d} 1150 ${ox+52*d} 1168H${ox-24*d}C${ox-26*d} 1150 ${ox-24*d} 1126 ${ox-22*d} 1112Z`,PCOL.orange,['#D06A2E','#EA9452'],14,[3,6],[10,30],0);
  el('path',{d:`M${ox-26*d} 1174H${ox+54*d}`,stroke:'#F1E6D2','stroke-width':12,'stroke-linecap':'round'});
  for(const y of [1124,1136,1148])el('path',{d:`M${ox-6+4*d} ${y}l14 0`,stroke:'#F1E6D2','stroke-width':3.5})}
 // beige trousers, slim with rolled cuff
 paint('M-78 760H-6L-20 1112H-64Z',PCOL.beige,['#CBC1B0','#E2DACD'],30,[4,9],[30,90],1.57);paint('M6 760H78L64 1112H20Z',PCOL.beige,['#CBC1B0','#E2DACD'],30,[4,9],[30,90],1.57);
 paint('M-66 1084H-18L-20 1112H-64Z','#E6DFD2',[],0);paint('M18 1084H66L64 1112H20Z','#E6DFD2',[],0);
 // turtleneck torso + belt
 paint('M-60 420H60L66 776H-66Z',PCOL.char,PC,40,[4,9],[30,90],1.57);paint('M-64 752H64V770H-64Z','#7A4733',[],0);el('rect',{x:-10,y:750,width:20,height:22,fill:'none',stroke:'#C9A46A','stroke-width':3});
 // bag strap (behind blazer at back, crosses front)
 el('path',{d:'M-60 426L118 778',stroke:'#8E4426','stroke-width':12,'stroke-linecap':'round'});
 // oversized open blazer
 paint('M-86 420C-60 404 -30 402 -24 410L-34 560L-28 800H-132L-120 560Z',PCOL.turq,PT,110,[5,12],[30,90],1.57);
 paint('M86 420C60 404 30 402 24 410L34 560L28 800H132L120 560Z',PCOL.turq,PT,110,[5,12],[30,90],1.57);
 paint('M-24 410L-56 476L-38 520L-30 600Z',PCOL.turq2,[],0);paint('M24 410L56 476L38 520L30 600Z',PCOL.turq2,[],0);
 for(const [x,y] of [[-100,620],[-92,628],[-84,620],[90,660],[98,668]])el('circle',{cx:x,cy:y,r:2.4,fill:'#2F6E6C',opacity:.7});
 el('path',{d:'M-118 700H-62M62 700H118',stroke:'#3E7F7D','stroke-width':3,opacity:.7});
 // puffy sleeves + orange cuffs + hands
 paint('M-86 424C-150 450 -176 560 -162 720L-96 730C-92 630 -86 540 -70 470Z','#55A09E',PT,60,[4,9],[30,80],1.4);
 paint('M86 424C150 450 176 560 162 700L96 712C92 620 86 540 70 470Z','#55A09E',PT,60,[4,9],[30,80],1.4);
 paint('M-156 716L-96 726L-98 748L-156 740Z',PCOL.orange,['#D06A2E'],6,[2,4],[6,14],0);paint('M156 696L96 708L98 730L156 722Z',PCOL.orange,['#D06A2E'],6,[2,4],[6,14],0);
 // messenger bag on right hip
 paint('M100 776H214V880C214 892 100 892 100 880Z',PCOL.bag,['#A2522E','#C46E44'],30,[3,7],[20,60],0);paint('M98 774H216V826C184 840 130 840 98 826Z','#9C4E2C',['#8A4426'],12,[3,6],[20,60],0);
 el('rect',{x:148,y:822,width:18,height:14,rx:2,fill:'none',stroke:'#E4B356','stroke-width':3});
 for(const ox of [-126,126])paint(`M${ox-14} ${ox<0?744:724}C${ox-18} ${ox<0?764:744} ${ox-10} ${ox<0?782:762} ${ox} ${ox<0?782:762}C${ox+10} ${ox<0?782:762} ${ox+16} ${ox<0?764:744} ${ox+12} ${ox<0?744:724}Z`,C.skin,SK,6,[2,4],[6,14]);
 // phone in left hand with red thread strap
 P=G;el('rect',{x:-146,y:708,width:30,height:52,rx:6,fill:'#F7F2EA',stroke:'#2A1A14','stroke-width':2.4,transform:'rotate(-8 -131 734)'});
 el('path',{d:'M-134 760C-140 800 -118 830 -134 870C-142 890 -126 904 -118 900',stroke:C.red,'stroke-width':3.5,fill:'none','stroke-linecap':'round'});
 const k=.78;const HG=el('g',{transform:`translate(${-170*k} ${200-58*k}) scale(${k})`,filter:'url(#wob)'});seed=9;pam(HG,expr);
 G.appendChild(INK);
 ink('M-24 410L-34 560L-28 800H-132M24 410L34 560L28 800H132');ink('M-86 424C-150 450 -176 560 -162 720M86 424C150 450 176 560 162 700',2.4,.6);
 ink('M-78 800L-64 1112M-6 800L-20 1112M6 800L20 1112M78 800L64 1112',2,.6);ink('M100 776H214V880C214 892 100 892 100 880Z',2.2,.6);
 P=keep;return G}
