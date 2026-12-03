const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2160,height:2700}});p.on('pageerror',e=>console.log('ERR',e.message));
for(const m of process.argv.slice(2)){await p.goto('file://'+process.cwd()+'/sheet.html#'+m);await p.reload();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);await p.screenshot({path:`actlook-${m}.png`});}
await b.close();})();
