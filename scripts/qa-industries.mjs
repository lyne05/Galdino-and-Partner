process.env.HOST='127.0.0.1';process.env.PORT='4338';await import('../dist/server/entry.mjs');
import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:'msedge',headless:true});
const errors=[];
for(const width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
 page.on('pageerror',e=>errors.push(e.message));
 for(const [name,path] of [['index','/id/industries/'],['detail','/id/industries/manufaktur/'],['english','/en/industries/healthcare/']]){
  const res=await page.goto('http://127.0.0.1:4338'+path);await page.locator('img').evaluateAll(async imgs=>{for(const img of imgs)img.loading='eager';await Promise.all(imgs.map(i=>i.decode().catch(()=>{})))});
  await page.screenshot({path:`reports/industries-restored-${name}-${width}.png`,fullPage:true});
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  console.log(JSON.stringify({path,width,status:res.status(),overflow,h1:await page.locator('h1').count(),cards:await page.locator('.industry-cover-card').count()}));
  if(overflow)errors.push(`Overflow ${path} ${width}`);
  if(name==='index' && await page.locator('.industry-cover-card').count()!==6)errors.push('Expected six industry cards');
 }
 await page.close();
}
await browser.close();if(errors.length)throw Error(errors.join('\n'));

process.exit(0);


