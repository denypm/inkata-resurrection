function cr(pts,t){const n=pts.length-1,f=t*n,i=Math.min(n-1,Math.floor(f)),u=f-i;const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(n,i+2)];
 const q=(a,b,c,d)=>.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u);return [q(p0[0],p1[0],p2[0],p3[0]),q(p0[1],p1[1],p2[1],p3[1])]}
const VN=th=>th==0?'front':th==45?'tq':th==90?'side':'back';
const D2R=Math.PI/180;
// 3D-ish Sulam: joints [x(lateral, + = her left), y(down), z(+ = front)], rotate around Y.
const J3={head:[0,85,6],neck:[0,182,0],chest:[0,290,10],waist:[0,392,0],pelvis:[0,455,-4],
 shL:[66,222,0],shR:[-66,222,0],elL:[90,358,-10],elR:[-90,358,-10],wrL:[92,486,8],wrR:[-92,486,8],
 hipL:[38,478,0],hipR:[-38,478,0],knL:[36,688,10],knR:[-36,688,10],anL:[34,882,-4],anR:[-34,882,-4]};
function rotP(p,th){const c=Math.cos(th*D2R),s=Math.sin(th*D2R);return {x:p[0]*c+p[2]*s,y:p[1],d:-p[0]*s+p[2]*c}}
function ellW(a,b,th){const c=Math.cos(th*D2R),s=Math.sin(th*D2R);return Math.sqrt((a*c)**2+(b*s)**2)}
function taper(a,b,w1,w2){const dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
 return `M${a.x+nx*w1/2} ${a.y+ny*w1/2}L${b.x+nx*w2/2} ${b.y+ny*w2/2}A${w2/2} ${w2/2} 0 0 0 ${b.x-nx*w2/2} ${b.y-ny*w2/2}L${a.x-nx*w1/2} ${a.y-ny*w1/2}A${w1/2} ${w1/2} 0 0 0 ${a.x+nx*w1/2} ${a.y+ny*w1/2}Z`}
// ---------- mannequin ----------
function mannequin(th){const R=k=>rotP(J3[k],th);const items=[];const M={fill:'#EADCC4',stroke:'#2A1A14','stroke-width':2.4};
 const seg=(a,b,w1,w2,dep)=>items.push({d:dep??(R(a).d+R(b).d)/2,f:()=>el('path',Object.assign({d:taper(R(a),R(b),w1,w2)},M))});
 const joint=(k,r)=>items.push({d:R(k).d+.1,f:()=>{const p=R(k);el('circle',{cx:p.x,cy:p.y,r,fill:'#D9A441',stroke:'#2A1A14','stroke-width':2})}});
 for(const s of ['L','R']){seg('sh'+s,'el'+s,36,30);seg('el'+s,'wr'+s,30,22);seg('hip'+s,'kn'+s,54,40);seg('kn'+s,'an'+s,40,26);
  items.push({d:R('wr'+s).d,f:()=>{const p=R('wr'+s);el('ellipse',{cx:p.x,cy:p.y+20,rx:13,ry:22,fill:'#EADCC4',stroke:'#2A1A14','stroke-width':2.2})}});
  items.push({d:R('an'+s).d,f:()=>{const a=rotP([J3['an'+s][0],900,-14],th),b=rotP([J3['an'+s][0],918,58],th);el('path',Object.assign({d:taper({x:a.x,y:a.y},{x:b.x,y:b.y},36,26)},M))}});
  for(const k of ['sh','el','wr','hip','kn','an'])joint(k+s,{sh:13,el:11,wr:8,hip:14,kn:12,an:9}[k]);}
 items.push({d:0,f:()=>{const c=R('chest'),w=R('waist'),p=R('pelvis'),n=R('neck');
  el('rect',{x:n.x-16,y:n.y-14,width:32,height:44,rx:12,fill:'#EADCC4',stroke:'#2A1A14','stroke-width':2.2});
  el('ellipse',Object.assign({cx:c.x,cy:c.y,rx:ellW(70,52,th),ry:98},M));
  el('ellipse',Object.assign({cx:w.x,cy:w.y,rx:ellW(50,40,th),ry:30},M));
  el('ellipse',Object.assign({cx:p.x,cy:p.y,rx:ellW(70,50,th),ry:50},M));
  el('path',{d:`M${c.x} ${c.y-98}Q${c.x+ (th==90?22:0)} ${w.y} ${p.x} ${p.y+50}`,stroke:C.red,'stroke-width':2,fill:'none','stroke-dasharray':'6 5'});}});
 items.push({d:5,f:()=>{const h=R('head');el('ellipse',Object.assign({cx:h.x,cy:h.y,rx:th%180==90?74:66,ry:86},M));
  const ex=th%180==90?(th==90?h.x+40:h.x-40):h.x;el('path',{d:`M${h.x-80} ${h.y+14}H${h.x+80}`,stroke:C.red,'stroke-width':2,'stroke-dasharray':'6 5'});
  if(th<90){const cx=h.x+66*Math.sin(th*D2R);el('path',{d:`M${cx} ${h.y-86}Q${cx+Math.sin(th*D2R)*16} ${h.y} ${cx} ${h.y+86}`,stroke:C.red,'stroke-width':2,fill:'none','stroke-dasharray':'6 5'})}
  if(th==90){el('circle',{cx:h.x+52,cy:h.y+14,r:4,fill:'#2A1A14'});el('path',{d:`M${h.x+66} ${h.y+4}l12 18l-12 4`,stroke:'#2A1A14','stroke-width':2.2,fill:'none'})}}});
 if(th==180)items.find(i=>i.d==5).d=-5;
 items.sort((a,b)=>a.d-b.d).forEach(i=>i.f());}
// ---------- clothed ----------
const COAT=[[204,40,34],[214,70,44],[240,84,52],[290,80,56],[350,66,50],[392,70,52],[450,92,66],[530,110,80],[600,124,90],[646,130,94]];
function coatPath(th){const L=[],Rr=[];for(const [y,a,b] of COAT){const w=ellW(a,b,th),cx=rotP([0,y,(b-62)*.4],th).x;L.push([cx-w,y]);Rr.push([cx+w,y])}
 const sm=a=>{const o=[];for(let k=0;k<=60;k++)o.push(cr(a,k/60));return o};const l=sm(L),r=sm(Rr);const last=r[r.length-1],fl=l[l.length-1];
 return 'M'+l.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+`Q${((fl[0]+last[0])/2).toFixed(1)} ${(fl[1]+14).toFixed(1)} ${last[0].toFixed(1)} ${last[1].toFixed(1)}L`+r.reverse().map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z'}
function clothed(th){const R=k=>rotP(J3[k],th);const items=[];const vis=Math.cos(th*D2R);
 const pnt=(d,c,t,n=14,a=1.4)=>paint(d,c,t,n,[3,7],[20,60],a);
 for(const s of ['L','R']){const near=R('sh'+s).d;
  // legs
  items.push({d:R('kn'+s).d-60,f:()=>{pnt(taper(R('hip'+s),R('kn'+s),46,38),'#2A2A33',['#33333D']);pnt(taper(R('kn'+s),R('an'+s),38,30),'#2A2A33',['#33333D']);
   const a=R('an'+s),b=rotP([J3['an'+s][0],J3['an'+s][1]-46,J3['an'+s][2]],th);el('path',{d:taper(b,a,40,38),fill:'#F1E6D2'});
   for(const k of [.25,.6,.9]){const y=b.y+(a.y-b.y)*k;el('path',{d:`M${a.x-20} ${y}h40`,stroke:C.red,'stroke-width':4})}
   const h=rotP([J3['an'+s][0],910,-16],th),t=rotP([J3['an'+s][0],922,60],th);pnt(taper(a,h,42,44),'#9E3A22',['#8A2E1A','#B5462A'],8,0);pnt(taper(h,t,40,30),'#9E3A22',['#8A2E1A'],8,0);
   el('path',{d:`M${Math.min(h.x,t.x)-18} ${Math.max(h.y,t.y)+16}H${Math.max(h.x,t.x)+18}`,stroke:'#4A2016','stroke-width':7});
   if(vis>-.3)for(const y of [890,904])el('path',{d:`M${a.x-8} ${y}l16 4M${a.x-8} ${y+4}l16 -4`,stroke:'#F1E6D2','stroke-width':2.2})}});
  // arms (sleeves)
  items.push({d:Math.abs(near)<20?2:near,f:()=>{pnt(taper(R('sh'+s),R('el'+s),46,40),'#183B37',TE);pnt(taper(R('el'+s),R('wr'+s),40,36),'#183B37',TE);
   const w=R('wr'+s);el('path',{d:taper(rotP([J3['wr'+s][0],J3['wr'+s][1]-16,J3['wr'+s][2]],th),w,42,42),fill:'#0F2826'});
   pnt(`M${w.x} ${w.y-6}a12 20 0 1 0 .1 0Z`,C.skin,SK,6,0)}});}
 // coat body
 items.push({d:0,f:()=>{pnt(coatPath(th),C.teal,TE,140,1.57);
  if(vis>.2){const s=Math.sin(th*D2R);for(const [y,b] of [[300,60],[380,64],[460,76],[540,86]]){const x=rotP([0,y,b],th).x;el('rect',{x:x-12*vis-2,y:y-5,width:24*vis+4,height:10,rx:5,fill:'#E7D8BD'})}
   const t=rotP([0,215,48],th),bm=rotP([0,636,96],th);el('path',{d:`M${t.x} ${t.y}L${bm.x} ${bm.y}`,stroke:'#0F2826','stroke-width':3,opacity:.6})}
  if(vis<-.2){const t=rotP([0,215,-48],th),bm=rotP([0,636,-96],th);el('path',{d:`M${t.x} ${t.y}L${bm.x} ${bm.y}`,stroke:'#0F2826','stroke-width':3,opacity:.5})}
  // hem shadow
  el('path',{d:coatPath(th).replace(/Z$/,''),fill:'none',stroke:'#0F2826','stroke-width':0});}});
 // bag at her right hip (x=-1)
 const bagP=[-112,470,18],bag=rotP(bagP,th);
 items.push({d:bag.d+(Math.abs(bag.d)<10?40:0),f:()=>{const st=rotP([66,214,30],th),mid=rotP([0,330,70],th);
  if(rotP([0,330,70],th).d>0)el('path',{d:`M${st.x} ${st.y}Q${mid.x} ${mid.y} ${bag.x} ${bag.y-36}`,stroke:'#7A3420','stroke-width':10,fill:'none','stroke-linecap':'round'});
  else {const m2=rotP([0,330,-70],th);el('path',{d:`M${st.x} ${st.y}Q${m2.x} ${m2.y} ${bag.x} ${bag.y-36}`,stroke:'#7A3420','stroke-width':10,fill:'none','stroke-linecap':'round'})}
  const bw=ellW(54,20,th);pnt(`M${bag.x-bw} ${bag.y-40}H${bag.x+bw}V${bag.y+40}C${bag.x+bw} ${bag.y+50} ${bag.x-bw} ${bag.y+50} ${bag.x-bw} ${bag.y+40}Z`,'#B5462A',['#A23E24','#C8572F'],12,0);
  pnt(`M${bag.x-bw-2} ${bag.y-42}H${bag.x+bw+2}V${bag.y-4}C${bag.x+bw/2} ${bag.y+4} ${bag.x-bw/2} ${bag.y+4} ${bag.x-bw-2} ${bag.y-4}Z`,'#9E3A22',[],0);
  pnt(`M${bag.x-10} ${bag.y-60}H${bag.x+10}V${bag.y-38}H${bag.x-10}Z`,C.red,[],0);
  el('path',{d:`M${bag.x} ${bag.y+20}C${bag.x-60} ${bag.y+120} ${bag.x-20} ${bag.y+260} ${bag.x-50} ${bag.y+360}S${bag.x+10} ${bag.y+452} ${bag.x+60} ${bag.y+456}`,stroke:C.red,'stroke-width':4,fill:'none','stroke-linecap':'round'})}});
 // head + scarf
 items.push({d:8,f:()=>{
  const h=R('head');const g=el('g',{transform:`translate(${h.x} ${h.y}) scale(1.12)`});const kp=P;P=g;seed=9;window.SKIPBACK=true;VIEWS[VN(th)]();window.SKIPBACK=false;P=kp;
  // thick scarf wrapped high around the neck (covers the neck, as in the guideline)
  const n=rotP([0,196,8],th);const w=ellW(66,56,th);
  pnt(`M${n.x-w+4} ${n.y-28}Q${n.x} ${n.y-14} ${n.x+w-4} ${n.y-28}L${n.x+w+2} ${n.y+22}Q${n.x} ${n.y+40} ${n.x-w-2} ${n.y+22}Z`,'#D9A441',['#C9922F','#E4B356'],18,0);
  for(const dy of [-8,10])el('path',{d:`M${n.x-w} ${n.y+dy}Q${n.x} ${n.y+dy+14} ${n.x+w} ${n.y+dy}`,stroke:C.red,'stroke-width':6,fill:'none'});
  el('path',{d:`M${n.x-w+4} ${n.y-28}Q${n.x} ${n.y-14} ${n.x+w-4} ${n.y-28}`,stroke:'#B8862C','stroke-width':3,fill:'none'});
  if(vis>-.2)for(const [x,l] of [[-16,150],[16,128]]){const a=rotP([x,232,58],th),bb=rotP([x+4,232+l,64],th);el('path',{d:taper(a,bb,30,28),fill:'#D9A441'});
   for(const k of [.3,.6,.9]){const y=a.y+(bb.y-a.y)*k;el('path',{d:`M${a.x-15} ${y}h30`,stroke:C.red,'stroke-width':5})}}}});

 items.push({d:-150,f:()=>{const h=R('head');const g=el('g',{transform:`translate(${h.x} ${h.y})`});const kp=P;P=g;seed=9;HAIR[VN(th)].back();P=kp}});
 items.push({d:-1,f:()=>{const h=R('head');pnt(`M${h.x-17} ${h.y+60}L${h.x-19} ${h.y+130}H${h.x+19}L${h.x+17} ${h.y+60}Z`,C.skin,SK,6,1.57);el('path',{d:`M${h.x-10} ${h.y+88}q10 8 20 0`,stroke:'#D9A788','stroke-width':3,fill:'none',opacity:.6})}});
 if(th==180)items[items.length-1].d=-200,items.find(i=>i.d==0).d=1;
 items.sort((a,b)=>a.d-b.d).forEach(i=>i.f());}
