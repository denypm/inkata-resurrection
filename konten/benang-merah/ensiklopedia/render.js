const {chromium}=require('playwright');const path=require('path');
const F='file://'+path.resolve(__dirname,'../feed/book.html');const only=process.argv.slice(2).map(Number);
(async()=>{const b=await chromium.launch();let p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto(F+'#0');await p.evaluate(()=>document.fonts.ready);const NP=await p.evaluate(()=>window.NP);await p.close();console.log('pages',NP);
for(let i=0;i<NP;i++){if(only.length&&!only.includes(i))continue;p=await b.newPage({viewport:{width:1080,height:1350}});p.on('pageerror',e=>console.log('ERR',i,e.message));
 await p.goto(F+'#'+i);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 await p.locator('#post').screenshot({path:path.resolve(__dirname,'halaman/hal-'+String(i+1).padStart(2,'0')+'.png')});await p.close();}
await b.close();})();
