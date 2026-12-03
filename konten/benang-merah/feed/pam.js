/* ---- Pam: mentor kelas menulis. Kanvas kepala sama dengan utas2/sulam (lebar 340) ---- */
const PR=['#E39A90','#D98C82','#EBAAA0','#CF8278'],PH=['#1E1B1A','#2C2725','#141211'],PC=['#1E1E22','#26262B','#16161A'],PSK=['#F5E0CC','#EDD3BC','#F8E6D4'];
const PCOL={red:'#E39A90',red2:'#C27268',black:'#1E1E22',hair:'#1E1B1A',beige:'#D8CFC0',shoe:'#8A5A3A',bag:'#9C5A34',skin:'#F3DCC6'};
function pam(g,e,body=false){const keep=P;P=g;
  if(!body){ // bust: blazer merah + turtleneck hitam
    paint('M54 432C52 352 100 310 170 310C240 310 288 352 286 432Z',PCOL.red,PR,90,[6,14],[30,90],0);
    paint('M140 312L170 432L200 312Z',PCOL.black,PC,10,[3,6],[10,30],1.57);
    paint('M140 314L118 362L136 382L116 432H150Z',PCOL.red2,[],0);paint('M200 314L222 362L204 382L224 432H190Z',PCOL.red2,[],0);
    el('circle',{cx:110,cy:382,r:6,fill:C.red});el('path',{d:'M110 388c-6 14 4 22 -4 34',stroke:C.red,'stroke-width':2.6,fill:'none','stroke-linecap':'round'});}
  // turtleneck hitam menutupi leher
  paint('M144 266H196V330C184 340 156 340 144 330Z',PCOL.black,PC,14,[3,6],[10,30],0);
  for(let i=0;i<3;i++)el('path',{d:`M146 ${288+i*12}q24 6 48 0`,stroke:'#3A3A40','stroke-width':2.4,fill:'none'});
  // telinga + wajah oval (perawakan Korea)
  paint('M62 196a20 26 0 1 0 40 0a20 26 0 1 0 -40 0Z',PCOL.skin,PSK,8,[3,6],[8,20]);paint('M238 196a20 26 0 1 0 40 0a20 26 0 1 0 -40 0Z',PCOL.skin,PSK,8,[3,6],[8,20]);
  paint('M86 176C84 104 122 76 170 76C218 76 256 104 254 180C252 244 216 290 170 294C124 290 88 244 86 176Z','#F3DCC6',PSK,90,[6,14],[30,80],1.3);
  for(const x of [112,228])el('circle',{cx:x,cy:236,r:22,fill:'#EE9A80',opacity:.4,filter:'url(#blur)'});
  // rambut berantakan belah tengah ala badboy Korea (curtain hair)
  paint('M74 210C56 118 102 36 172 36C244 38 288 118 266 210C262 186 254 166 242 150C222 126 198 114 170 112C142 114 118 126 98 150C86 166 78 186 74 210Z',PCOL.hair,PH,130,[3,8],[20,60],1.2);
  paint('M168 48C128 52 96 88 90 144C88 160 92 172 100 178C106 160 116 148 132 138C150 122 162 104 170 76Z',PCOL.hair,PH,40,[3,7],[20,50],1.2);
  paint('M172 48C212 52 244 88 250 144C252 160 248 172 240 178C234 160 224 148 208 138C190 122 178 104 170 76Z',PCOL.hair,PH,40,[3,7],[20,50],1.9);
  el('path',{d:'M170 40C168 58 170 76 170 92',stroke:'#0E0C0B','stroke-width':3,fill:'none'});
  for(const d of ['M150 62C126 76 108 104 102 150','M190 62C214 76 232 104 238 150','M128 46C110 56 96 74 88 96','M212 46C230 56 244 74 252 96'])
    el('path',{d,stroke:'#4A4442','stroke-width':3,fill:'none','stroke-linecap':'round',opacity:.75});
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
 // kets cokelat, sol & tali krem
 for(const [ox,d] of [[-40,-1],[40,1]]){
  paint(`M${ox-22*d} 1128H${ox+20*d}C${ox+42*d} 1140 ${ox+56*d} 1154 ${ox+54*d} 1170H${ox-24*d}C${ox-26*d} 1156 ${ox-24*d} 1140 ${ox-22*d} 1128Z`,PCOL.shoe,['#7A4C30','#9C6A46'],14,[3,6],[10,30],0);
  el('path',{d:`M${ox-26*d} 1176H${ox+56*d}`,stroke:'#F1E6D2','stroke-width':12,'stroke-linecap':'round'});
  for(const y of [1138,1150])el('path',{d:`M${ox-6+4*d} ${y}l14 0`,stroke:'#F1E6D2','stroke-width':3.5})}
 // celana krem lurus
 paint('M-90 738H-4L-12 1140H-70Z',PCOL.beige,['#CBC1B0','#E2DACD'],34,[4,9],[30,90],1.57);paint('M4 738H90L70 1140H12Z',PCOL.beige,['#CBC1B0','#E2DACD'],34,[4,9],[30,90],1.57);
 el('path',{d:'M-44 800L-40 1136M44 800L40 1136',stroke:'#BDB29F','stroke-width':2.2,opacity:.8});
 // turtleneck hitam + ikat pinggang
 paint('M-34 398H34L64 420L70 780H-70L-64 420Z',PCOL.black,PC,40,[4,9],[30,90],1.57);paint('M-70 754H70V772H-70Z','#3B2A20',[],0);el('rect',{x:-10,y:752,width:20,height:22,fill:'none',stroke:'#C9A46A','stroke-width':3});
 // blazer pastel terbuka
 paint('M-90 418C-62 402 -32 400 -24 408L-34 560L-28 808H-132L-120 560Z',PCOL.red,PR,110,[5,12],[30,90],1.57);
 paint('M90 418C62 402 32 400 24 408L34 560L28 808H132L120 560Z',PCOL.red,PR,110,[5,12],[30,90],1.57);
 paint('M-24 408L-60 474L-40 520L-30 600Z',PCOL.red2,[],0);paint('M24 408L60 474L40 520L30 600Z',PCOL.red2,[],0);
 el('path',{d:'M-120 704H-62M62 704H120',stroke:'#B0645C','stroke-width':3,opacity:.7});for(const y of [640,700])el('circle',{cx:-38,cy:y,r:5,fill:'#8E4A42'});
 el('circle',{cx:-56,cy:494,r:7,fill:C.red});el('path',{d:'M-56 500c-6 14 4 22 -4 34',stroke:C.red,'stroke-width':2.6,fill:'none','stroke-linecap':'round'});
 // lengan + manset hitam
 paint('M-90 422C-146 450 -170 560 -160 724L-98 732C-94 630 -88 540 -72 470Z',PCOL.red,PR,60,[4,9],[30,80],1.4);
 paint('M90 422C146 450 170 560 160 724L98 732C94 630 88 540 72 470Z',PCOL.red,PR,60,[4,9],[30,80],1.4);
 paint('M-160 720L-98 728L-100 750L-160 742Z',PCOL.black,PC,6,[2,4],[6,14],0);paint('M160 720L98 728L100 750L160 742Z',PCOL.black,PC,6,[2,4],[6,14],0);
 // tas jinjing berisi laptop
 el('path',{d:'M-170 810C-170 760 -150 750 -138 764M-86 810C-86 760 -108 750 -120 764',stroke:'#6E4130','stroke-width':7,fill:'none','stroke-linecap':'round'});
 paint('M-212 804H-160V790H-150V804H-44V812H-212Z','#C9CCD0',[],0,0,false);
 paint('M-222 810H-34L-38 930C-38 940 -218 940 -218 930Z','#E8DCC4',['#DCCDB0','#F1E6D2'],30,[3,7],[20,60],0);
 el('path',{d:'M-206 824H-50',stroke:C.red,'stroke-width':2.6,'stroke-dasharray':'9 7'});
 for(const x of [-170,-86])el('rect',{x:x-8,y:808,width:16,height:12,rx:2,fill:'#6E4130'});
 paint('M-142 744C-146 764 -138 782 -128 782C-118 782 -112 764 -116 744Z',PCOL.skin,PSK,6,[2,4],[6,14]);
 // rotan penunjuk di tangan kanan, dililit benang merah
 el('path',{d:'M110 690L196 1010',stroke:'#C9A46A','stroke-width':8,'stroke-linecap':'round'});
 for(const t of [.12,.45,.78]){const x=110+86*t,y=690+320*t;el('path',{d:`M${x-6} ${y+2}l12 -3`,stroke:'#8A6A3A','stroke-width':3})}
 for(const t of [.26,.29,.32,.35])el('path',{d:`M${110+86*t-7} ${690+320*t+2}l14 -4`,stroke:C.red,'stroke-width':3});
 el('path',{d:'M138 800c10 20 -6 34 8 56',stroke:C.red,'stroke-width':2.6,fill:'none','stroke-linecap':'round'});
 paint('M116 744C112 764 120 782 130 782C140 782 146 764 142 744Z',PCOL.skin,PSK,6,[2,4],[6,14]);
 // jam tangan di pergelangan kanan
 P=G;el('rect',{x:110,y:744,width:36,height:11,rx:3,fill:'#4E2C20'});el('circle',{cx:128,cy:749,r:8,fill:'#E4C77A',stroke:'#8A6A3A','stroke-width':2});el('path',{d:'M128 749v-5M128 749h4',stroke:'#2A1A14','stroke-width':1.6});
 const k=.78;const HG=el('g',{transform:`translate(${-170*k} ${200-58*k}) scale(${k})`,filter:'url(#wob)'});seed=9;pam(HG,expr,true);
 G.appendChild(INK);
 ink('M-24 408L-34 560L-28 808H-132M24 408L34 560L28 808H132');ink('M-90 422C-146 450 -170 560 -160 724M90 422C146 450 170 560 160 724',2.4,.6);
 ink('M-90 808L-70 1140M-4 808L-12 1140M4 808L12 1140M90 808L70 1140',2,.6);ink('M-222 810H-34L-38 930C-38 940 -218 940 -218 930Z',2.2,.6);
 P=keep;return G}
