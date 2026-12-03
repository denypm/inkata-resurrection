/* Aset tambahan untuk Ensiklopedia Benang Merah. Bergantung pada lib.js + aset.js */
const SKYB=['#BFD5E0','#98B8CA'];
const BUMI2=[
 ['sungai',()=>{pp('M-120 -70H120V90H-120Z','#7D8E72',['#6F8064','#99A88C'],40);
   pp('M-30 -70C0 -30 -60 10 -24 44C6 72 -20 90 -10 90H64C40 70 70 36 30 8C2 -16 40 -44 26 -70Z',K.blue,SKYB,30);
   for(const [x,y] of [[-10,-40],[0,20],[30,60]])ln(`M${x-10} ${y}q10 -5 20 0`,'#FBF7EE',2.4);pp(ov(-80,40,10,7),K.grey,[],0);pp(ov(90,-20,8,6),K.grey,[],0)}],
 ['ombak laut',()=>{pp('M-120 10C-100 -40 -56 -40 -48 -6C-36 -50 14 -50 16 -6C24 -50 76 -50 82 -6C92 -40 120 -30 120 10V90H-120Z','#2F6E8A',['#3B7F9C','#245A72'],50);
   pp('M-120 50C-80 30 -40 60 0 44C40 30 80 60 120 44V90H-120Z','#245A72',[],0);
   for(const x of [-84,-16,50])ln(`M${x-10} -18c8 -20 34 -16 30 2c-2 8 -12 8 -12 0`,'#FBF7EE',3.4)}],
 ['pohon kelapa',()=>{pp('M-110 90C-60 60 60 60 110 90Z','#E8D3A6',['#DCC290'],14);
   ln('M10 80C0 30 -10 -20 6 -70',K.brown,14);for(let y=60;y>-60;y-=18)ln(`M${-4+(80-y)*-.02} ${y}h18`,'#4E2C20',2);
   for(const [a,l] of [[-2.8,90],[-2.2,96],[-1.4,80],[-0.6,96],[-0.1,90]]){const x=6+l*Math.cos(a),y=-72+l*Math.sin(a)+40;
     pp(`M6 -72Q${(6+x)/2} ${-110} ${x} ${y}Q${(6+x)/2+6} ${-86} 6 -64Z`,'#3C7556',['#2E6248','#4F8A64'],12,a)}
   for(const x of [-4,12])pp(ov(x,-60,8,8),'#7A4733',[],0)}],
 ['sawah',()=>{const R=[['#9FB86A',-70],['#86A35A',-30],['#6F8F4A',10],['#5F7A40',50]];
   R.forEach(([c,y])=>{pp(`M-120 ${y}C-60 ${y-14} 60 ${y+10} 120 ${y-6}V${y+40}H-120Z`,c,[c],20);for(let x=-104;x<110;x+=18)ln(`M${x} ${y+22}l-3 -10M${x} ${y+22}l3 -10`,'#4F6B3A',1.6)});
   pp(ov(70,-90,14,14),K.tur,[],0,0,false)}],
 ['kaktus',()=>{pp('M-40 40H40L30 104H-30Z',K.rust,['#A23E24'],14);pp('M-46 32H46V46H-46Z','#9E3A22',[],0);
   pp('M-18 36V-80C-18 -100 18 -100 18 -80V36Z','#4F8A64',['#3C7556'],20);pp('M-18 -20H-46V-56C-46 -68 -32 -68 -32 -56V-34H-18Z','#4F8A64',[],0);pp('M18 0H44V-40C44 -52 30 -52 30 -40V-14H18Z','#4F8A64',[],0);
   for(const y of [-60,-30,0])ln(`M-6 ${y}l-4 -4M6 ${y+12}l4 -4`,'#F1E6D2',1.6);pp(ov(0,-96,10,8),K.red,[],0)}],
 ['jamur',()=>{pp('M-58 100C-54 60 -50 20 -40 0H-10C-6 40 -10 70 -6 100Z',K.cream,['#E5D7BE'],8);pp('M-100 6C-100 -60 10 -60 14 6Z',K.red,[K.red2],30);
   for(const [x,y,r] of [[-70,-20,8],[-36,-36,9],[-6,-14,7],[-50,-4,5]])pp(ov(x,y,r,r*.8),K.paper,[],0,0,false);
   pp('M40 100C42 80 42 60 46 50H64C66 70 64 86 66 100Z',K.cream,[],0);pp('M20 54C22 20 90 20 92 54Z','#E0803E',[],10)}],
 ['daun gugur',()=>{const L=[[-50,-20,-.5,K.orange],[30,-40,.6,K.red],[10,40,-.2,K.tur]];
   L.forEach(([x,y,a,c])=>{const g=el('g',{transform:`translate(${x} ${y}) rotate(${a*57})`});const k=P;P=g;pp('M0 -54C40 -30 40 30 0 54C-40 30 -40 -30 0 -54Z',c,[c],10);ln('M0 -50V64',INK,2);for(const t of [-30,-10,10,30])ln(`M0 ${t}l20 -14M0 ${t}l-20 -14`,INK,1.4,{opacity:.4});P=k})}]];

const LANGIT2=[
 ['bulan sabit',()=>{pp('M20 -82A84 84 0 1 0 20 82A100 100 0 0 1 20 -82Z','#F2D98A',['#E4C46A'],20);ln('M-30 -4q8 8 16 0',INK,2.4);blsh(-30,16);
   for(const [x,y,s] of [[70,-60,10],[90,10,7],[60,70,9]])star(x,y,s,K.tur)}],
 ['bintang',()=>{const st=(cx,cy,R)=>{let d='';for(let i=0;i<10;i++){const r=i%2?R*.45:R,a=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(cx+r*Math.cos(a))+' '+(cy+r*Math.sin(a))}return d+'Z'};
   pp(st(-20,0,66),K.tur,['#E4B356',K.tur2],20);pp(st(70,-60,26),'#F2D98A',[],0);pp(st(64,60,20),'#F2D98A',[],0);star(-90,-70,10,K.tur);ln('M-20 0',INK)}],
 ['awan hujan',()=>{pp('M-100 10C-120 10 -120 -26 -94 -30C-96 -64 -56 -76 -36 -56C-24 -94 34 -96 46 -58C76 -72 106 -46 98 -20C120 -14 116 12 96 12Z','#9C978E',['#8A857C','#ABA69C'],30);
   for(const [x,y] of [[-70,40],[-30,56],[10,34],[50,60],[84,38],[-50,84],[30,90]])ln(`M${x} ${y}l-6 16`,'#6F9DB8',4)}],
 ['petir',()=>{pp('M-100 0C-120 0 -120 -36 -94 -40C-96 -74 -56 -86 -36 -66C-24 -104 34 -106 46 -68C76 -82 106 -56 98 -30C120 -24 116 2 96 2Z','#6E6A64',['#5A5650'],30);
   pp('M4 0L-30 56H-4L-20 104L36 36H8L26 0Z','#F7C65A',['#E4B356'],6)}],
 ['pelangi',()=>{[[K.red,96],[K.orange,82],[K.tur,68],[K.sage,54],[K.blue,40]].forEach(([c,r])=>el('path',{d:`M${-r} 60A${r} ${r} 0 0 1 ${r} 60`,stroke:c,'stroke-width':14,fill:'none'}));
   for(const x of [-90,90])pp(`M${x-40} 76C${x-46} 50 ${x-16} 44 ${x-6} 56C${x+4} 40 ${x+34} 44 ${x+36} 66C${x+50} 66 ${x+50} 80 ${x+40} 80H${x-36}Z`,'#FBF7EE',['#EFE6D6'],8)}],
 ['salju',()=>{const flake=(x,y,r)=>{for(let i=0;i<3;i++){const a=i*Math.PI/3;ln(`M${x-r*Math.cos(a)} ${y-r*Math.sin(a)}L${x+r*Math.cos(a)} ${y+r*Math.sin(a)}`,'#6F9DB8',3)}pp(ov(x,y,4,4),'#FBF7EE',[],0,0,false)};
   flake(-50,-50,30);flake(40,-20,22);flake(-10,20,16);flake(70,-80,12);pp('M-120 100C-80 60 -30 70 0 80C40 60 90 64 120 100Z','#FBF7EE',['#EFE6D6'],14)}],
 ['senja',()=>{const id='sj'+cid++;const cp=el('clipPath',{id});el('path',{d:'M-110 -90H110V80H-110Z'},cp);const g=el('g',{'clip-path':`url(#${id})`});const k=P;P=g;
   [['#F3A066',-90],['#E8743B',-40],['#D9622E',0],['#C8321E',40]].forEach(([c,y])=>pp(`M-110 ${y}H110V${y+60}H-110Z`,c,[c],10,0,false));pp(ov(0,40,46,46),'#F7C65A',[],0,0,false);
   pp('M-110 40H110V80H-110Z','#3B4A5C',['#2F3C4C'],10,0,false);for(const y of [52,64])ln(`M-30 ${y}h60`,'#F7C65A',3,{opacity:.6});P=k;el('path',Object.assign({d:'M-110 -90H110V80H-110Z'},OL))}],
 ['planet',()=>{el('ellipse',{cx:0,cy:0,rx:100,ry:24,fill:'none',stroke:K.tur,'stroke-width':10,transform:'rotate(-14)'});pp(ov(0,0,56,56),K.rust,['#A23E24','#C4573A'],30);
   ln('M-50 -14q50 10 100 -6M-54 14q50 10 104 -4',K.rust2,4);el('path',{d:'M-97 10A100 24 0 0 0 97 -10',stroke:K.tur,'stroke-width':10,fill:'none',transform:'rotate(-14)'});star(-90,-70,8,K.tur);star(80,70,6,K.tur)}]];

const BENDA2=[
 ['pena bulu & tinta',()=>{pp('M-80 40H-10V100H-80Z','#24534B',[],0);pp('M-70 24H-20V40H-70Z','#163B37',[],0);pp('M-80 54H-10V70H-80Z',K.cream,[],0,0,false);
   pp('M-40 30C-10 -40 40 -90 90 -100C70 -60 30 -10 -34 36Z',K.paper,['#EFE6D6'],10);ln('M-38 34L80 -94',INK,1.6);for(let i=0;i<6;i++)ln(`M${-10+i*16} ${-6-i*16}l${10} ${4}`,'#CDBFA4',1.4);ln('M-40 30l-8 14',K.red,4)}],
 ['bohlam ide',()=>{el('circle',{cx:0,cy:-24,r:80,fill:'#F7C65A',opacity:.25,filter:'url(#blur)'});pp('M-50 -30C-50 -90 50 -90 50 -30C50 0 24 10 22 40H-22C-24 10 -50 0 -50 -30Z','#F7E3A0',['#F7C65A'],14);
   ln('M-10 40V0l10 -14l10 14V40',K.tur2,2);pp('M-24 40H24V74H-24Z','#9C978E',[],0);for(const y of [50,62])ln(`M-24 ${y}H24`,INK,1.6);
   for(let i=0;i<5;i++){const a=-Math.PI+i*Math.PI/4;ln(`M${70*Math.cos(a)} ${-30+70*Math.sin(a)}L${90*Math.cos(a)} ${-30+90*Math.sin(a)}`,K.tur2,4)}}],
 ['jam pasir',()=>{pp('M-60 -96H60V-80H-60Z',K.brown,[],0);pp('M-60 80H60V96H-60Z',K.brown,[],0);for(const x of [-52,46])pp(`M${x} -80h6v160h-6Z`,K.brown2,[],0,0,false);
   pp('M-40 -80H40C40 -30 8 -10 4 0C8 10 40 30 40 80H-40C-40 30 -8 10 -4 0C-8 -10 -40 -30 -40 -80Z','#E5EEF1',[],0);
   pp('M-30 -60H30C26 -36 6 -20 0 -10C-6 -20 -26 -36 -30 -60Z',K.tur,[],0,0,false);pp('M-36 80C-30 50 30 50 36 80Z',K.tur,[],0,0,false);ln('M0 -4V60',K.tur2,1.6)}],
 ['kunci tua',()=>{el('circle',{cx:-56,cy:0,r:30,fill:'none',stroke:'#C9922F','stroke-width':12});pp('M-26 -8H90V8H-26Z',K.tur,['#C9922F'],10);
   pp('M60 8H72V36H60Z','#C9922F',[],0);pp('M80 8H90V28H80Z','#C9922F',[],0);thread('M-60 -30C-80 -70 -40 -80 -40 -50C-40 -30 -70 -40 -90 -70')}],
 ['paket buku',()=>{pp('M-90 -30L0 -60L90 -30V60L0 90L-90 60Z','#C99A66',['#B98A58','#D6A872'],30);ln('M-90 -30L0 0L90 -30M0 0V90',INK,2,{opacity:.6});
   pp('M-56 -42L34 -72L46 -68L-44 -38Z','#E5D7BE',[],0,0,false);ln('M-90 10Q-46 30 0 40',K.red,4);ln('M0 40Q50 30 90 14',K.red,4);
   pp('M20 20L70 4V40L20 56Z',K.paper,[],0);txt(46,40,16,K.red,'BM')}],
 ['mesin cetak',()=>{pp('M-100 -40H60V70H-100Z',K.teal,['#183B37','#2A5C52'],30);pp(ov(-60,-40,24,24),'#3A3E3F',[],0);pp(ov(10,-40,24,24),'#3A3E3F',[],0);
   pp('M-80 -20H40V40H-80Z','#163B37',[],0,0,false);pp(ov(-60,-40,8,8),'#9C978E',[],0,0,false);pp(ov(10,-40,8,8),'#9C978E',[],0,0,false);
   pp('M54 10L110 30L100 90L44 70Z',K.paper,[],0);for(let i=0;i<4;i++)ln(`M${60+i*2} ${34+i*12}l34 12`,'#B9AE98',2);pp('M-110 70H70V84H-110Z',K.brown,[],0);txt(-20,20,22,K.red,'BM')}]];

const HEWAN2=[
 ['bebek',()=>{pp('M-110 90C-60 74 60 74 110 90V100H-110Z',K.blue,SKYB,10);pp('M-70 70C-90 30 -60 0 -10 6C20 10 50 20 70 50C60 80 -40 90 -70 70Z',K.paper,['#EFE6D6'],20);
   pp(ov(30,-30,30,28),K.paper,[],8);pp('M56 -30L86 -24L56 -16Z',K.orange,[],0);eyeD(36,-36,4);blsh(24,-20);pp('M-40 30C-10 20 20 30 30 50C0 54 -30 50 -40 30Z','#EFE6D6',[],0)}],
 ['rubah',()=>{el('path',{d:'M40 80C110 70 110 0 70 -10',stroke:K.orange,'stroke-width':34,fill:'none','stroke-linecap':'round'});ln('M70 -10l-8 -6',K.paper,20);
   pp('M-50 96C-60 30 -36 -6 0 -6C36 -6 60 30 50 96Z',K.orange,['#D9622E','#F3A066'],30);pp('M-20 96C-26 50 -14 20 0 20C14 20 26 50 20 96Z',K.paper,[],0,0,false);
   pp('M-46 -40L-44 -96L-10 -66Z',K.orange,[],0);pp('M46 -40L44 -96L10 -66Z',K.orange,[],0);
   pp('M-50 -40C-50 -80 50 -80 50 -40C50 -20 20 4 0 10C-20 4 -50 -20 -50 -40Z',K.orange,['#D9622E'],20);pp('M-30 -20C-10 -10 10 -10 30 -20C20 0 10 8 0 10C-10 8 -20 0 -30 -20Z',K.paper,[],0,0,false);
   eyeD(-18,-40,4.5);eyeD(18,-40,4.5);pp(ov(0,4,5,4),'#1C1A1A',[],0,0,false)}],
 ['beruang',()=>{pp('M-60 96C-72 30 -44 -10 0 -10C44 -10 72 30 60 96Z',K.brown,['#5A3324','#7A4733'],40);for(const x of [-40,40])pp(ov(x,-86,16,16),K.brown,[],0);
   pp(ov(0,-46,48,44),K.brown,['#7A4733'],20);pp(ov(0,-30,20,15),'#C99A66',[],0,0,false);pp(ov(0,-38,7,5),'#1C1A1A',[],0,0,false);eyeD(-18,-54,4.5);eyeD(18,-54,4.5);blsh(-30,-34);blsh(30,-34);
   pp('M-34 30H34V70H-34Z',K.red,[K.red2],8);ln('M0 30V70',K.paper,2);for(const x of [-40,40])pp(ov(x,50,14,14),K.brown,[],0)}],
 ['siput',()=>{pp('M-100 80C-100 60 -40 56 60 60C90 62 100 70 100 80Z','#D6C3A0',['#C9B48E'],10);
   pp(ov(0,10,56,56),K.rust,['#A23E24','#C4573A'],30);ln('M0 10m-40 0a40 40 0 1 1 40 40a28 28 0 1 1 -12 -26a14 14 0 1 1 10 12',K.rust2,3.4);
   pp('M60 80C60 40 70 20 84 20C96 20 100 40 96 80Z','#D6C3A0',[],0);ln('M80 24l-6 -30M92 24l8 -28',INK,2);pp(ov(74,-8,4,4),INK,[],0,0,false);pp(ov(100,-6,4,4),INK,[],0,0,false);eyeD(86,40,3.5)}],
 ['lebah',()=>{pp(ov(-24,-40,30,22),'#DCEAF2',[],0);pp(ov(16,-44,26,20),'#DCEAF2',[],0);
   pp('M-60 0C-60 -40 60 -40 70 0C60 40 -60 40 -60 0Z',K.tur,['#E4B356'],14);for(const x of [-26,6,36])pp(`M${x-8} -30H${x+8}V30H${x-8}Z`,'#2A1A14',[],0,0,false);
   el('path',Object.assign({d:'M-60 0C-60 -40 60 -40 70 0C60 40 -60 40 -60 0Z'},OL));eyeD(54,-6,4);pp('M-60 0L-76 6L-60 10Z','#2A1A14',[],0,0,false);
   ln('M-80 50C-40 90 20 60 60 90S110 60 120 80',K.red,2.4,{'stroke-dasharray':'8 7'})}]];

const BANGUN=[
 ['rumah',()=>{pp('M-80 -10H80V96H-80Z',K.cream,['#E5D7BE'],20);pp('M-100 -6L0 -96L100 -6Z',K.red,[K.red2],30);pp('M50 -80H70V-40L50 -58Z',K.brown,[],0);
   pp('M-20 30H20V96H-20Z',K.teal,[],0);pp(ov(12,64,3,3),K.tur,[],0,0,false);for(const x of [-60,36])pp(`M${x} 14H${x+26}V42H${x}Z`,'#F7C65A',[],0);ln('M-47 14V42M-60 28H-34M49 14V42M36 28H62',INK,1.6)}],
 ['toko buku',()=>{pp('M-100 -60H100V96H-100Z',K.teal,['#183B37','#2A5C52'],30);pp('M-90 -96H90V-60H-90Z',K.cream,[],0);txt(0,-70,26,K.red,'TOKO BUKU','Instrument Serif',400);
   for(let i=0;i<8;i++)pp(`M${-100+i*25} -60H${-75+i*25}L${-75+i*25} -40Q${-87.5+i*25} -28 ${-100+i*25} -40Z`,i%2?K.cream:K.red,[],0,0,false);
   pp('M-84 -14H-10V70H-84Z','#F7E3A0',[],0);for(const [x,c] of [[-78,K.red],[-64,K.tur],[-50,K.sage],[-36,K.rust],[-24,K.blue]])pp(`M${x} 30h12v38h-12Z`,c,[],0,0,false);
   pp('M14 -14H80V96H14Z','#24534B',[],0);pp('M24 0H70V50H24Z','#F7E3A0',[],0);pp(ov(66,64,3,3),K.tur,[],0,0,false)}],
 ['perpustakaan',()=>{pp('M-110 -40L0 -100L110 -40Z',K.cream,['#E5D7BE'],10);pp('M-100 -40H100V-26H-100Z','#E5D7BE',[],0);
   for(const x of [-84,-44,24,64])pp(`M${x} -26H${x+20}V70H${x}Z`,K.paper,['#EFE6D6'],6);pp('M-20 -10H20V70H-20Z',K.teal,[],0);
   pp('M-110 70H110V82H-110Z','#D6C3A0',[],0);pp('M-100 82H100V94H-100Z','#C9B48E',[],0);txt(0,-50,18,K.red,'PERPUSTAKAAN','Inter',800)}],
 ['lampu jalan',()=>{el('circle',{cx:0,cy:-74,r:70,fill:'#F7C65A',opacity:.28,filter:'url(#blur)'});ln('M0 100V-60',K.teal,10);ln('M-30 100H30',K.teal,8);
   pp('M-24 -60H24L16 -96H-16Z','#F7E3A0',['#F7C65A'],6);pp('M-30 -96H30L0 -116Z',K.teal,[],0);pp('M-26 -62H26V-54H-26Z',K.teal,[],0);ln('M0 20C30 20 30 50 10 60',K.red,2.6)}],
 ['bangku taman',()=>{pp('M-110 -30H110V-14H-110Z',K.brown,['#5A3324'],10);pp('M-110 -6H110V8H-110Z',K.brown,['#5A3324'],10);pp('M-110 20H110V36H-110Z',K.brown,['#5A3324'],10);
   for(const x of [-90,80])ln(`M${x} -30V96M${x+4} 36l-20 60`,K.teal,7);pp('M20 6H70V20H20Z',K.red,[],0)}]];

const KENDARAAN=[
 ['sepeda',()=>{for(const x of [-64,64]){el('circle',{cx:x,cy:50,r:44,fill:'none',stroke:'#2A1A14','stroke-width':6});ln(`M${x} 6V94M${x-44} 50H${x+44}`,'#9C978E',1.4)}
   ln('M-64 50L-10 50L30 -16H-30L-10 50M30 -16L64 50M-30 -16L-40 -30M30 -16L36 -40H50',K.red,6);pp('M-56 -36H-24V-28H-56Z',K.brown,[],0);
   pp('M46 -60H96V-30H46Z','#C99A66',[],10);for(const [x,c] of [[52,K.teal],[64,K.tur],[76,K.red]])pp(`M${x} -76h10v18h-10Z`,c,[],0,0,false)}],
 ['becak',()=>{for(const [x,r] of [[-70,36],[80,40]]){el('circle',{cx:x,cy:60,r,fill:'none',stroke:'#2A1A14','stroke-width':6});ln(`M${x-r} 60H${x+r}M${x} ${60-r}V${60+r}`,'#9C978E',1.4)}
   pp('M-110 40C-110 -10 -100 -60 -40 -70H-10V40Z',K.red,[K.red2],20);pp('M-100 10H-14V40H-100Z',K.teal,[],0);ln('M-104 -20H-20',K.tur,4);
   ln('M-10 30L80 60M40 44L40 -10M30 -10H54',INK,5);pp('M28 -16H58V-8H28Z',K.brown,[],0)}],
 ['kereta api',()=>{pp('M-110 -40H40V60H-110Z',K.teal,['#183B37','#2A5C52'],30);pp('M40 -10H110C110 40 110 60 100 60H40Z',K.teal,[],10);pp('M60 -40H84V-10H60Z','#3A3E3F',[],0);
   pp('M54 -54H90V-40H54Z','#3A3E3F',[],0);ln('M-110 20H110',K.red,6);for(const x of [-96,-56,-16])pp(`M${x} -26H${x+28}V4H${x}Z`,'#F7E3A0',[],0);
   for(const x of [-80,-30,30,80])pp(ov(x,70,16,16),'#2A1A14',[],0,0,false);pp('M-120 86H120V92H-120Z','#9C978E',[],0,0,false);
   for(const [x,y,r] of [[76,-70,12],[96,-88,16],[124,-104,20]])pp(ov(x,y,r,r*.8),'#FBF7EE',[],0)}],
 ['mobil',()=>{pp('M-110 50V10C-110 0 -100 -4 -80 -6L-50 -50H40L80 -6C104 -4 112 6 112 20V50Z',K.rust,['#A23E24','#C4573A'],30);
   pp('M-40 -40H-4V-8H-62Z','#BFD5E0',[],0);pp('M6 -40H36L64 -8H6Z','#BFD5E0',[],0);for(const x of [-64,66]){pp(ov(x,54,26,26),'#2A1A14',[],0,0,false);pp(ov(x,54,10,10),'#9C978E',[],0,0,false)}
   pp(ov(104,14,8,8),'#F7E3A0',[],0);ln('M-20 12H10',INK,2)}],
 ['skuter',()=>{for(const x of [-60,60]){pp(ov(x,60,30,30),'#2A1A14',[],0,0,false);pp(ov(x,60,12,12),'#9C978E',[],0,0,false)}
   pp('M-100 50C-100 0 -60 -10 -20 -10H20L30 50Z',K.sage,['#7D8E72','#99A88C'],20);pp('M40 -80H54L80 50H60Z',K.sage,[],0);pp('M30 40C40 20 80 20 96 50H30Z',K.sage,[],0);
   ln('M30 -84H70',INK,6);pp(ov(56,-70,10,8),'#F7E3A0',[],0);pp('M-80 -24H-20V-12H-80Z',K.brown,[],0);pp('M-96 -14H-70V10H-96Z',K.red,[],0)}],
 ['bus',()=>{pp('M-114 60V-50C-114 -64 -104 -70 -90 -70H100C110 -70 116 -60 116 -46V60Z',K.tur,['#E4B356',K.tur2],30);ln('M-114 20H116',K.red,8);
   for(let i=0;i<5;i++)pp(`M${-100+i*40} -56H${-70+i*40}V-14H${-100+i*40}Z`,'#BFD5E0',[],0);pp('M94 -56H112V10H94Z','#BFD5E0',[],0);
   for(const x of [-70,70]){pp(ov(x,62,24,24),'#2A1A14',[],0,0,false);pp(ov(x,62,9,9),'#9C978E',[],0,0,false)}}],
 ['perahu',()=>{pp('M-110 90C-80 70 -40 100 0 84C40 70 80 100 110 86V100H-110Z',K.blue,SKYB,10);pp('M-100 40H100L70 84H-70Z',K.brown,['#5A3324','#7A4733'],20);ln('M-90 54H90',K.red,4);
   ln('M0 40V-100',K.brown2,5);pp('M6 -94C60 -60 70 0 70 30H6Z',K.paper,['#EFE6D6'],10);pp('M-6 -80C-50 -50 -60 0 -60 30H-6Z',K.cream,[],8);pp('M0 -100L30 -92L0 -84Z',K.red,[],0)}],
 ['balon udara',()=>{const B='M0 40C-40 10 -76 -30 -76 -66C-76 -110 -40 -130 0 -130C40 -130 76 -110 76 -66C76 -30 40 10 0 40Z';pp(B,K.cream,[],0);
   for(const [d,c] of [['M0 40C-20 10 -40 -30 -40 -66C-40 -110 -20 -130 0 -130C-50 -130 -76 -110 -76 -66C-76 -30 -40 10 0 40Z',K.red],['M0 40C20 10 40 -30 40 -66C40 -110 20 -130 0 -130C50 -130 76 -110 76 -66C76 -30 40 10 0 40Z',K.red]])pp(d,c,[K.red2],10);
   ln('M-14 38L-20 72M14 38L20 72',INK,2);pp('M-24 70H24V100H-24Z','#C99A66',[],8);thread('M24 90C60 100 80 80 100 100')}]];

const MAKAN=[
 ['teh hangat',()=>{pp(ov(0,80,80,12),K.cream,[],0);pp('M-50 -30H50L40 70H-40Z','#F3EEE4',[],0);pp('M-46 -6H46L40 66H-40Z','#B5622A',['#A0521F','#C8763A'],10);
   ln('M-14 -50c-10 -14 10 -24 0 -40M14 -50c-10 -14 10 -24 0 -40',INK,2,{opacity:.4});el('path',{d:'M-50 -30H50L40 70H-40Z',fill:'#FFFFFF',opacity:.18})}],
 ['roti',()=>{pp('M-90 40C-100 -20 -60 -60 0 -60C60 -60 100 -20 90 40Z','#C98A4A',['#B8763A','#D9A05E'],30);pp('M-90 40H90V70H-90Z','#E8C891',[],0);
   for(const x of [-40,0,40])ln(`M${x-14} -30l24 24`,'#8A5A2E',3);pp('M40 50L110 40L116 80L46 90Z','#F2DDB0',[],0);pp('M40 50L110 40L110 48L42 58Z','#C98A4A',[],0,0,false)}],
 ['kue pudak',()=>{for(const [dx,r] of [[-40,-8],[40,8]]){const g=el('g',{transform:`translate(${dx} 0) rotate(${r})`});const k=P;P=g;
   pp('M-34 -80C-40 -20 -40 40 -30 90H30C40 40 40 -20 34 -80Z','#D6C3A0',['#C9B48E','#E5D7BE'],16,1.5);pp('M-24 -50C-26 0 -26 40 -20 70H20C26 40 26 0 24 -50Z','#F4EAD6',[],0,0,false);
   ln('M-34 -60H34M-36 60H36',K.brown,3);ln('M-30 -80L0 -96L30 -80',K.brown,2);P=k}}],
 ['es teh',()=>{pp('M-44 -70H44L34 90H-34Z','#E9F1F4',[],0);pp('M-42 -40H42L34 86H-34Z','#C8763A',['#B5622A'],10);for(const [x,y] of [[-18,-26],[12,-14],[-6,10]])pp(`M${x} ${y}h18v16h-18Z`,'#EEF6F8',[],0);
   ln('M16 -110L4 40',K.red,6);el('path',{d:'M-44 -70H44L34 90H-34Z',fill:'#fff',opacity:.15})}],
 ['gorengan',()=>{pp(ov(0,60,110,26),K.paper,['#EFE6D6'],10);pp('M-80 50C-90 10 -40 -10 -20 30C-14 50 -60 60 -80 50Z','#D9A05E',['#C98A4A','#E4B356'],14);
   pp('M-20 40C-20 -10 40 -20 50 20C56 44 0 56 -20 40Z','#C98A4A',['#B8763A'],14);pp('M30 46L90 20L98 40L40 66Z','#E0B060',['#C98A4A'],10);
   for(const [x,y] of [[-60,30],[10,10],[60,36]])pp(ov(x,y,4,3),'#8A5A2E',[],0,0,false);pp(ov(84,-10,10,6),'#3C7556',[],0);ln('M84 -16l4 -14',K.red,3)}]];
