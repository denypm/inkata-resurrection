// motion / emotion effects library
const FX={
 speed(x,y,len=160,n=5){for(let i=0;i<n;i++)el('path',{d:`M${x-i*6} ${y+i*34}h${-len+i*18}`,stroke:'#3B1F14','stroke-width':6-i*.6,'stroke-linecap':'round',opacity:.55})},
 dust(x,y,s=1){for(const [dx,dy,r] of [[0,0,26],[-34,8,18],[30,10,16],[-60,14,11]]){paint(`M${x+dx*s-r*s} ${y+dy*s}a${r*s} ${r*s*.8} 0 1 0 ${2*r*s} 0a${r*s} ${r*s*.8} 0 1 0 ${-2*r*s} 0Z`,'#E2D6BF',['#D8CBB0','#EFE6D4'],6,[3,6],[8,20])}},
 jump(x,y){for(const dx of [-50,0,50])el('path',{d:`M${x+dx} ${y}v46`,stroke:'#3B1F14','stroke-width':5,'stroke-linecap':'round',opacity:.5});},
 shadow(x,y,w=110){el('ellipse',{cx:x,cy:y,rx:w,ry:14,fill:'#2A1A14',opacity:.16,filter:'url(#blur)'})},
 sweat(x,y,s=1){el('path',{d:`M${x} ${y-18*s}C${x+10*s} ${y-2*s} ${x+12*s} ${y+8*s} ${x} ${y+12*s}C${x-12*s} ${y+8*s} ${x-10*s} ${y-2*s} ${x} ${y-18*s}Z`,fill:'#9FD0F0',stroke:'#3B1F14','stroke-width':2.5})},
 sparkle(x,y,s=1,c=C.yellow){el('path',{d:`M${x} ${y-24*s}L${x+6*s} ${y-6*s}L${x+24*s} ${y}L${x+6*s} ${y+6*s}L${x} ${y+24*s}L${x-6*s} ${y+6*s}L${x-24*s} ${y}L${x-6*s} ${y-6*s}Z`,fill:c})},
 qmark(x,y,s=1){el('text',{x,y,'font-family':'Gochi Hand','font-size':90*s,fill:C.red,'text-anchor':'middle'}).textContent='?'},
 excl(x,y,s=1){el('text',{x,y,'font-family':'Gochi Hand','font-size':90*s,fill:C.red,'text-anchor':'middle'}).textContent='!';
  for(const a of [-40,0,40]){const r=a*D2R;el('path',{d:`M${x+Math.sin(r)*70*s} ${y-80*s-Math.cos(r)*20*s}l${Math.sin(r)*30*s} ${-Math.cos(r)*30*s}`,stroke:C.red,'stroke-width':5,'stroke-linecap':'round'})}},
 heart(x,y,s=1){el('path',{d:`M${x} ${y+20*s}C${x-40*s} ${y-6*s} ${x-24*s} ${y-36*s} ${x} ${y-16*s}C${x+24*s} ${y-36*s} ${x+40*s} ${y-6*s} ${x} ${y+20*s}Z`,fill:C.red})},
 zzz(x,y,s=1){el('text',{x,y,'font-family':'Instrument Serif','font-style':'italic','font-size':60*s,fill:'#3B1F14'}).textContent='zzz'},
 note(x,y,s=1){el('path',{d:`M${x} ${y}v${-50*s}l${30*s} ${-10*s}v${50*s}`,stroke:'#3B1F14','stroke-width':5,fill:'none'});el('ellipse',{cx:x-8*s,cy:y,rx:11*s,ry:8*s,fill:'#3B1F14'});el('ellipse',{cx:x+22*s,cy:y-10*s,rx:11*s,ry:8*s,fill:'#3B1F14'})},
 wave(x,y,s=1){for(const r of [40,62,84])el('path',{d:`M${x-r*s*.7} ${y-r*s*.7}A${r*s} ${r*s} 0 0 1 ${x+r*s*.7} ${y-r*s*.7}`,stroke:'#3B1F14','stroke-width':4,fill:'none',opacity:.5,'stroke-linecap':'round'})},
 thread(x,y,s=1){el('path',{d:`M${x-80*s} ${y+30*s}C${x-40*s} ${y-40*s} ${x+10*s} ${y+50*s} ${x+40*s} ${y-10*s}S${x+80*s} ${y-50*s} ${x+90*s} ${y}`,stroke:C.red,'stroke-width':5,fill:'none','stroke-linecap':'round'})},
 paper(x,y,s=1,r=-12){const g=el('g',{transform:`translate(${x} ${y}) rotate(${r}) scale(${s})`});el('rect',{x:-34,y:-44,width:68,height:88,fill:'#F8F4EC',stroke:'#3B1F14','stroke-width':2},g);for(let k=0;k<4;k++)el('path',{d:`M-24 ${-28+k*16}h${k==3?26:48}`,stroke:'#9A8A72','stroke-width':3},g)},
 bulb(x,y,s=1){el('circle',{cx:x,cy:y,r:28*s,fill:C.yellow,stroke:'#3B1F14','stroke-width':3});el('rect',{x:x-12*s,y:y+24*s,width:24*s,height:16*s,fill:'#9A958C',stroke:'#3B1F14','stroke-width':2});
  for(const a of [-60,-30,0,30,60]){const r=a*D2R;el('path',{d:`M${x+Math.sin(r)*40*s} ${y-Math.cos(r)*40*s}l${Math.sin(r)*16*s} ${-Math.cos(r)*16*s}`,stroke:C.yellow,'stroke-width':4,'stroke-linecap':'round'})}},
 books(x,y,s=1){[[C.red,0],[C.sage,1],[C.yellow,2],[C.cream,3]].forEach(([c,i])=>{paint(`M${x-90*s+(i%2)*8} ${y-(i+1)*34*s}h${180*s-(i%2)*14}v${32*s}h${-(180*s-(i%2)*14)}Z`,c,[c],6,[3,6],[20,60],0);el('path',{d:`M${x-80*s+(i%2)*8} ${y-(i+1)*34*s+16*s}h${160*s-(i%2)*14}`,stroke:i==3?'#9A8A72':'#F1E6D2','stroke-width':3})})},
};
