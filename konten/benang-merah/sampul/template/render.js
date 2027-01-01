// Render sampul dari data.json pesanan.
// node template/render.js pesanan/<slug>/data.json [--pilihan]   (--pilihan = buat pratinjau 3 gaya untuk dipilih klien)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const dataPath=path.resolve(process.argv[2]);const dir=path.dirname(dataPath);const D=JSON.parse(fs.readFileSync(dataPath,'utf8'));
const PILIHAN=process.argv.includes('--pilihan');const tpl=path.join(__dirname,'sampul.html');
const rel=path.relative(__dirname,dataPath).split(path.sep).join('/');
(async()=>{
 const b=await chromium.launch({args:['--allow-file-access-from-files']});
 async function render(gaya,k){
  const p=await b.newPage({viewport:{width:800,height:600},deviceScaleFactor:k});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='warning'||m.type()==='error')errs.push(m.text())});
  await p.goto('file://'+tpl+'?data='+encodeURIComponent(rel)+'&gaya='+gaya);
  await p.waitForFunction('window.ready===true',null,{timeout:60000});await p.waitForTimeout(400);
  const S=await p.evaluate(()=>window.SPEC);await p.setViewportSize({width:S.px[0],height:S.px[1]});await p.waitForTimeout(300);
  if(errs.length)console.log('  peringatan:',errs.join(' | '));
  return {p,S};
 }
 const out=n=>path.join(dir,n);
 if(PILIHAN){
  const files=[];
  for(const g of ['klasik','ilustrasi','tipografi']){const {p,S}=await render(g,.5);const FX=(3+S.trim[0]+S.punggung_mm)*10;
   const f=out(`pilihan-${g}.png`);await p.screenshot({path:f,clip:{x:FX,y:0,width:(S.trim[0]+3)*10,height:S.px[1]}});files.push(f);await p.close();console.log('✓',path.basename(f))}
  console.log('pratinjau pilihan siap di',dir);
 } else {
  const g=D.gaya||'klasik';const {p,S}=await render(g,1.2);
  await p.screenshot({path:out('sampul-lengkap.png'),clip:{x:0,y:0,width:S.px[0],height:S.px[1]}});
  const FX=(3+S.trim[0]+S.punggung_mm)*10;
  await p.screenshot({path:out('sampul-depan.png'),clip:{x:FX,y:30,width:S.trim[0]*10,height:S.trim[1]*10}});
  // PDF cetak: ukuran fisik persis (mm), termasuk bleed
  await p.pdf({path:out('sampul-cetak.pdf'),width:S.total_mm[0]+'mm',height:S.total_mm[1]+'mm',printBackground:true,pageRanges:'1',
   scale:1/(S.px[0]/(S.total_mm[0]/25.4*96))});
  await p.close();
  const q=await b.newPage({viewport:{width:800,height:600}});await q.goto('file://'+tpl+'?data='+encodeURIComponent(rel)+'&gaya='+g+'&panduan=1');
  await q.waitForFunction('window.ready===true');await q.setViewportSize({width:S.px[0],height:S.px[1]});await q.waitForTimeout(300);
  await q.screenshot({path:out('sampul-panduan.png'),scale:'css'});
  const spec=Object.assign({gaya:g},S);fs.writeFileSync(out('spesifikasi.json'),JSON.stringify(spec,null,1));
  console.log('✓ sampul-lengkap.png, sampul-depan.png, sampul-cetak.pdf, sampul-panduan.png');
  console.log(`  ukuran ${S.ukuran} · ${S.halaman} hlm ${S.kertas} → punggung ${S.punggung_mm} mm · file ${S.total_mm[0]}×${S.total_mm[1]} mm`);
 }
 await b.close();
})();
