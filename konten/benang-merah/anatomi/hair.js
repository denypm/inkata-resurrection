// ---- long wavy shiny hair ----
const HAIRC='#1C1A1A',HAIRT=['#2A2426','#121010','#332B2E'],SHEEN='#6A5C62';
function cr(pts,t){const n=pts.length-1,f=t*n,i=Math.min(n-1,Math.floor(f)),u=f-i;const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(n,i+2)];
 const q=(a,b,c,d)=>.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u);return [q(p0[0],p1[0],p2[0],p3[0]),q(p0[1],p1[1],p2[1],p3[1])]}
function lockPath(pts,w0,w1,amp=6,waves=2,ph=0){const L=[],Rr=[],N=40;
 for(let k=0;k<=N;k++){const t=k/N,p=cr(pts,t),q=cr(pts,Math.min(1,t+.01)),r=cr(pts,Math.max(0,t-.01));let dx=q[0]-r[0],dy=q[1]-r[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  const nx=-dy,ny=dx,w=(w0+(w1-w0)*t)*(t>.88?(1-t)/.12*.9+.1:1)/2,o=amp*Math.sin(2*Math.PI*waves*t+ph)*Math.min(1,t*3);
  L.push([p[0]+nx*(o-w),p[1]+ny*(o-w)]);Rr.push([p[0]+nx*(o+w),p[1]+ny*(o+w)])}
 return 'M'+[...L,...Rr.reverse()].map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z'}
function sheen(pts,amp,waves,ph,from=.12,to=.5,off=-.15,w=4){const S=[];for(let k=0;k<=20;k++){const t=from+(to-from)*k/20,p=cr(pts,t),q=cr(pts,Math.min(1,t+.01));let dx=q[0]-p[0],dy=q[1]-p[1];const l=Math.hypot(dx,dy)||1;
 const o=amp*Math.sin(2*Math.PI*waves*t+ph)*Math.min(1,t*3)+off*20;S.push([p[0]-dy/l*o,p[1]+dx/l*o])}
 el('path',{d:'M'+S.map(p=>p.join(' ')).join('L'),stroke:SHEEN,'stroke-width':w,fill:'none','stroke-linecap':'round',opacity:.85});
 el('path',{d:'M'+S.slice(4,10).map(p=>(p[0]+2)+' '+p[1]).join('L'),stroke:'#FFFFFF','stroke-width':w*.6,fill:'none','stroke-linecap':'round',opacity:.45})}
function lock(pts,w0,w1,amp,waves,ph,shine=true){paint(lockPath(pts,w0,w1,amp,waves,ph),HAIRC,HAIRT,22,[2,5],[20,60],1.5);
 el('path',{d:lockPath(pts,w0,w1,amp,waves,ph),fill:'none',stroke:'#0A0808','stroke-width':1.6,opacity:.6});
 if(shine){for(const t0 of [.2,.55]){const S=[];for(let k=0;k<=8;k++){const t=t0+k*.02,p=cr(pts,t),q=cr(pts,t+.01);let dx=q[0]-p[0],dy=q[1]-p[1];const l=Math.hypot(dx,dy)||1;const o=amp*Math.sin(2*Math.PI*waves*t+ph)*Math.min(1,t*3)-(w0+(w1-w0)*t)*.18;S.push([p[0]-dy/l*o,p[1]+dx/l*o])}
  el('path',{d:'M'+S.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L'),stroke:SHEEN,'stroke-width':(w0+w1)*.09,fill:'none','stroke-linecap':'round',opacity:.5});
  el('path',{d:'M'+S.slice(2,6).map(p=>(p[0]-1).toFixed(1)+' '+p[1].toFixed(1)).join('L'),stroke:'#FFFFFF','stroke-width':(w0+w1)*.05,fill:'none','stroke-linecap':'round',opacity:.5})}}}
function halo(cx,cy,rx,ry){el('path',{d:`M${cx-rx} ${cy}A${rx} ${ry} 0 0 1 ${cx+rx} ${cy}`,stroke:SHEEN,'stroke-width':9,fill:'none','stroke-linecap':'round',opacity:.7,'stroke-dasharray':'26 10 40 12'});
 el('path',{d:`M${cx-rx*.5} ${cy-ry*.86}A${rx} ${ry} 0 0 1 ${cx+rx*.2} ${cy-ry*.98}`,stroke:'#fff','stroke-width':4,fill:'none','stroke-linecap':'round',opacity:.45})}
const WAV=(x0,x1,y1,w,ph,amp=18)=>lock([[x0,-30],[x0+(x1-x0)*.3,60],[x0+(x1-x0)*.6,150],[x1,y1]],w,w*.55,amp,1.8,ph);
const HAIR={
 front:{back(){paint('M-68 -40C-76 -96 -30 -108 0 -106C34 -106 80 -94 70 -40L80 190Q0 220 -80 190Z',HAIRC,HAIRT,30,[3,7],[20,60],1.5);
   WAV(-70,-104,290,60,0);WAV(-40,-70,300,56,1.4);WAV(40,72,300,56,2.2);WAV(70,104,290,60,.7)},
  front(){lock([[-52,-46],[-68,30],[-74,110],[-84,190],[-76,270]],40,28,12,1.6,.4);lock([[52,-46],[68,40],[72,120],[84,200],[74,280]],38,26,12,1.6,1.8);
   paint('M-64 -10C-70 -64 -30 -90 4 -88C40 -86 66 -62 64 -14C54 -42 36 -56 16 -58C-4 -40 -32 -20 -64 -10Z',HAIRC,HAIRT,26,[2,5],[15,40],1.2);
   el('path',{d:'M-40 -66C-10 -84 30 -80 52 -60',stroke:SHEEN,'stroke-width':8,fill:'none','stroke-linecap':'round',opacity:.7});el('path',{d:'M-24 -74C-6 -82 12 -82 26 -78',stroke:'#fff','stroke-width':3.5,fill:'none','stroke-linecap':'round',opacity:.5})}},
 tq:{back(){paint('M-78 -40C-88 -96 -30 -108 4 -106C40 -104 78 -92 68 -40L60 190Q-20 220 -96 190Z',HAIRC,HAIRT,30,[3,7],[20,60],1.5);
   WAV(-80,-116,290,62,.3);WAV(-50,-80,300,56,1.6);WAV(46,66,280,50,2.4)},
  front(){lock([[-48,-46],[-64,30],[-70,110],[-80,190],[-72,280]],40,28,12,1.6,.9);
   paint('M-56 -10C-62 -64 -24 -90 10 -88C44 -86 68 -62 64 -14C56 -42 40 -56 22 -58C4 -40 -24 -20 -56 -10Z',HAIRC,HAIRT,26,[2,5],[15,40],1.2);
   el('path',{d:'M-30 -66C0 -84 36 -80 56 -60',stroke:SHEEN,'stroke-width':8,fill:'none','stroke-linecap':'round',opacity:.7});el('path',{d:'M-14 -74C4 -82 22 -82 36 -78',stroke:'#fff','stroke-width':3.5,fill:'none','stroke-linecap':'round',opacity:.5})}},
 side:{back(){ // skull cap covering top/back, ear left open, locks flowing down the back
   lock([[-50,-40],[-80,40],[-96,130],[-112,210],[-104,300]],64,40,14,1.6,0);lock([[-24,-10],[-50,60],[-60,140],[-74,220],[-66,290]],46,30,12,1.6,1.7);
},
  front(){paint('M64 -40C56 -96 -50 -110 -88 -62C-106 -20 -100 52 -78 98L-38 92C-40 60 -38 34 -32 14C-26 0 -16 -8 -4 -14C16 -22 40 -24 58 -22Z',HAIRC,HAIRT,40,[3,7],[20,60],1.5);halo(-14,-40,70,52);
   // strand swept back over temple and tucked behind the ear
   lock([[46,-46],[24,-34],[6,-20],[-8,-10],[-26,2],[-40,30],[-46,80]],24,16,3,1,0);
   el('path',{d:'M40 -70C20 -84 0 -86 -20 -80',stroke:'#fff','stroke-width':3.5,fill:'none','stroke-linecap':'round',opacity:.5})}},
 back:{back(){},front(){paint('M-72 -40C-82 -98 -30 -110 0 -110C34 -110 82 -96 72 -40L88 200Q0 230 -88 200Z',HAIRC,HAIRT,40,[3,7],[20,70],1.57);
   for(const [x,ph] of [[-84,0],[-48,1.1],[-14,2],[20,2.8],[54,3.6],[88,.6]])WAV(x*.75,x*1.2,300,46,ph,12);
   paint('M-76 -30C-84 -96 -30 -112 0 -112C34 -112 84 -98 76 -30C70 10 40 30 0 32C-40 30 -70 10 -76 -30Z',HAIRC,HAIRT,30,[3,6],[20,50],1.57);
   for(const x of [-50,-20,10,40])el('path',{d:`M${x*.6} -80Q${x*.9} -20 ${x} 30`,stroke:'#3A3236','stroke-width':3,fill:'none',opacity:.8});halo(0,-50,64,52)}},
};
