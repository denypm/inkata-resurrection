/* ---- Pam: pemasar & admin media sosial. Kanvas kepala sama dengan utas2/sulam (lebar 340) ---- */
const PR=['#B8352A','#A62E24','#C9473A','#9A2A22'],PH=['#1E1B1A','#2C2725','#141211'],PC=['#1E1E22','#26262B','#16161A'],PSK=['#F5E0CC','#EDD3BC','#F8E6D4'];
const PCOL={red:'#B8352A',red2:'#8E2A22',black:'#1E1E22',hair:'#1E1B1A',beige:'#D8CFC0',shoe:'#24201E',bag:'#9C5A34',skin:'#F3DCC6'};
function pam(g,e,body=false){const keep=P;P=g;
  if(!body){ // bust: blazer merah + turtleneck hitam
    paint('M54 432C52 352 100 310 170 310C240 310 288 352 286 432Z',PCOL.red,PR,90,[6,14],[30,90],0);
    paint('M140 312L170 432L200 312Z',PCOL.black,PC,10,[3,6],[10,30],1.57);
    paint('M140 314L118 362L136 382L116 432H150Z',PCOL.red2,[],0);paint('M200 314L222 362L204 382L224 432H190Z',PCOL.red2,[],0);
    el('circle',{cx:110,cy:382,r:6,fill:'#F1E6D2'});el('path',{d:'M110 388c-6 14 4 22 -4 34',stroke:'#F1E6D2','stroke-width':2.6,fill:'none','stroke-linecap':'round'});}
  // turtleneck hitam menutupi leher
  paint('M144 266H196V330C184 340 156 340 144 330Z',PCOL.black,PC,14,[3,6],[10,30],0);
  for(let i=0;i<3;i++)el('path',{d:`M146 ${288+i*12}q24 6 48 0`,stroke:'#3A3A40','stroke-width':2.4,fill:'none'});
  // telinga + wajah oval (perawakan Korea)
  paint('M62 196a20 26 0 1 0 40 0a20 26 0 1 0 -40 0Z',PCOL.skin,PSK,8,[3,6],[8,20]);paint('M238 196a20 26 0 1 0 40 0a20 26 0 1 0 -40 0Z',PCOL.skin,PSK,8,[3,6],[8,20]);
  paint('M86 176C84 104 122 76 170 76C218 76 256 104 254 180C252 244 216 290 170 294C124 290 88 244 86 176Z','#F3DCC6',PSK,90,[6,14],[30,80],1.3);
  for(const x of [112,228])el('circle',{cx:x,cy:236,r:22,fill:'#EE9A80',opacity:.4,filter:'url(#blur)'});
  // rambut koma (comma hair): volume atas, poni menyapu dahi, ujung melengkung seperti koma
  paint('M76 200C56 104 106 34 174 34C248 36 292 104 266 200C262 178 256 162 248 152L236 132C196 104 128 104 100 140C90 158 82 178 76 200Z',PCOL.hair,PH,120,[3,8],[20,60],1.2);
  paint('M92 176C86 122 118 84 170 78C224 74 260 108 258 150C256 180 240 196 222 192C206 188 204 170 218 164C230 160 232 144 220 134C196 116 152 122 130 142C114 156 102 168 92 176Z',PCOL.hair,PH,70,[3,7],[20,50],.5);
  for(const d of ['M120 58C150 46 200 46 236 70','M108 96C140 82 196 80 236 104','M104 130C130 110 176 104 214 116','M240 120C252 140 252 160 240 176','M84 150C84 130 90 116 98 106'])
    el('path',{d,stroke:'#4A4442','stroke-width':3,fill:'none','stroke-linecap':'round',opacity:.75});
  el('path',{d:'M224 178c-8 -2 -8 -12 0 -14',stroke:'#4A4442','stroke-width':2.4,fill:'none','stroke-linecap':'round',opacity:.8});
  el('path',{d:'M166 214q-4 12 4 16q6 2 8 -2',stroke:'#D98E74','stroke-width':2.6,fill:'none','stroke-linecap':'round'});
  facePam(e);
  // kacamata bulat
  const GY=200;for(const x of [132,208]){el('circle',{cx:x,cy:GY,r:25,fill:'#FFFFFF',opacity:.14});el('circle',{cx:x,cy:GY,r:25,fill:'none',stroke:'#2A1A14','stroke-width':3.2});
    el('path',{d:`M${x-14} ${GY-12}l8 -6`,stroke:'#FFFFFF','stroke-width':3,'stroke-linecap':'round',opacity:.8})}
  L2('M157 198q13 -8 26 0',3.2);L2('M107 196L88 190M233 196L252 190',3.2);
  P=keep;}
function facePam(e){const L=132,R=208,Y=202;
  const al=(x,top=0,open=1)=>{ // mata almond
    el('ellipse',{cx:x,cy:Y+1,rx:9,ry:7*open,fill:'#1C1A1A'});if(open>.5)el('circle',{cx:x+3,cy:Y-2,r:2.2,fill:'#fff'});
    L2(`M${x-13} ${Y-1+top}q13 -9 26 0`,3.6);L2(`M${x-10} ${Y+7}q10 3 20 0`,1.6,'#B88A70')};
  const brow=(a=0,b=0)=>L2(`M${L-14} ${Y-34+a}q14 -4 28 0M${R-14} ${Y-34+b}q14 -4 28 0`,3.4,'#2A2220');
  if(e==='senang'){L2(`M${L-12} ${Y+2}q12 -11 24 0M${R-12} ${Y+2}q12 -11 24 0`,4);brow(-2,-2);el('path',{d:'M154 244q16 18 32 0Z',fill:'#9A3324'});}
  if(e==='tenang'){al(L);al(R);brow();L2('M158 248q12 6 24 0',2.8);}
  if(e==='bosan'){al(L,5,.55);al(R,5,.55);L2(`M${L-13} ${Y-4}h26M${R-13} ${Y-4}h26`,3.4);brow(4,4);L2('M160 250h20',2.8);}
  if(e==='semangat'){al(L,-2);al(R,-2);brow(-7,-7);el('path',{d:'M150 240q20 28 40 0Z',fill:'#9A3324'});el('path',{d:'M160 254q10 6 20 0',fill:'#E07A6A'});
    for(const [x,y] of [[52,100],[292,96]])el('path',{d:`M${x} ${y-10}l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z`,fill:'#F2C14E'});}
  if(e==='gugup'){al(L);al(R);L2(`M${L-14} ${Y-28}q14 -8 28 -2M${R-14} ${Y-30}q14 -2 28 6`,3.2);L2('M154 250q5 -5 10 0t10 0t10 0t10 0',2.8);
    el('path',{d:'M258 140c4 10 -2 16 -6 10c-2 -4 2 -8 6 -10Z',fill:'#9FD0F0'});}
  if(e==='kaget'){for(const x of [L,R]){el('circle',{cx:x,cy:Y,r:11,fill:'#fff'});el('circle',{cx:x,cy:Y,r:6,fill:'#1C1A1A'})}brow(-10,-10);el('ellipse',{cx:170,cy:250,rx:8,ry:11,fill:'#9A3324'});}}
function pamFull(root,expr='tenang'){const keep=P;const G=el('g',{},root);const INK=el('g',{filter:'url(#wob)'});const ink=_ink(INK);
 P=G;el('ellipse',{cx:0,cy:1188,rx:170,ry:16,fill:'#2A1A14',opacity:.16,filter:'url(#blur)'});
 P=el('g',{filter:'url(#rough)'},G);
 // sepatu pantofel hitam
 for(const [ox,d] of [[-40,-1],[40,1]]){
  paint(`M${ox-22*d} 1140H${ox+18*d}C${ox+46*d} 1144 ${ox+60*d} 1156 ${ox+58*d} 1174H${ox-24*d}C${ox-26*d} 1162 ${ox-24*d} 1150 ${ox-22*d} 1140Z`,PCOL.shoe,['#2E2926','#1A1715'],10,[3,6],[10,30],0);
  el('path',{d:`M${ox-26*d} 1178H${ox+60*d}`,stroke:'#3B2A20','stroke-width':6,'stroke-linecap':'round'});
  el('path',{d:`M${ox+18*d} 1150q${16*d} 2 ${26*d} 10`,stroke:'#FFFFFF','stroke-width':3,fill:'none',opacity:.5,'stroke-linecap':'round'})}
 // celana krem lurus, proporsional
 paint('M-90 738H-4L-12 1150H-70Z',PCOL.beige,['#CBC1B0','#E2DACD'],34,[4,9],[30,90],1.57);paint('M4 738H90L70 1150H12Z',PCOL.beige,['#CBC1B0','#E2DACD'],34,[4,9],[30,90],1.57);
 el('path',{d:'M-44 800L-40 1146M44 800L40 1146',stroke:'#BDB29F','stroke-width':2.2,opacity:.8});
 // turtleneck hitam + ikat pinggang
 paint('M-34 398H34L64 420L70 780H-70L-64 420Z',PCOL.black,PC,40,[4,9],[30,90],1.57);paint('M-70 754H70V772H-70Z','#3B2A20',[],0);el('rect',{x:-10,y:752,width:20,height:22,fill:'none',stroke:'#C9A46A','stroke-width':3});
 // tali tas sisi kanan (di belakang lengan)
 el('path',{d:'M70 424C120 500 190 640 222 772',stroke:'#7A4426','stroke-width':11,'stroke-linecap':'round',fill:'none'});
 // blazer merah terbuka
 paint('M-90 418C-62 402 -32 400 -24 408L-34 560L-28 808H-132L-120 560Z',PCOL.red,PR,110,[5,12],[30,90],1.57);
 paint('M90 418C62 402 32 400 24 408L34 560L28 808H132L120 560Z',PCOL.red,PR,110,[5,12],[30,90],1.57);
 paint('M-24 408L-60 474L-40 520L-30 600Z',PCOL.red2,[],0);paint('M24 408L60 474L40 520L30 600Z',PCOL.red2,[],0);
 el('path',{d:'M-120 704H-62M62 704H120',stroke:'#7E2620','stroke-width':3,opacity:.7});for(const y of [640,700])el('circle',{cx:-38,cy:y,r:5,fill:'#5A1C16'});
 el('circle',{cx:-56,cy:494,r:7,fill:'#F1E6D2'});el('path',{d:'M-56 500c-6 14 4 22 -4 34',stroke:'#F1E6D2','stroke-width':2.6,fill:'none','stroke-linecap':'round'});
 // tali depan dari bahu kiri ke ujung kiri tas
 el('path',{d:'M-62 422C-20 520 30 680 52 770',stroke:'#7A4426','stroke-width':11,'stroke-linecap':'round',fill:'none'});
 // lengan + manset hitam + tangan
 paint('M-90 422C-146 450 -170 560 -160 724L-98 732C-94 630 -88 540 -72 470Z',PCOL.red,PR,60,[4,9],[30,80],1.4);
 paint('M90 422C146 450 170 560 160 704L98 714C94 620 88 540 72 470Z',PCOL.red,PR,60,[4,9],[30,80],1.4);
 paint('M-160 720L-98 728L-100 750L-160 742Z',PCOL.black,PC,6,[2,4],[6,14],0);paint('M160 700L98 710L100 732L160 724Z',PCOL.black,PC,6,[2,4],[6,14],0);
 paint('M-142 744C-146 764 -138 782 -128 782C-118 782 -112 764 -116 744Z',PCOL.skin,PSK,6,[2,4],[6,14]);
 paint('M116 726C112 746 120 764 130 764C140 764 146 746 142 726Z',PCOL.skin,PSK,6,[2,4],[6,14]);
 // tas kurir besar menyamping
 paint('M34 768H240V880C240 894 34 894 34 880Z',PCOL.bag,['#8A4E2C','#AE6A40'],40,[3,7],[20,60],0);
 paint('M32 766H242V826C200 842 76 842 32 826Z','#87492A',['#7A4426'],16,[3,6],[20,60],0);
 for(const x of [50,226])el('rect',{x:x-8,y:760,width:16,height:14,rx:2,fill:'#C9A46A'});
 el('rect',{x:128,y:820,width:20,height:16,rx:2,fill:'none',stroke:'#E4B356','stroke-width':3});
 el('path',{d:'M44 850h188',stroke:'#6E3A20','stroke-width':2,'stroke-dasharray':'8 6',opacity:.7});
 // ponsel bertali benang merah
 P=G;el('rect',{x:-148,y:712,width:30,height:52,rx:6,fill:'#F7F2EA',stroke:'#2A1A14','stroke-width':2.4,transform:'rotate(-8 -133 738)'});
 el('path',{d:'M-136 764C-142 804 -120 834 -136 874C-144 894 -128 908 -120 904',stroke:C.red,'stroke-width':3.5,fill:'none','stroke-linecap':'round'});
 const k=.78;const HG=el('g',{transform:`translate(${-170*k} ${200-58*k}) scale(${k})`,filter:'url(#wob)'});seed=9;pam(HG,expr,true);
 G.appendChild(INK);
 ink('M-24 408L-34 560L-28 808H-132M24 408L34 560L28 808H132');ink('M-90 422C-146 450 -170 560 -160 724M90 422C146 450 170 560 160 704',2.4,.6);
 ink('M-90 808L-70 1150M-4 808L-12 1150M4 808L12 1150M90 808L70 1150',2,.6);ink('M34 768H240V880C240 894 34 894 34 880Z',2.2,.6);
 P=keep;return G}
