// ---------- posable full-body rig for Utas & Sulam ----------
const D2R=Math.PI/180, dir=a=>[Math.sin(a*D2R),Math.cos(a*D2R)];
const add=(p,v,k=1)=>[p[0]+v[0]*k,p[1]+v[1]*k];
function cap(a,b,w){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,px=-dy/L*w/2,py=dx/L*w/2,r=w/2;
 return `M${a[0]+px} ${a[1]+py}L${b[0]+px} ${b[1]+py}A${r} ${r} 0 0 0 ${b[0]-px} ${b[1]-py}L${a[0]-px} ${a[1]-py}A${r} ${r} 0 0 0 ${a[0]+px} ${a[1]+py}Z`}
function poly(pts){return 'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z'}
const LENS={sulam:{torso:470,up:150,fore:135,thigh:130,shin:118},utas:{torso:345,up:140,fore:128,thigh:180,shin:168}};let LEN=LENS.sulam;
function joints(p,who='sulam'){LEN=LENS[who];const f=LEN.torso/470;const t=p.t||0,u=[Math.sin(t*D2R),-Math.cos(t*D2R)],r=[Math.cos(t*D2R),Math.sin(t*D2R)];
 const W=(x,y)=>{y=y>0?y*f:y;return [x*r[0]+y*u[0],x*r[1]+y*u[1]]};
 const neck=W(0,470),sh=[W(70,440),W(-70,440)],hip=[W(22,0),W(-22,0)];
 const arm=p.arms.map(([a1,a2],i)=>{const e=add(sh[i],dir(a1),LEN.up);return {s:sh[i],e,w:add(e,dir(a2),LEN.fore),a2}});
 const leg=p.legs.map(([a1,a2],i)=>{const k=add(hip[i],dir(a1),LEN.thigh);return {h:hip[i],k,a:add(k,dir(a2),LEN.shin),a1,a2}});
 return {t,u,r,W,neck,sh,hip,arm,leg}}
function boot(par,x,y,a,who,shade){const g=el('g',{transform:`translate(${x} ${y}) rotate(${-a})`},par);const kp=P;P=g;
 if(who=='sulam'){paint('M-20 -6H20V44C46 46 54 56 52 70H-22C-24 56 -22 30 -20 -6Z',shade?'#86301B':'#9E3A22',['#8A2E1A','#B5462A'],10,[3,6],[8,20],0);
  el('path',{d:'M-22 70H52',stroke:'#4A2016','stroke-width':7});for(const y of [8,20,32])el('path',{d:`M-8 ${y}l16 4M-8 ${y+4}l16 -4`,stroke:'#F1E6D2','stroke-width':2.4});}
 else{paint('M-22 4H20C40 20 54 36 54 56H-24C-26 38 -24 20 -22 4Z',shade?'#DCCFB4':'#F1E6D2',['#E7D8BD'],10,[3,6],[8,20],0);
  el('path',{d:'M-26 60H56',stroke:'#D8CBB0','stroke-width':11,'stroke-linecap':'round'});for(const y of [16,28])el('path',{d:`M-4 ${y}h16`,stroke:C.red,'stroke-width':3.5});
  paint('M-14 -8H14V6H-14Z',C.red,[],0);}
 P=kp}
function limbPaint(d,c,tones){paint(d,c,tones,14,[3,6],[20,60],1.4)}
function figure(root,who,p,expr,opt={}){const J=joints(p,who);const keep=P;const G=el('g',{},root);P=G;
 const S=who=='sulam';
 const C1=S?{sleeve:'#183B37',sleeveB:'#122E2B',cuff:'#0F2826',leg:'#2A2A33',legB:'#1F1F27',body:C.teal}:{sleeve:'#7D8E72',sleeveB:'#687A5E',cuff:'#6F8064',leg:'#A9C6CC',legB:'#8FAEB4',body:C.sage};
 const drawArm=(i)=>{const A=J.arm[i],back=i==1;limbPaint(cap(A.s,A.e,58),back?C1.sleeveB:C1.sleeve,[C1.sleeve]);limbPaint(cap(A.e,A.w,52),back?C1.sleeveB:C1.sleeve,[C1.sleeve]);
  const c=add(A.w,dir(A.a2),-12);el('path',{d:cap(add(c,dir(A.a2),-8),add(c,dir(A.a2),6),56),fill:C1.cuff});
  const h=add(A.w,dir(A.a2),12);paint(`M${h[0]-17} ${h[1]}a17 19 0 1 0 34 0a17 19 0 1 0 -34 0Z`,C.skin,SK,6,[2,4],[6,14]);
  el('path',{d:`M${h[0]-6} ${h[1]+6}q6 6 12 0`,stroke:'#C98E70','stroke-width':2,fill:'none'})};
 const drawLeg=(i)=>{const L=J.leg[i],back=i==1;
  if(S){limbPaint(cap(L.h,L.k,40),back?C1.legB:C1.leg,[C1.leg]);limbPaint(cap(L.k,L.a,36),back?C1.legB:C1.leg,[C1.leg]);
   const s0=add(L.a,dir(L.a2),-38);el('path',{d:cap(s0,L.a,40),fill:'#F1E6D2'});for(const k of [8,20,32]){const q=add(s0,dir(L.a2),k),n=[Math.cos(L.a2*D2R),-Math.sin(L.a2*D2R)];el('path',{d:`M${q[0]-n[0]*20} ${q[1]-n[1]*20}L${q[0]+n[0]*20} ${q[1]+n[1]*20}`,stroke:C.red,'stroke-width':4})}
   // coat flap over thigh
   if(Math.abs(L.a1)>30)paint(cap(L.h,add(L.h,dir(L.a1),LEN.thigh*.5),84),back?'#173B36':C.teal,TE,10,[4,8],[20,50],0);}
  else{limbPaint(cap(L.h,L.k,64),back?C1.legB:C1.leg,[C1.leg]);limbPaint(cap(L.k,L.a,58),back?C1.legB:C1.leg,[C1.leg]);
   el('path',{d:cap(add(L.a,dir(L.a2),-26),add(L.a,dir(L.a2),-4),62),fill:back?'#B2CACE':'#C6DDE0'});}
  boot(G,L.a[0],L.a[1],L.a2,who,back)};
 const drawTorso=()=>{const W=J.W;
  if(S){paint(poly([W(-58,468),W(58,468),W(88,440),W(112,250),W(150,-28),W(-150,-28),W(-112,250),W(-88,440)]),C.teal,TE,90,[5,12],[30,90],1.57-(J.t*D2R));
   for(const y of [380,300,220,140]){const q=W(0,y);el('rect',{x:q[0]-13,y:q[1]-5,width:26,height:10,rx:5,fill:'#E7D8BD',transform:`rotate(${J.t} ${q[0]} ${q[1]})`})}
   const a=W(0,455),b=W(0,-20);el('path',{d:`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,stroke:'#0F2826','stroke-width':3,opacity:.7});
   // bag (back hip) + strap
   const bg=W(-118,70),st=W(60,436);el('path',{d:`M${st[0]} ${st[1]}L${bg[0]} ${bg[1]-40}`,stroke:'#7A3420','stroke-width':11,'stroke-linecap':'round'});
   paint(`M${bg[0]-52} ${bg[1]-44}H${bg[0]+52}V${bg[1]+40}C${bg[0]+52} ${bg[1]+50} ${bg[0]-52} ${bg[1]+50} ${bg[0]-52} ${bg[1]+40}Z`,'#B5462A',['#A23E24','#C8572F'],18,[3,6],[20,50],0);
   paint(`M${bg[0]-54} ${bg[1]-46}H${bg[0]+54}V${bg[1]-6}C${bg[0]+20} ${bg[1]+4} ${bg[0]-20} ${bg[1]+4} ${bg[0]-54} ${bg[1]-6}Z`,'#9E3A22',[],0);}
  else{paint(poly([W(-60,468),W(60,468),W(92,440),W(116,200),W(118,-30),W(-118,-30),W(-116,200),W(-92,440)]),C.sage,SG,90,[5,12],[30,90],1.57-(J.t*D2R));
   paint(poly([W(-118,-30),W(118,-30),W(118,-4),W(-118,-4)]),'#6F8064',[],0);
   const a=W(-80,330),b=W(0,345),c=W(80,330);el('path',{d:`M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`,stroke:C.red,'stroke-width':5,'stroke-dasharray':'12 9',fill:'none'});}};
 const drawHead=()=>{const k=.78,n=J.neck;const HG=el('g',{transform:`translate(${n[0]} ${n[1]+6}) rotate(${(J.t*.4+(p.h||0)).toFixed(1)}) scale(${k}) translate(-170 -300)`});
  el('clipPath',{id:'hc'+(figure.n=(figure.n||0)+1)},HG);const cp=HG.lastChild;el('rect',{x:-200,y:-200,width:740,height:520},cp);
  const inner=el('g',{'clip-path':`url(#${cp.id})`,filter:'url(#wob)'},HG);seed=9;(S?sulam:utas2)(inner,expr);
  if(S){P=G;const W=J.W;const L=W(-62,452),R=W(62,452),c1=W(0,470);paint(`M${L[0]} ${L[1]}Q${c1[0]} ${c1[1]-30} ${R[0]} ${R[1]}L${W(66,420)[0]} ${W(66,420)[1]}Q${c1[0]} ${W(0,400)[1]} ${W(-66,420)[0]} ${W(-66,420)[1]}Z`,'#D9A441',['#C9922F','#E4B356'],14,[3,6],[20,50],0);
   const flut=p.scarf||0;for(const [x,w,l] of [[-16,26,120],[16,24,100]]){const a=W(x,420),b=add(a,dir(J.t+flut),l);el('path',{d:cap(a,b,w),fill:'#D9A441'});
    const n=[Math.cos((J.t+flut)*D2R),-Math.sin((J.t+flut)*D2R)];for(const k of [.4,.75]){const q=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];el('path',{d:`M${q[0]-n[0]*w/2} ${q[1]-n[1]*w/2}L${q[0]+n[0]*w/2} ${q[1]+n[1]*w/2}`,stroke:C.red,'stroke-width':4})}}}
  else{P=G;const W=J.W,a=W(-40,462),b=W(40,462),c=W(0,445);el('path',{d:`M${a[0]} ${a[1]}Q${c[0]} ${c[1]+20} ${b[0]} ${b[1]}`,stroke:'#F8F4EC','stroke-width':12,fill:'none','stroke-linecap':'round'})}};
 drawArm(1);drawLeg(1);if(S){drawTorso();drawLeg(0);}else{drawLeg(0);drawTorso();}drawHead();drawArm(0);
 if(opt.book){const A=J.arm[0].w,B=J.arm[1].w,m=[(A[0]+B[0])/2,(A[1]+B[1])/2-10];P=G;
  paint(`M${m[0]-80} ${m[1]-50}L${m[0]} ${m[1]-36}L${m[0]+80} ${m[1]-50}L${m[0]+80} ${m[1]+36}L${m[0]} ${m[1]+50}L${m[0]-80} ${m[1]+36}Z`,C.red,['#A82818'],10,[3,6],[20,50],0);
  paint(`M${m[0]-72} ${m[1]-44}L${m[0]} ${m[1]-30}L${m[0]+72} ${m[1]-44}L${m[0]+72} ${m[1]+28}L${m[0]} ${m[1]+42}L${m[0]-72} ${m[1]+28}Z`,'#F8F4EC',['#EFE8DC'],6,[2,4],[20,40],0);
  for(let i=0;i<4;i++)el('path',{d:`M${m[0]-62} ${m[1]-26+i*14}l52 8M${m[0]+10} ${m[1]-18+i*14}l52 -8`,stroke:'#9A8A72','stroke-width':2.5});}
 P=keep;return J}
