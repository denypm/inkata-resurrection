/* Latar, pola, dan elemen poster. Bergantung pada lib.js + aset.js */
function card(fn){const d='M-130 -96H130V96H-130Z';const id='cd'+cid++;const cp=el('clipPath',{id});el('path',{d},cp);
 const g=el('g',{'clip-path':`url(#${id})`});const k=P;P=g;fn();P=k;el('path',{d,fill:'none',stroke:INK,'stroke-width':2.4,opacity:.7})}
const band=(y,h,c,t)=>pp(`M-140 ${y}H140V${y+h}H-140Z`,c,t||[c],14,0,false);
const hill=(y,c,t,amp=20)=>pp(`M-140 ${y}C-80 ${y-amp} -20 ${y+amp*.6} 40 ${y-amp*.4}S120 ${y-amp} 140 ${y}V100H-140Z`,c,t||[c],30,0,false);
const LATAR=[
 ['langit pagi',()=>card(()=>{band(-100,200,'#BFD5E0',['#CFE0E8','#A9C6D6']);pp(ov(80,-50,24,24),K.tur,[],0,0,false);
   pp('M-100 -40C-110 -40 -110 -58 -96 -60C-94 -76 -70 -80 -60 -66C-50 -80 -24 -76 -26 -56C-14 -54 -16 -40 -26 -40Z','#FBF7EE',[],0,0,false);
   hill(30,'#99A88C',['#8A9A7E']);hill(60,'#6F8064',['#5F7A58'],14);thread('M-140 80C-60 60 20 90 140 70')})],
 ['senja & gunung',()=>card(()=>{band(-100,60,'#F3A066');band(-40,40,'#E8743B');band(0,40,'#D9622E');pp(ov(-20,20,34,34),'#F7C65A',[],0,0,false);
   pp('M-140 100L-60 -10L-20 30L40 -30L140 100Z',K.teal,['#183B37'],30,0,false);pp('M-140 100C-60 60 60 80 140 60V100Z','#163B2B',[],0,0,false)})],
 ['malam berbintang',()=>card(()=>{band(-100,200,'#1E2A3C',['#24344A','#18223A']);pp('M60 -80A30 30 0 1 0 60 -20A24 24 0 1 1 60 -80Z','#F2D98A',[],0,0,false);
   for(let i=0;i<16;i++){const x=-120+((i*73)%240),y=-80+((i*41)%110);star(x,y,3+(i%3)*2,i%4?'#F2D98A':'#FBF7EE')}hill(60,'#0F2826',[],16)})],
 ['ruang redaksi',()=>card(()=>{band(-100,150,'#E8DCC4',['#DCCDB0']);band(50,60,'#B98A58',['#C99A66']);
   pp('M-110 -70H-30V10H-110Z',K.blue,SKYB,6);ln('M-70 -70V10M-110 -30H-30','#FBF7EE',4);pp('M-120 -76C-114 -30 -116 0 -110 14H-98C-104 -20 -102 -50 -104 -76Z',K.red,[],0,0,false);
   pp('M10 -80H120V30H10Z',K.brown,[],0,0,false);for(const y of [-76,-40,-4]){ln(`M10 ${y+34}H120`,'#4E2C20',4);for(let x=16;x<112;x+=12)pp(`M${x} ${y+4}h9v28h-9Z`,[K.red,K.teal,K.tur,K.sage,K.cream][(x+y)%5<0?0:((x/12|0)+y)%5]||K.red,[],0,0,false)}
   pp('M-60 40H60V52H-60Z',K.brown2,[],0,0,false)})],
 ['hutan',()=>card(()=>{band(-100,200,'#DCE6D6',['#CFDCC8']);for(const [x,s,c] of [[-110,1,'#2E6248'],[-60,1.3,K.teal],[0,1,'#3C7556'],[50,1.4,K.teal],[110,1.1,'#2E6248']]){
   pp(`M${x} ${-70*s}L${x+36*s} ${60}H${x-36*s}Z`,c,[c],10,0,false);pp(`M${x-4} 60h8v40h-8Z`,K.brown,[],0,0,false)}hill(70,'#6F8064',[],10)})],
 ['pantai',()=>card(()=>{band(-100,100,'#BFD5E0',['#CFE0E8']);band(0,40,'#2F6E8A',['#3B7F9C']);for(const x of [-100,-30,40,110])ln(`M${x-16} 14q16 -10 32 0`,'#FBF7EE',3);
   pp('M-140 100V40C-60 30 40 44 140 30V100Z','#E8D3A6',['#DCC290'],20,0,false);pp(ov(80,-60,20,20),K.tur,[],0,0,false);ln('M-80 60C-84 20 -78 -10 -70 -30',K.brown,8);
   for(const a of [-2.6,-1.8,-1,-0.3])pp(`M-70 -30Q${-70+40*Math.cos(a)} ${-50} ${-70+60*Math.cos(a)} ${-30+40*Math.sin(a)+20}Q${-70+30*Math.cos(a)} -36 -70 -26Z`,'#3C7556',[],0,0,false)})]];

function tile(fn){card(()=>{fn()})}
const POLA=[
 ['kotak gingham',()=>tile(()=>{band(-100,200,K.cream);for(let x=-140;x<140;x+=32)pp(`M${x} -100h16v200h-16Z`,K.red,[],0,0,false);
   for(let y=-100;y<100;y+=32)el('path',{d:`M-140 ${y}H140V${y+16}H-140Z`,fill:K.red,opacity:.45})})],
 ['garis benang',()=>tile(()=>{band(-100,200,K.cream,['#EFE6D6']);for(let y=-80;y<100;y+=32)thread(`M-140 ${y}C-100 ${y-12} -60 ${y+12} -20 ${y}S60 ${y-12} 100 ${y}S140 ${y+10} 160 ${y}`,3)})],
 ['polkadot',()=>tile(()=>{band(-100,200,K.teal,['#24534B']);for(let y=-90,r=0;y<110;y+=34,r++)for(let x=-130+(r%2)*20;x<140;x+=40)pp(ov(x,y,7,7),K.tur,[],0,0,false)})],
 ['jahitan silang',()=>tile(()=>{band(-100,200,'#F3EEE4');for(let y=-84;y<100;y+=28)for(let x=-124;x<140;x+=28){const c=((x+y)/28|0)%3?K.red:K.teal;ln(`M${x-7} ${y-7}l14 14M${x+7} ${y-7}l-14 14`,c,2.6)}})],
 ['daun sage',()=>tile(()=>{band(-100,200,K.cream);for(let y=-80,r=0;y<110;y+=48,r++)for(let x=-120+(r%2)*30;x<150;x+=60){
   const g=el('g',{transform:`translate(${x} ${y}) rotate(${(x*3+y)%60-30})`});const k=P;P=g;pp('M0 -18C14 -8 14 8 0 18C-14 8 -14 -8 0 -18Z',(x+y)%3?K.sage:'#5F7A58',[],0,0,false);ln('M0 -16V18','#F1E6D2',1.2);P=k}})],
 ['bulan & bintang',()=>tile(()=>{band(-100,200,'#1E2A3C');for(let y=-76,r=0;y<110;y+=44,r++)for(let x=-116+(r%2)*30;x<150;x+=60){
   if((r+x/60|0)%2)pp(`M${x+6} ${y-12}A12 12 0 1 0 ${x+6} ${y+12}A9 9 0 1 1 ${x+6} ${y-12}Z`,'#F2D98A',[],0,0,false);else star(x,y,8,'#F2D98A')}})]];

const POSTER=[
 ['bingkai polaroid',()=>{const g=el('g',{transform:'rotate(-5)'});const k=P;P=g;pp('M-80 -96H80V96H-80Z','#FBF7EE',['#F3EEE4'],10);pp('M-66 -82H66V46H-66Z','#BFD5E0',SKYB,10);
   hill(20,'#99A88C',[],10);P=g;pp('M-30 -108H30V-86H-30Z','#E4B356',[],0,0,false);el('path',{d:'M-30 -108H30V-86H-30Z',fill:'#fff',opacity:.3});P=k}],
 ['pita judul',()=>{pp('M-120 -10L-90 -30V30L-120 10L-104 0Z',K.red2,[],0);pp('M120 -10L90 -30V30L120 10L104 0Z',K.red2,[],0);
   pp('M-96 -34Q0 -50 96 -34V26Q0 10 -96 26Z',K.red,[K.red2],20);txt(0,4,26,K.paper,'JUDUL','Instrument Serif',400)}],
 ['label & tali',()=>{pp('M-60 -40H60L90 0L60 40H-60Z',K.cream,['#E5D7BE'],10);pp(ov(64,0,7,7),'#F3EEE4',[],0);thread('M70 0C100 -20 110 -60 90 -80');
   txt(-6,8,24,K.red,'Rp —','Instrument Serif',400)}],
 ['balon kata',()=>{pp('M-100 -40C-100 -76 -60 -80 0 -80C60 -80 100 -76 100 -40V10C100 44 60 46 20 46L-20 80L-12 46C-60 46 -100 44 -100 10Z',K.paper,['#F3EEE4'],10);
   for(const [y,w] of [[-40,130],[-16,110],[8,80]])ln(`M-66 ${y}h${w}`,'#B9AE98',4)}],
 ['panah tangan',()=>{ln('M-100 40C-60 -40 20 -40 60 0C70 10 80 10 90 4',INK,4);ln('M70 -14L92 4L66 16',INK,4);
   ln('M-100 80C-40 60 0 90 60 70',K.red,4);ln('M44 58L62 70L44 84',K.red,4)}],
 ['selotip washi',()=>{const T=[[-20,-50,-8,K.tur],[10,10,6,K.sage],[-10,66,-3,K.red]];T.forEach(([x,y,r,c])=>{const g=el('g',{transform:`translate(${x} ${y}) rotate(${r})`});const k=P;P=g;
   pp('M-90 -18L-84 -10L-90 -2L-84 6L-90 14H90L84 6L90 -2L84 -10L90 -18Z',c,[c],6,0,false);for(let i=-70;i<90;i+=24)ln(`M${i} -12l8 20`,'#FBF7EE',2,{opacity:.6});P=k})}],
 ['stempel',()=>{const g=el('g',{transform:'rotate(-10)',opacity:.85});const k=P;P=g;el('circle',{cx:0,cy:0,r:76,fill:'none',stroke:K.red,'stroke-width':6});
   el('circle',{cx:0,cy:0,r:62,fill:'none',stroke:K.red,'stroke-width':2});txt(0,12,34,K.red,'TERBIT!','Instrument Serif',400);txt(0,-30,11,K.red,'BENANG MERAH','Inter',800);for(const x of [-36,0,36])star(x,40,6,K.red);P=k}],
 ['pembatas benang',()=>{thread('M-120 0C-90 -20 -60 20 -30 0S30 -20 60 0S100 20 110 0',3);ln('M100 6L130 -22','#B9B5AE',3);el('ellipse',{cx:128,cy:-20,rx:4,ry:2,fill:'none',stroke:'#8E8A84','stroke-width':1.5});
   for(const x of [-120,120])pp(ov(x,40,3,3),INK,[],0,0,false);ln('M-100 40H100',INK,1.6,{'stroke-dasharray':'2 8'})}],
 ['stiker promo',()=>{let d='';for(let i=0;i<24;i++){const r=i%2?66:80,a=i*Math.PI/12;d+=(i?'L':'M')+(r*Math.cos(a))+' '+(r*Math.sin(a))}pp(d+'Z',K.tur,['#E4B356'],14);
   txt(0,-4,30,K.red,'PROMO','Instrument Serif',400);txt(0,24,13,INK,'TERBATAS','Inter',800)}]];
