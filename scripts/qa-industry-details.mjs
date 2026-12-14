import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
process.env.HOST='127.0.0.1';process.env.PORT='4339';await import('../dist/server/entry.mjs');
const browser=await chromium.launch({channel:'chrome',headless:true,timeout:20000});
try{
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4339/id/');const homeCompanyTitleSize=await page.locator('#company-title').evaluate(el=>getComputedStyle(el).fontSize);
  await page.goto('http://127.0.0.1:4339/id/industries/');const consent=page.getByRole('button',{name:'Tolak opsional',exact:true});if(await consent.isVisible())await consent.click();
  const paths=await page.locator('.industry-cover-card h3 a').evaluateAll(links=>links.map(a=>a.getAttribute('href')));assert.equal(paths.length,6);
  for(const path of process.env.EXPERIENCE_ONLY ? [] : paths){
   await page.goto('http://127.0.0.1:4339/id/industries/');await page.locator(`.industry-cover-card h3 a[href="${path}"]`).click();await page.waitForURL('**'+path);
   assert.equal(await page.locator('.story-next').count(),0);assert.equal(await page.getByRole('heading',{name:'Plan the next steps together.',exact:true}).count(),0);
   assert.equal(await page.locator('.scene-hero__visual--cutout').count(),1);assert.equal(await page.locator('.home-closing').getAttribute('data-building'),'Bakrie Tower, Kuningan Jakarta');assert.equal((await page.locator('.final-cta__kicker').textContent()).trim(),'Mulai pengurusan izin');
   assert.equal(await page.getByRole('tab').count(),0);const considerations=page.locator('.industry-consideration'),support=page.locator('.industry-support-item');assert.ok(await considerations.count()>=3);assert.equal(await support.count(),await considerations.count());
   for(let n=0;n<await considerations.count();n++){assert.ok(await considerations.nth(n).isVisible());assert.equal(await considerations.nth(n).locator('.industry-checklist li').count(),3);await considerations.nth(n).getByRole('link').click();assert.ok(await support.nth(n).getAttribute('open')!==null);assert.ok(await support.nth(n).locator('.industry-help-text').isVisible());assert.ok(await support.nth(n).locator('.industry-need-benefit').isVisible());}
   await support.first().locator('summary').focus();await support.first().locator('summary').press('Enter');assert.ok(await support.first().getAttribute('open')!==null);await support.first().locator('summary').press('Enter');assert.equal(await support.first().getAttribute('open'),null);await support.first().locator('summary').click();
   assert.equal(await page.locator('.industry-service-selection').count(),0);
   assert.equal(await page.locator('.industry-feature h2').evaluate(el=>getComputedStyle(el).fontSize),homeCompanyTitleSize);
   assert.equal(await page.locator('.industry-feature').evaluate(el=>getComputedStyle(el).padding),'0px');
   assert.equal(await page.locator('.industry-feature').evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)');
   const prep=await page.locator('.industry-preparation-grid').evaluate(el=>{const image=el.querySelector('figure').getBoundingClientRect(),copy=el.querySelector(':scope>div').getBoundingClientRect();return {imageX:image.x,copyX:copy.x,width:image.width}});if(width>850){assert.ok(prep.width>=400);assert.ok(prep.imageX>prep.copyX);}
   assert.equal(await page.locator('.industry-button svg,.industry-button span').count(),0);assert.equal(await page.locator('.industry-related-links a svg,.industry-related-links a span').count(),0);
   for(const link of await page.locator('.industry-section-top a,.industry-service-selection .industry-rule-link').all())assert.equal(await link.locator('svg path').getAttribute('d'),'M3 10h13m-5-5 5 5-5 5');assert.equal(await page.locator('.industry-preparation').count(),1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,path);
   await page.locator('img').evaluateAll(async imgs=>{for(const img of imgs)img.loading='eager';await Promise.all(imgs.map(i=>i.decode().catch(()=>{})))});await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`reports/industry-clear-${path.split('/').filter(Boolean).at(-1)}-${width}.png`,fullPage:true});console.log(JSON.stringify({path,width,topics:await considerations.count(),overflow:false}));
  }
  for(const locale of process.env.INDUSTRY_ONLY ? [] : ['id','en']){
   await page.goto(`http://127.0.0.1:4339/${locale}/blog/`);const insight=await page.locator('.journal-item--lead').evaluate(el=>({width:el.getBoundingClientRect().width,bg:getComputedStyle(el).backgroundColor}));const insightGrid=await page.locator('.journal-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
   await page.goto(`http://127.0.0.1:4339/${locale}/projects/`);assert.equal(await page.locator('[data-case]:visible').count(),12);assert.equal(await page.locator('.case-entry--lead:visible').count(),1);
   const lead=await page.locator('.case-entry--lead').evaluate(el=>({width:el.getBoundingClientRect().width,bg:getComputedStyle(el).backgroundColor,display:getComputedStyle(el).display}));assert.ok(Math.abs(lead.width-insight.width)<2);assert.equal(lead.bg,'rgb(32, 32, 32)');assert.equal(await page.locator('.case-entry--lead .case-photo').evaluate(el=>getComputedStyle(el).position),'absolute');assert.equal(await page.locator('.case-entry--lead h3').evaluate(el=>getComputedStyle(el).color),'rgb(255, 255, 255)');assert.equal(await page.locator('.case-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),insightGrid);
   await page.locator('#case-service').selectOption('lingkungan');assert.equal(await page.locator('[data-case]:visible').count(),2);assert.equal(await page.locator('.case-entry--lead:visible').count(),1);assert.equal(await page.locator('[data-case]:visible').first().getAttribute('class').then(v=>v.includes('case-entry--lead')),true);
   await page.locator('.case-filters button[type=reset]').click();await page.waitForFunction(()=>document.querySelectorAll('[data-case]:not([hidden])').length===12);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.locator('img').evaluateAll(async imgs=>{for(const img of imgs)img.loading='eager';await Promise.all(imgs.map(i=>i.decode().catch(()=>{})))});await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`reports/experiences-hybrid-${locale}-${width}.png`,fullPage:true});
  }
  await page.goto('http://127.0.0.1:4339/en/industries/healthcare/');assert.equal(await page.locator('.industry-consideration').count(),4);assert.equal(await page.locator('.industry-support-item').count(),4);assert.equal(await page.locator('.story-next').count(),0);assert.equal((await page.locator('.final-cta__kicker').textContent()).trim(),'Start your permit process');assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close();}
console.log('Browser checks passed: six industry routes, consideration links and support accordion keyboard interaction, no removed section, hybrid photo-overlay experience cards in the Insights grid, filters and reset, bilingual desktop/mobile.');process.exit(0);

