/* Aset Benang Merah: aksesoris, alam, ruangan, benda, hewan. Bergantung pada lib.js (paint, el, star, seed) */
const INK='#3B2A20';
const K={red:'#C8321E',red2:'#A82814',rust:'#B5462A',rust2:'#9E3A22',teal:'#1E4640',teal2:'#24534B',sage:'#8A9A7E',tur:'#D9A441',tur2:'#C9922F',
 cream:'#F1E6D2',paper:'#F7F2EA',brown:'#6E4130',brown2:'#4E2C20',blue:'#A9C6D6',skin:'#F2D3B8',grey:'#9C978E',orange:'#E0803E',pink:'#EE8F6A'};
const OL={stroke:INK,'stroke-width':2.2,fill:'none','stroke-linejoin':'round','stroke-linecap':'round',opacity:.7};
function pp(d,base,tones=[],n=40,ang=0,line=true){paint(d,base,tones.length?tones:[base],n,[3,9],[12,42],ang);if(line)el('path',Object.assign({d},OL))}
function ln(d,c=INK,w=2.4,x={}){return el('path',Object.assign({d,stroke:c,'stroke-width':w,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},x))}
function ov(cx,cy,rx,ry){return `M${cx-rx} ${cy}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`}
function eyeD(x,y,r=5){el('ellipse',{cx:x,cy:y,rx:r,ry:r*1.2,fill:'#1C1A1A'});el('circle',{cx:x+r*.35,cy:y-r*.45,r:r*.35,fill:'#fff'})}
function blsh(x,y,r=9){el('ellipse',{cx:x,cy:y,rx:r,ry:r*.6,fill:K.pink,opacity:.45,filter:'url(#blur)'})}
function thread(d,w=2.6){return ln(d,K.red,w)}
function txt(x,y,s,c,t,f='Inter',wt=800){const e=el('text',{x,y,'font-family':f,'font-weight':wt,'font-size':s,fill:c,'text-anchor':'middle'});e.textContent=t;return e}

/* ================= AKSESORIS ================= */
const ACC={
 sulam:[
 ['baret & jarum',()=>{pp('M-90 14C-96 -38 -40 -62 0 -60C50 -58 96 -36 90 14C60 28 30 22 0 24C-34 26 -70 30 -90 14Z',K.red,[K.red2,'#DA4A30'],70);
   ln('M0 -60C-2 -74 4 -82 12 -86',K.red2,5);ln('M20 -36L72 -76','#B9B5AE',3.4);el('ellipse',{cx:74,cy:-78,rx:4,ry:2.4,fill:'none',stroke:'#8E8A84','stroke-width':1.6});
   thread('M74 -78C96 -62 84 -30 98 -8C106 6 98 22 104 36');star(104,44,9,'#E4B356')}],
 ['syal kunyit',()=>{pp('M-84 -56Q0 -36 84 -56L88 -4Q0 18 -88 -4Z',K.tur,[K.tur2,'#E4B356'],50);ln('M-86 -38Q0 -16 86 -38',K.red,5);ln('M-87 -20Q0 2 87 -20',K.red,5);
   pp('M-36 6L-6 6L-2 112L-34 110Z',K.tur,[K.tur2],20);pp('M4 6L32 6L38 92L8 94Z',K.tur,[K.tur2],20);
   for(const y of [36,62,88])ln(`M-35 ${y}H-4`,K.red,4.5);for(const y of [34,58])ln(`M6 ${y}H34`,K.red,4.5);
   for(const x of [-30,-22,-14,-6])ln(`M${x} 110v10`,K.tur2,2);for(const x of [12,20,28,36])ln(`M${x} 93v10`,K.tur2,2)}],
 ['tas & gulungan',()=>{ln('M-56 -20C-40 -120 56 -120 66 -20','#7A3420',6);pp('M-70 -26H70V62C70 76 -70 76 -70 62Z',K.rust,['#A23E24','#C4573A'],50);
   pp('M-72 -28H72V12C30 26 -30 26 -72 12Z',K.rust2,[],0);el('circle',{cx:0,cy:16,r:5,fill:'#E4B356'});
   pp('M-14 -54H14V-30H-14Z',K.red,[K.red2],8);ln('M-17 -54H17M-17 -30H17','#7A3420',4);
   thread('M-14 -40C-60 -30 -96 10 -84 60C-76 96 -100 112 -116 120')}],
 ['mantel toggle',()=>{pp('M-44 -92L44 -92L64 -62L84 92L-84 92L-64 -62Z',K.teal,['#183B37',K.teal2,'#2A5C52'],80,1.4);
   pp('M-44 -92L0 -60L44 -92L30 -96Q0 -84 -30 -96Z','#163B37',[],0);ln('M0 -60V92','#0F2826',2.4);
   for(const y of [-30,6,42]){pp(`M-14 ${y-5}H14V${y+5}H-14Z`,K.cream,[],0,0,false);ln(`M-26 ${y}H-14`,K.red,3)}}],
 ['kaus kaki',()=>{pp('M-26 -88H26V24C26 50 54 58 60 84H-32C-36 62 -30 42 -26 24Z',K.cream,['#E5D7BE'],24);
   ln('M-26 -72H26',K.red,5);ln('M-26 -58H26',K.red,5);ln('M-24 -30q24 8 50 0M-24 -10q24 8 50 0M-24 10q24 8 50 0','#CDBFA4',2)}],
 ['sepatu bot',()=>{pp('M-34 -92H14V-70H-34Z',K.cream,[],0);ln('M-34 -84H14',K.red,4);
   pp('M-32 -70H14V20C48 22 64 38 62 62H-36C-38 36 -34 0 -32 -70Z',K.rust2,['#8A2E1A',K.rust],44);ln('M-38 64H64','#4A2016',9);
   for(const y of [-50,-30,-10,10])ln(`M-22 ${y}l22 6M-22 ${y+6}l22 -6`,K.cream,2.6)}]],
 utas:[
 ['pensil',()=>{const g=el('g',{transform:'rotate(-30)'});const k=P;P=g;
   pp('M-112 -14H-92V14H-112Q-122 14 -122 0Q-122 -14 -112 -14Z','#E79A9A',[],0);pp('M-92 -14H-72V14H-92Z','#B9B5AE',[],0);
   pp('M-72 -14H64V14H-72Z','#F7C65A',['#E4B356'],24);ln('M-72 -4H64M-72 5H64','#E4B356',2);pp('M64 -14L104 0L64 14Z','#F0D2A8',[],0);pp('M92 -4L104 0L92 4Z','#2A1A14',[],0,0,false);P=k}],
 ['benang di rambut',()=>{pp('M-84 40C-96 -20 -50 -64 0 -62C54 -64 96 -20 84 40C70 22 60 30 48 18C40 34 24 24 14 30C4 16 -12 30 -22 20C-34 34 -48 22 -56 30C-66 20 -76 34 -84 40Z','#6E4130',['#40241A','#7A4733','#4E2C20'],80,1.2);
   ln('M-30 -60c-10 -24 8 -36 18 -22M8 -62c2 -26 26 -26 22 -6M40 -54c14 -16 30 -6 24 8','#4E2C20',4);
   el('ellipse',{cx:-10,cy:-46,rx:14,ry:8,fill:'none',stroke:K.red,'stroke-width':4,transform:'rotate(-25 -10 -46)'});el('ellipse',{cx:14,cy:-50,rx:14,ry:8,fill:'none',stroke:K.red,'stroke-width':4,transform:'rotate(25 14 -50)'});
   thread('M2 -46C-6 -30 8 -20 -2 -6');thread('M2 -46C12 -30 26 -26 22 -10')}],
 ['sweater sage',()=>{pp('M-50 -80C-20 -68 20 -68 50 -80L92 -60L114 40L84 48L70 -6V92H-70V-6L-84 48L-114 40L-92 -60Z',K.sage,['#7D8E72','#99A88C','#6F8064'],80,1.5);
   pp(ov(0,-76,30,9),'#F7F2EA',[],0);ln('M-44 -42Q0 -34 44 -42',K.red,4,{'stroke-dasharray':'12 8'});
   ln('M-70 78H70M-70 84H70','#6F8064',2)}],
 ['tumpukan naskah',()=>{const L=[['#24534B',-70],[K.cream,-36],['#E4B356',-2],[K.red,32]];
   L.forEach(([c,y],i)=>{pp(`M-78 ${y}H78V${y+30}H-78Z`,c,[c],10,0);ln(`M-66 ${y+15}H66`,i==1?'#B9AE98':'#F7F2EA',3,{opacity:.9,'stroke-dasharray':i%2?'':'60 10 90 8'})})}],
 ['tas kanvas BM',()=>{pp('M-30 -66L4 -96L40 -70L18 -40Z','#FFFFFF',[],0);ln('M4 -78l18 12M0 -70l18 12',INK,1.5);
   ln('M-40 -40C-40 -96 40 -96 40 -40',  '#BFAF92',5);pp('M-64 -44H64L72 92H-72Z','#E8DCC4',['#DCCDB0'],30);txt(0,40,34,K.red,'BM')}],
 ['sepatu kanvas',()=>{pp('M-84 22C-84 -10 -62 -30 -32 -30C-2 -30 8 -10 40 -6C72 -2 88 10 88 30V40H-84Z','#EFE6D4',['#E2D6BE'],30);
   pp('M-88 36H92V54H-88Z','#FBF7EE',[],0);ln('M-86 46H90','#D9CDB6',2);
   for(const x of [-30,-14,2])ln(`M${x} -24l10 18M${x+10} -24l-10 18`,K.red,3);pp('M-40 -40Q-26 -52 -6 -36L-10 -26H-38Z','#E2D6BE',[],0)}]]
};

/* ================= ALAM ================= */
const ALAM=[
 ['pohon rindang',()=>{pp('M-12 110L-8 0H8L12 110Z',K.brown,['#5A3324'],10);
   pp('M-92 10C-110 -40 -70 -96 -20 -96C10 -120 70 -100 84 -60C112 -40 104 10 76 24C50 44 -60 46 -92 10Z','#2E6248',['#24573F','#163B2B','#3C7556'],90,.6);
   ln(ov(0,60,12,4),K.red,3);thread('M10 62C24 74 20 90 32 100')}],
 ['cemara',()=>{pp('M-8 110V70H8V110Z',K.brown,[],0);
   for(const [y,w] of [[-100,40],[-60,64],[-14,88]])pp(`M0 ${y}L${w} ${y+92}H${-w}Z`,K.teal,['#183B37','#2A5C52'],40,1.4);
   pp('M-10 -112H10V-96H-10Z','#F1E6D2',[],0,0,false)}],
 ['pohon gugur',()=>{pp('M-10 110L-8 10H8L10 110Z',K.brown,[],0);ln('M0 40L-30 6M0 26L28 -4',K.brown,5);
   pp('M-86 0C-100 -50 -60 -92 -10 -90C40 -104 92 -70 86 -24C100 10 60 34 20 26C-10 40 -70 34 -86 0Z',K.orange,['#D9622E','#F3A066','#C8321E'],90,.6);
   for(const [x,y] of [[-60,70],[44,86],[70,50]])pp(`M${x} ${y}q8 -10 16 0q-8 10 -16 0Z`,'#D9622E',[],0,0,false)}],
 ['gunung',()=>{pp('M-130 96L-44 -60L-6 4L40 -86L130 96Z',K.teal,['#183B37','#2A5C52','#24534B'],80,1.1);
   pp('M40 -86L60 -46L48 -50L38 -38L26 -50L20 -46Z',K.cream,[],0);pp('M-44 -60L-30 -34L-40 -36L-48 -28L-56 -40Z',K.cream,[],0);
   ln('M-40 96C-10 70 -30 40 6 20C30 6 20 -30 40 -60',K.red,2.6,{'stroke-dasharray':'8 7'})}],
 ['awan',()=>{pp('M-100 40C-120 40 -122 6 -96 0C-100 -30 -60 -44 -40 -26C-30 -60 30 -66 44 -30C70 -44 104 -20 96 8C120 14 116 42 96 42Z','#FBF7EE',['#EFE6D6'],30);
   pp('M-40 80C-52 80 -52 62 -38 60C-36 44 -10 40 0 52C12 44 34 50 30 64C44 66 42 82 30 82Z','#FBF7EE',['#EFE6D6'],12)}],
 ['matahari',()=>{pp(ov(0,0,54,54),K.tur,['#E4B356',K.tur2],40);for(let i=0;i<12;i++){const a=i*Math.PI/6;ln(`M${70*Math.cos(a)} ${70*Math.sin(a)}L${92*Math.cos(a)} ${92*Math.sin(a)}`,K.tur2,5)}
   ln('M-18 4q6 6 12 0M8 4q6 6 12 0',INK,2.6);blsh(-26,16);blsh(28,16)}],
 ['bunga',()=>{for(const [x,h,c] of [[-40,90,K.red],[10,120,'#E0803E'],[54,80,K.red]]){ln(`M${x} 100C${x-6} ${100-h/2} ${x+8} ${100-h*.7} ${x} ${100-h}`,'#4F6B4A',4);
   pp(`M${x-14} 76Q${x-20} 60 ${x-6} 62`,'#6F8064',[],0,0,false);
   for(let i=0;i<5;i++){const a=i*Math.PI*2/5,cx=x+14*Math.cos(a),cy=100-h+14*Math.sin(a);pp(ov(cx,cy,13,13),c,[c],6,0,false)}pp(ov(x,100-h,8,8),K.tur,[],0)}}],
 ['semak',()=>{pp('M-110 70C-120 20 -80 -16 -40 -6C-30 -46 30 -50 46 -10C86 -24 120 20 106 70Z','#5F7A58',['#4F6B4A','#7D8E72','#6F8064'],80,.4);
   for(const [x,y] of [[-60,20],[-20,-10],[30,10],[70,40],[0,40],[-80,50]])pp(ov(x,y,6,6),K.red,[],0,0,false)}],
 ['batu',()=>{pp('M-100 70C-110 30 -80 -10 -40 -14C-6 -18 20 20 16 70Z',K.grey,['#8A857C','#ABA69C'],40);pp('M10 70C6 40 30 14 60 16C90 18 104 46 100 70Z','#ABA69C',['#9C978E'],30);
   ln('M-60 10q10 6 20 0',INK,1.6,{opacity:.4});pp('M-120 74H120V82H-120Z','#C9BFA9',[],0,0,false)}]];

/* ================= RUANGAN & KANTOR ================= */
const RUANG=[
 ['meja kerja',()=>{pp('M-110 -10H110V8H-110Z',K.brown,['#5A3324'],20);for(const x of [-100,92])pp(`M${x} 8H${x+8}V96H${x}Z`,K.brown2,[],0);
   pp('M30 8H96V80H30Z','#7A4733',['#6E4130'],12);ln('M30 44H96',INK,2);for(const y of [26,62])pp(ov(63,y,6,3),K.tur,[],0,0,false);
   pp('M-70 -50H-14V-10H-70Z','#FBF7EE',[],0);pp('M40 -40H60V-10H40Z',K.red,[],0)}],
 ['kursi',()=>{pp('M-50 -100H50V-10H-50Z',K.teal,['#183B37','#2A5C52'],40);pp('M-60 -10H60V12H-60Z',K.teal2,[],0);
   for(const x of [-54,46])pp(`M${x} 12H${x+8}V100H${x}Z`,K.brown,[],0);ln('M-30 -70H30',K.red,3,{'stroke-dasharray':'8 6'})}],
 ['lampu meja',()=>{pp('M-50 96H50V84C30 76 -30 76 -50 84Z',K.teal,[],0);ln('M0 80L-24 10L20 -50',INK,5);pp('M0 -86L64 -40L40 -16Z',K.tur,[K.tur2],20);
   el('path',{d:'M52 -28L110 70H-10Z',fill:'#F7C65A',opacity:.22,filter:'url(#blur)'})}],
 ['rak buku',()=>{pp('M-90 -110H90V110H-90Z',K.brown,['#5A3324'],30);pp('M-80 -100H80V100H-80Z','#4E2C20',[],0,0,false);
   const cs=[K.red,K.teal,K.tur,K.cream,K.sage,K.rust,K.blue];let s=11;
   for(const y of [-100,-34,32]){let x=-78;ln(`M-80 ${y+64}H80`,K.brown,6);while(x<70){const w=12+((s=s*7%31)%10),h=40+(s%18);pp(`M${x} ${y+62-h}h${w}v${h}h${-w}Z`,cs[s%7],[],0,0,false);ln(`M${x+2} ${y+64-h+8}h${w-4}`,'#F7F2EA',1.4,{opacity:.6});x+=w+2}}}],
 ['jendela',()=>{pp('M-80 -100H80V90H-80Z',K.blue,['#BFD5E0','#98B8CA'],40);ln('M0 -100V90M-80 -6H80','#FBF7EE',8);el('path',{d:'M-80 -100H80V90H-80Z',fill:'none',stroke:'#FBF7EE','stroke-width':10});
   pp('M-100 -112C-90 -40 -96 40 -84 100H-60C-70 20 -66 -60 -64 -112Z',K.red,[K.red2],20);pp('M100 -112C90 -40 96 40 84 100H60C70 20 66 -60 64 -112Z',K.red,[K.red2],20);
   pp('M-90 90H90V104H-90Z','#FBF7EE',[],0);pp('M30 64H54V90H30Z',K.rust,[],0);pp('M42 64C30 40 34 30 42 40C46 26 58 36 48 64Z','#5F7A58',[],0,0,false)}],
 ['pintu',()=>{pp('M-60 -116H60V110H-60Z',K.teal,['#183B37','#2A5C52'],50,1.5);for(const y of [-100,-10])pp(`M-44 ${y}H44V${y+76}H-44Z`,'#24534B',[],0);
   pp(ov(40,6,6,6),K.tur,[],0);pp('M-70 110H70V118H-70Z','#C9BFA9',[],0,0,false);ln('M-30 -60h60M-30 -50h40',K.cream,2)}],
 ['tanaman pot',()=>{pp('M-40 30H40L30 104H-30Z',K.rust,['#A23E24'],20);pp('M-46 22H46V36H-46Z','#9E3A22',[],0);
   for(const [a,l] of [[-1.9,90],[-1.4,110],[-1.1,86],[-2.3,80],[-0.7,70]]){const x=l*Math.cos(a),y=24+l*Math.sin(a);ln(`M0 26Q${x*.3} ${y*.5} ${x} ${y}`,'#4F6B4A',3);
    pp(`M${x} ${y}C${x-26} ${y-10} ${x-20} ${y-40} ${x} ${y-36}C${x+20} ${y-40} ${x+26} ${y-10} ${x} ${y}Z`,'#3C7556',['#2E6248','#4F8A64'],10,0)}}],
 ['mesin ketik',()=>{pp('M-60 -70H60V-40H-60Z','#FBF7EE',[],0);ln('M-46 -60H40M-46 -50H20',INK,1.4,{opacity:.5});
   pp('M-96 -40H96L110 70H-110Z',K.teal,['#183B37','#2A5C52'],40);pp('M-100 -44H100V-30H-100Z','#163B37',[],0);
   for(let r=0;r<3;r++)for(let i=0;i<8-r;i++)pp(ov(-70+r*10+i*20,4+r*20,7,6),K.cream,[],0,0,false);pp('M-44 56H44V64H-44Z',K.cream,[],0,0,false);pp(ov(-104,-36,10,10),K.red,[],0)}],
 ['laptop',()=>{pp('M-74 -80H74V20H-74Z','#3A3E3F',[],0);pp('M-66 -72H66V12H-66Z','#F7F2EA',[],0,0,false);
   for(const [y,w] of [[-56,90],[-44,110],[-32,70],[-20,100]])ln(`M-52 ${y}h${w}`,'#B9AE98',3);ln('M-52 -4h40',K.red,3);
   pp('M-96 20H96L110 40H-110Z','#9C978E',['#8A857C'],10)}],
 ['cangkir kopi',()=>{pp('M-50 -40H50L40 60C36 76 -36 76 -40 60Z',K.cream,['#E5D7BE'],20);el('path',{d:'M48 -20C80 -20 80 30 44 30',stroke:INK,'stroke-width':8,fill:'none',opacity:.7});el('path',{d:'M48 -20C80 -20 80 30 44 30',stroke:K.cream,'stroke-width':5,fill:'none'});
   pp(ov(0,-40,50,9),'#5A3324',[],0);ln('M-50 0H48',K.red,5);ln('M-14 -60c-10 -14 10 -24 0 -40M10 -60c-10 -14 10 -24 0 -40',INK,2,{opacity:.4});pp(ov(0,78,66,8),'#E5D7BE',[],0)}],
 ['jam dinding',()=>{pp(ov(0,0,80,80),K.rust,[],0);pp(ov(0,0,68,68),K.paper,['#F1E6D2'],10);for(let i=0;i<12;i++){const a=i*Math.PI/6;ln(`M${56*Math.cos(a)} ${56*Math.sin(a)}L${62*Math.cos(a)} ${62*Math.sin(a)}`,INK,3)}
   ln('M0 0V-44',INK,4);ln('M0 0L30 10',K.red,3);pp(ov(0,0,5,5),INK,[],0,0,false)}],
 ['papan naskah',()=>{pp('M-110 -84H110V84H-110Z','#C99A66',['#B98A58','#D6A872'],60);el('path',{d:'M-110 -84H110V84H-110Z',fill:'none',stroke:K.brown,'stroke-width':8});
   const N=[[-70,-40,K.paper],[10,-50,'#F7C65A'],[70,10,K.paper],[-40,40,'#F7C65A'],[30,48,K.paper]];
   thread('M-70 -50L10 -60L70 0L30 38L-40 30L-70 -50');N.forEach(([x,y,c])=>{pp(`M${x-22} ${y-18}H${x+22}V${y+18}H${x-22}Z`,c,[],0);ln(`M${x-14} ${y-2}h26M${x-14} ${y+6}h18`,INK,1.4,{opacity:.5});pp(ov(x,y-12,4,4),K.red,[],0,0,false)})}]];

/* ================= BENDA ================= */
const BENDA=[
 ['buku terbuka',()=>{pp('M0 -50C-40 -64 -80 -60 -110 -46V60C-80 46 -40 44 0 58Z',K.paper,['#F1E6D2'],10);pp('M0 -50C40 -64 80 -60 110 -46V60C80 46 40 44 0 58Z',K.paper,['#F1E6D2'],10);
   for(const y of [-30,-14,2,18])ln(`M-90 ${y}q40 -8 76 0M14 ${y}q40 -8 76 0`,'#B9AE98',2);ln('M0 -50V58',INK,2);ln('M0 -50C8 0 -6 60 6 100',K.red,3)}],
 ['tumpukan buku',()=>{const B=[[K.teal,-80,8],[K.red,-48,-6],[K.tur,-16,4],[K.sage,16,-4],[K.rust,48,2]];
   B.forEach(([c,y,dx])=>{pp(`M${-80+dx} ${y}H${80+dx}V${y+30}H${-80+dx}Z`,c,[c],8);pp(`M${70+dx} ${y+4}H${80+dx}V${y+26}H${70+dx}Z`,K.paper,[],0,0,false);ln(`M${-60+dx} ${y+15}h40`,'#F7F2EA',2,{opacity:.8})})}],
 ['amplop surat',()=>{pp('M-100 -60H100V64H-100Z',K.cream,['#E5D7BE'],20);ln('M-100 -60L0 10L100 -60',INK,2.2,{opacity:.6});ln('M-100 64L-30 0M100 64L30 0',INK,1.6,{opacity:.4});
   pp(ov(0,10,16,16),K.red,[K.red2],8);txt(0,16,14,'#F7F2EA','BM');pp('M56 -50H86V-20H56Z',K.tur,[],0)}],
 ['gulungan benang',()=>{pp('M-40 -80H40V-64H-40Z',K.brown,[],0);pp('M-40 64H40V80H-40Z',K.brown,[],0);pp('M-32 -64H32V64H-32Z',K.red,[K.red2,'#DA4A30'],40,0);
   for(let y=-56;y<60;y+=8)ln(`M-32 ${y}q32 6 64 0`,K.red2,1.4,{opacity:.6});thread('M32 30C70 40 60 80 100 86C120 90 120 70 110 60')}],
 ['gunting',()=>{ln('M-70 -60L50 40M-70 60L50 -40','#B9B5AE',9);pp(ov(-84,-70,20,14),K.red,[],0);pp(ov(-84,70,20,14),K.red,[],0);pp(ov(-84,-70,10,6),K.paper,[],0,0,false);pp(ov(-84,70,10,6),K.paper,[],0,0,false);pp(ov(2,0,6,6),INK,[],0,0,false)}],
 ['lilin',()=>{pp('M-22 -30H22V90H-22Z',K.cream,['#E5D7BE'],10);pp('M-50 90H50V104H-50Z',K.tur,[],0);ln('M0 -30v-14',INK,2);
   el('path',{d:'M0 -96C14 -74 12 -54 0 -46C-12 -54 -14 -74 0 -96Z',fill:'#F7C65A'});el('path',{d:'M0 -78C6 -66 6 -56 0 -52C-6 -56 -6 -66 0 -78Z',fill:'#E0803E'});
   el('circle',{cx:0,cy:-64,r:50,fill:'#F7C65A',opacity:.2,filter:'url(#blur)'});ln('M-22 -20q-4 20 0 30',K.paper,3)}],
 ['payung',()=>{pp('M-110 0C-100 -76 100 -76 110 0C90 -12 70 -12 56 0C36 -12 18 -12 0 0C-18 -12 -36 -12 -56 0C-70 -12 -90 -12 -110 0Z',K.red,[K.red2,'#DA4A30'],50);
   ln('M0 -66V80C0 100 -26 100 -26 84',K.brown,5);for(const x of [-56,0,56])ln(`M${x} 0L0 -66`,K.red2,1.6,{opacity:.6})}],
 ['kacamata',()=>{for(const x of [-46,46]){pp(ov(x,0,38,32),K.blue,[],0,0,false);el('path',{d:ov(x,0,38,32),fill:'none',stroke:K.brown2,'stroke-width':6})}
   ln('M-8 -4q8 -10 16 0',K.brown2,6);ln('M-84 -6L-110 -18M84 -6L110 -18',K.brown2,5);ln('M-58 -14l14 -8M34 -14l14 -8','#FBF7EE',3)}],
 ['naskah & stempel',()=>{pp('M-90 -90H40V90H-90Z',K.paper,[],0);for(let y=-66;y<70;y+=14)ln(`M-74 ${y}h${80-(y%28?20:0)}`,'#B9AE98',2);
   el('circle',{cx:-10,cy:50,r:26,fill:'none',stroke:K.red,'stroke-width':4,opacity:.8});txt(-10,56,15,K.red,'BM');
   pp('M54 -20H94V10H54Z',K.brown,[],0);pp('M64 -60H84V-20H64Z',K.rust,[],0);pp('M48 10H100V22H48Z','#3A3E3F',[],0)}]];

/* ================= HEWAN ================= */
const HEWAN=[
 ['kucing',()=>{pp('M-50 90C-62 30 -40 -10 0 -10C40 -10 62 30 50 90Z',K.orange,['#D9622E','#F3A066'],40,1.4);
   el('path',{d:'M46 80C96 80 100 30 76 20',stroke:K.orange,'stroke-width':14,fill:'none','stroke-linecap':'round'});
   pp('M-40 -40L-44 -96L-8 -76Z',K.orange,[],0);pp('M40 -40L44 -96L8 -76Z',K.orange,[],0);pp(ov(0,-46,46,40),K.orange,['#D9622E','#F3A066'],30);
   eyeD(-16,-50);eyeD(16,-50);pp('M-4 -36H4L0 -31Z',K.pink,[],0,0,false);ln('M-24 -34h-24M-24 -28l-22 6M24 -34h24M24 -28l22 6',INK,1.4,{opacity:.6});blsh(-28,-36);blsh(28,-36);
   pp(ov(-84,76,20,20),K.red,[K.red2],10);thread('M-66 84C-40 100 -10 92 10 100')}],
 ['anjing',()=>{pp('M-46 90C-56 30 -36 -6 0 -6C36 -6 56 30 46 90Z','#C99A66',['#B98A58','#D6A872'],40);
   pp(ov(0,-44,44,40),'#C99A66',['#D6A872'],24);pp('M-40 -70C-70 -70 -70 -10 -50 -14C-40 -30 -36 -50 -40 -70Z',K.brown,[],0);pp('M40 -70C70 -70 70 -10 50 -14C40 -30 36 -50 40 -70Z',K.brown,[],0);
   pp(ov(0,-26,18,13),K.cream,[],0,0,false);pp(ov(0,-34,8,6),'#1C1A1A',[],0,0,false);eyeD(-16,-52);eyeD(16,-52);ln('M-6 -22q6 6 12 0',INK,2);
   pp('M-34 -4Q0 10 34 -4V6Q0 20 -34 6Z',K.red,[],0);pp(ov(0,14,6,6),K.tur,[],0,0,false)}],
 ['burung',()=>{ln('M-110 60C-40 50 40 64 110 54',K.brown,6);pp(ov(0,6,52,46),K.teal,['#183B37','#2A5C52'],30);pp('M-10 10C-30 40 10 54 34 30C30 10 10 4 -10 10Z',K.rust,[],0,0,false);
   pp('M-50 0L-96 -14L-60 24Z',K.teal2,[],0);pp('M46 -12L70 -4L46 4Z',K.tur,[],0);eyeD(30,-16,4);ln('M-6 52v10M10 52v10',INK,2.4);thread('M70 -4C90 10 84 30 100 40')}],
 ['kelinci',()=>{pp('M-22 -60C-36 -130 -10 -140 -6 -64Z',K.paper,[],0);pp('M22 -60C36 -130 10 -140 6 -64Z',K.paper,[],0);ln('M-18 -70C-24 -110 -14 -120 -12 -76M18 -70C24 -110 14 -120 12 -76',K.pink,4,{opacity:.6});
   pp('M-48 90C-58 30 -36 0 0 0C36 0 58 30 48 90Z',K.paper,['#F1E6D2'],20);pp(ov(0,-34,40,36),K.paper,['#F1E6D2'],10);
   eyeD(-14,-38,4.5);eyeD(14,-38,4.5);pp('M-4 -24H4L0 -19Z',K.pink,[],0,0,false);blsh(-24,-24);blsh(24,-24);pp(ov(54,84,12,12),K.paper,[],0)}],
 ['ikan koi',()=>{pp('M-80 0C-50 -46 40 -46 70 0C40 46 -50 46 -80 0Z',K.paper,[],20);for(const [x,y,r] of [[-30,-14,16],[10,8,14],[40,-8,10]])pp(ov(x,y,r,r*.8),K.orange,[],0,0,false);
   pp('M70 0L112 -34L104 0L112 34Z',K.orange,['#D9622E'],10);pp('M-10 30L10 56L20 30Z',K.orange,[],0);eyeD(-56,-6,4);
   for(const [x,y,r] of [[-100,-30,6],[-110,-54,4],[-96,-74,3]])el('circle',{cx:x,cy:y,r,fill:'none',stroke:K.blue,'stroke-width':2})}],
 ['kupu-kupu',()=>{pp('M0 0C-30 -90 -110 -60 -90 -10C-80 10 -30 10 0 0Z',K.red,[K.red2],20);pp('M0 0C30 -90 110 -60 90 -10C80 10 30 10 0 0Z',K.red,[K.red2],20);
   pp('M0 4C-20 60 -80 60 -70 20Z',K.rust,[],0);pp('M0 4C20 60 80 60 70 20Z',K.rust,[],0);for(const x of [-56,56])pp(ov(x,-36,12,12),K.tur,[],0,0,false);
   pp('M-5 -30H5V40H-5Z','#2A1A14',[],0,0,false);ln('M-2 -30C-10 -60 -24 -70 -30 -66M2 -30C10 -60 24 -70 30 -66',INK,2)}],
 ['burung hantu',()=>{ln('M-100 80H100',K.brown,7);pp('M-56 76C-70 10 -60 -60 0 -64C60 -60 70 10 56 76Z',K.brown,['#5A3324','#7A4733'],50);
   pp('M-40 -60L-50 -90L-20 -64Z',K.brown,[],0);pp('M40 -60L50 -90L20 -64Z',K.brown,[],0);pp(ov(0,30,34,40),'#C99A66',[],12);
   for(const x of [-22,22]){pp(ov(x,-24,20,20),K.cream,[],0);eyeD(x,-24,7)}pp('M-6 -8L6 -8L0 4Z',K.tur,[],0);
   pp('M-30 40H30V64H-30Z',K.teal,[],0);ln('M-30 52H30',K.paper,2)}],
 ['kura-kura',()=>{pp(ov(-90,40,26,22),'#99A88C',[],0);for(const x of [-56,40])pp(`M${x} 50h18v26h-18Z`,'#99A88C',[],0);
   pp('M-70 56C-70 -30 70 -30 74 56Z','#4F6B4A',['#3C5A3A','#6F8064'],40);for(const [x,y] of [[-30,20],[20,14],[-4,-10],[48,36],[-52,40]])pp(`M${x-14} ${y}l14 -10l14 10l-6 14h-16Z`,'#6F8064',[],0,0,false);
   pp('M-78 56H82V66H-78Z','#99A88C',[],0);eyeD(-98,34,4);ln('M-110 48q6 4 12 0',INK,1.8);thread('M74 56C96 60 100 80 118 84')}],
 ['badak',()=>{pp('M-90 30C-96 -26 -40 -50 20 -44C70 -40 92 -10 92 40C92 70 60 80 30 76H-60C-84 76 -90 60 -90 30Z',K.grey,['#8A857C','#ABA69C'],60,.2);
   for(const x of [-70,-40,30,60])pp(`M${x} 70h22v30h-22Z`,'#8A857C',[],0);
   pp('M80 -20C120 -20 130 30 112 50C100 60 82 50 80 40Z',K.grey,['#ABA69C'],10);pp('M110 -6L126 -46L128 0Z',K.cream,[],0);pp('M94 -16L100 -36L104 -18Z',K.cream,[],0);
   pp('M76 -18L80 -40L90 -22Z','#8A857C',[],0);eyeD(96,4,3.6);ln('M-90 20C-100 20 -104 30 -108 40',INK,2);ln('M-20 -30Q0 -20 20 -30',K.red,3,{'stroke-dasharray':'8 6'})}]];

const SHEETS={
 aksesoris:{t:'Aksesoris <i>Utas &amp; Sulam.</i>',s:'BARANG KHAS KARAKTER · GAYA BENANG MERAH'},
 alam:{t:'Aset <i>Alam.</i>',s:'POHON, GUNUNG & LANSKAP · GAYA BENANG MERAH',items:ALAM,cols:3},
 ruang:{t:'Ruangan &amp; <i>Kantor.</i>',s:'PERABOT & SUASANA REDAKSI · GAYA BENANG MERAH',items:RUANG,cols:3},
 benda:{t:'Benda-<i>benda.</i>',s:'BARANG SEHARI-HARI · GAYA BENANG MERAH',items:BENDA,cols:3},
 hewan:{t:'Teman <i>Hewan.</i>',s:'HEWAN PENDAMPING · GAYA BENANG MERAH',items:HEWAN,cols:3}};
