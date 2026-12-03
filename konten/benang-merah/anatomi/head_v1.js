// Sulam head turnaround. Local coords: head centre (0,0); chin y≈82, crown y≈-82. Facing right for 3/4 & side.
const HC={skin:'#F0D2B4',hair:'#1C1A1A',beret:C.red,ink:'#2A1A14',blush:'#EE8F6A'};
const BT=['#2E2A28','#0E0D0D','#3A3330'],RT=['#A82818','#D84530','#E2614A','#B52D1B'];
function blush(x,y,r=17){el('circle',{cx:x,cy:y,r,fill:HC.blush,opacity:.55,filter:'url(#blur)'})}
function eyeDot(x,y,s=1){el('ellipse',{cx:x,cy:y,rx:5.5*s,ry:7*s,fill:'#1C1A1A'});el('circle',{cx:x+1.8*s,cy:y-2.8*s,r:1.9*s,fill:'#fff'})}
function stroke(d,w=2.6,c=HC.ink){el('path',{d,stroke:c,'stroke-width':w,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'})}
function needle(x,y,ang){const g=el('g',{transform:`translate(${x} ${y}) rotate(${ang})`});el('path',{d:'M0 0L44 0',stroke:'#B9B6AE','stroke-width':3,'stroke-linecap':'round'},g);el('ellipse',{cx:42,cy:0,rx:3.5,ry:1.8,fill:'none',stroke:'#8A867E','stroke-width':1.4},g);return g}
const VIEWS={
front(e='netral'){ // hair back
 paint('M-76 -30C-86 -84 -40 -100 0 -100C44 -100 86 -82 78 -30C84 10 84 52 72 78L46 72C50 40 52 10 50 -10H-50C-52 10 -50 40 -46 72L-72 78C-84 52 -84 10 -76 -30Z',HC.hair,BT,60,[3,7],[20,60],1.5);
 paint('M-60 0C-62 -58 -32 -78 0 -78C32 -78 62 -58 60 0C60 52 34 84 0 84C-34 84 -60 52 -60 0Z',HC.skin,SK,30,[4,9],[20,60],1.3);
 blush(-32,34);blush(32,34);
 paint('M-62 -6C-62 -64 -32 -82 0 -82C32 -82 62 -64 62 -6L50 -22L40 -6L30 -24L18 -8L6 -26L-6 -8L-18 -26L-30 -8L-40 -24L-50 -8Z',HC.hair,BT,40,[3,6],[15,40],1.4);
 FACE(e,[-22,22],[1,1],0,52);el('path',{d:'M-4 30q-4 9 3 11q6 1 7 -3',fill:'#E58A6E'});
 paint('M-92 -66C-98 -98 -40 -122 8 -120C64 -118 100 -98 94 -64C70 -52 30 -58 0 -56C-36 -54 -70 -50 -92 -66Z',HC.beret,RT,70,[4,10],[25,70],-.1);
 el('path',{d:'M2 -120q2 -18 12 -24',stroke:'#A82818','stroke-width':6,'stroke-linecap':'round',fill:'none'});
 needle(30,-88,-35);el('path',{d:'M66 -114C82 -100 84 -70 74 -44C70 -34 74 -26 80 -22',stroke:C.red,'stroke-width':2.6,fill:'none'});},
tq(e='netral'){ // three-quarter, facing viewer's right
 paint('M-84 -28C-92 -86 -40 -102 4 -100C46 -98 80 -80 74 -30C78 6 74 46 62 72L40 66C44 36 44 8 40 -10H-40C-48 14 -54 44 -60 76L-82 78C-92 46 -90 8 -84 -28Z',HC.hair,BT,60,[3,7],[20,60],1.5);
 paint('M-52 0C-54 -56 -22 -78 8 -78C40 -78 64 -56 62 -4C64 8 70 22 66 30C62 36 60 42 58 52C52 74 32 86 6 84C-28 82 -50 52 -52 0Z',HC.skin,SK,30,[4,9],[20,60],1.3);
 paint('M-54 8a11 16 0 1 0 0.1 0Z',HC.skin,SK,6,[2,4],[6,14]);stroke('M-58 4q-5 6 0 12',2);
 blush(-18,36);blush(44,36,14);
 paint('M-54 -6C-56 -64 -24 -82 8 -82C40 -82 66 -64 64 -8L54 -24L44 -6L34 -24L22 -8L10 -26L-2 -8L-14 -26L-26 -10L-38 -24L-48 -8Z',HC.hair,BT,40,[3,6],[15,40],1.4);
 FACE(e,[4,44],[1,.85],26,52);el('path',{d:'M56 26q8 8 2 13q-5 3 -10 -1',fill:'#E58A6E'});
 paint('M-96 -64C-100 -98 -40 -120 10 -118C62 -116 96 -96 88 -62C66 -50 28 -56 0 -54C-36 -52 -74 -48 -96 -64Z',HC.beret,RT,70,[4,10],[25,70],-.1);
 el('path',{d:'M-2 -118q2 -18 12 -24',stroke:'#A82818','stroke-width':6,'stroke-linecap':'round',fill:'none'});
 needle(20,-86,-30);el('path',{d:'M58 -108C74 -96 78 -68 70 -44',stroke:C.red,'stroke-width':2.6,fill:'none'});},
side(){ // profile facing right
 paint('M-90 -20C-96 -80 -48 -102 0 -98C40 -96 64 -80 66 -46L30 -20C20 10 18 40 16 70L-30 82C-60 84 -86 74 -92 56C-96 30 -96 4 -90 -20Z',HC.hair,BT,70,[3,7],[20,70],1.5);
 // face profile
 paint('M-20 -60C10 -82 56 -74 64 -40C68 -24 66 -8 70 2C74 12 82 20 82 26C82 32 74 34 70 36C72 42 70 46 66 48C70 52 68 58 62 60C64 70 58 82 40 84C20 86 2 82 -10 74C-30 60 -40 20 -38 -10C-36 -36 -30 -50 -20 -60Z',HC.skin,SK,30,[4,9],[20,60],1.3);
 paint('M-14 12a13 18 0 1 0 0.1 0Z',HC.skin,SK,6,[2,4],[6,14]);stroke('M-18 6q-7 8 0 16',2);
 blush(42,38,16);
 // fringe over forehead
 paint('M-30 -70C0 -90 50 -84 66 -46L60 -30L50 -42L44 -24L34 -40L26 -20L16 -36L4 -18L-10 -40Z',HC.hair,BT,30,[3,6],[15,40],1.2);
 eyeDot(50,14,.9);stroke('M42 -2q9 -4 16 0',2.4);stroke('M56 46q6 2 10 -1',2.2);
 el('path',{d:'M74 22q6 5 2 9',stroke:'#C98E70','stroke-width':2,fill:'none'});
 paint('M-104 -58C-104 -96 -44 -114 6 -110C50 -106 84 -86 78 -58C58 -46 20 -50 -8 -48C-44 -46 -80 -44 -104 -58Z',HC.beret,RT,70,[4,10],[25,70],-.1);
 el('path',{d:'M-14 -110q0 -18 10 -26',stroke:'#A82818','stroke-width':6,'stroke-linecap':'round',fill:'none'});
 needle(-36,-80,-20);el('path',{d:'M6 -96C22 -86 24 -64 12 -46',stroke:C.red,'stroke-width':2.6,fill:'none'});},
back(){
 paint('M-80 -26C-88 -84 -40 -104 0 -104C42 -104 88 -84 80 -26C86 14 88 52 76 80C40 90 -40 90 -76 80C-88 52 -86 14 -80 -26Z',HC.hair,BT,90,[3,7],[20,70],1.57);
 for(const x of [-40,-14,14,40])el('path',{d:`M${x} -60C${x*1.1} 0 ${x*1.2} 40 ${x*1.3} 80`,stroke:'#3A3330','stroke-width':2.5,fill:'none',opacity:.7});
 paint('M-14 80H14V100H-14Z',HC.skin,[],0);
 paint('M-62 -68C-70 -110 -20 -124 6 -122C52 -120 82 -100 74 -66C52 -54 26 -60 0 -58C-26 -56 -48 -54 -62 -68Z',HC.beret,RT,70,[4,10],[25,70],-.1);
 paint('M-30 -96a36 20 0 1 0 72 0a36 20 0 1 0 -72 0Z','#C24A2E',['#A82818'],12,[3,6],[15,30],0);
 el('path',{d:'M6 -118q2 -18 12 -24',stroke:'#A82818','stroke-width':6,'stroke-linecap':'round',fill:'none'});
 needle(36,-94,-40);el('path',{d:'M70 -120C86 -104 88 -74 80 -50',stroke:C.red,'stroke-width':2.6,fill:'none'});},
};
// construction overlays for head (light guide lines)
function headGuide(view){const g={stroke:'#C8321E','stroke-width':1.6,fill:'none','stroke-dasharray':'6 5',opacity:.8};
 el('ellipse',Object.assign({cx:view=='side'?-6:0,cy:-6,rx:view=='side'?78:68,ry:86},g));
 el('path',Object.assign({d:'M-110 14H110'},g)); // eye line
 if(view=='front')el('path',Object.assign({d:'M0 -100V96'},g));
 if(view=='tq')el('path',Object.assign({d:'M22 -96C40 -40 42 40 26 92'},g));
 if(view=='side')el('path',Object.assign({d:'M-14 -90V96'},g));
 if(view=='back')el('path',Object.assign({d:'M0 -100V96'},g));}

function FACE(e,X,S,mx,my){const Y=14,[a,b]=X;
 const brow=(x,s,dy=0,tilt=0)=>stroke(`M${x-9*s} ${Y-16+dy+tilt}q${9*s} ${-5} ${18*s} ${-1-tilt*2}`,2.4);
 if(e=='netral'){eyeDot(a,Y,S[0]);eyeDot(b,Y,S[1]);brow(a,S[0]);brow(b,S[1]);stroke(`M${mx-9} ${my}q9 7 18 0`,2.4)}
 if(e=='senang'){for(const [x,s] of [[a,S[0]],[b,S[1]]])stroke(`M${x-9*s} ${Y+3}q${9*s} -11 ${18*s} 0`,3.2);brow(a,S[0],-4);brow(b,S[1],-4);
  el('path',{d:`M${mx-14} ${my-4}q14 22 28 0Z`,fill:'#8A2E22'});el('path',{d:`M${mx-7} ${my+6}q7 4 14 0`,fill:'#E07A6A'})}
 if(e=='terkejut'){for(const [x,s] of [[a,S[0]],[b,S[1]]]){el('ellipse',{cx:x,cy:Y,rx:11*s,ry:13*s,fill:'#fff',stroke:'#2A1A14','stroke-width':2});eyeDot(x,Y+1,.75*s)}
  brow(a,S[0],-10);brow(b,S[1],-10);el('ellipse',{cx:mx,cy:my+2,rx:6,ry:8,fill:'#8A2E22'})}
 if(e=='berpikir'){eyeDot(a+4,Y-4,S[0]);eyeDot(b+4,Y-4,S[1]);brow(a,S[0],2,2);brow(b,S[1],-8);stroke(`M${mx-6} ${my+2}q8 -3 14 2`,2.4)}
 if(e=='mengedip'){eyeDot(a,Y,S[0]);stroke(`M${b-9*S[1]} ${Y+2}q${9*S[1]} -9 ${18*S[1]} 0`,3.2);brow(a,S[0]);brow(b,S[1],-3);stroke(`M${mx-10} ${my-2}q10 10 20 -2`,2.6)}
 if(e=='sedih'){eyeDot(a,Y+3,S[0]);eyeDot(b,Y+3,S[1]);for(const [x,s,k] of [[a,S[0],-1],[b,S[1],1]])stroke(`M${x-9*s} ${Y-10-4*k}L${x+9*s} ${Y-10+4*k}`,2.4);stroke(`M${mx-8} ${my+4}q8 -6 16 0`,2.4)}}
