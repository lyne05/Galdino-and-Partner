import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {INDUSTRIES,industryUrl} from '../src/data/industries.ts';
import {INDUSTRY_DETAILS} from '../src/data/industry-details.ts';
import {INDUSTRY_STORIES} from '../src/data/industry-stories.ts';
import {INDUSTRY_NEEDS} from '../src/data/industry-needs.ts';
import {INDUSTRY_PAGE_COPY} from '../src/data/industry-page-copy.ts';
import {serviceById,serviceUrl} from '../src/data/services.ts';
assert.equal(INDUSTRIES.length,6);
for(const industry of INDUSTRIES){
 const detail=INDUSTRY_DETAILS[industry.id],story=INDUSTRY_STORIES[industry.id],needs=INDUSTRY_NEEDS[industry.id],copy=INDUSTRY_PAGE_COPY[industry.id];
 assert.deepEqual(Object.keys(needs).sort(),detail.sections.map(s=>s.anchor).sort());
 for(const locale of ['id','en']){
  const path=industryUrl(industry,locale),$=load(readFileSync('dist/client'+path+'index.html','utf8'));
  assert.equal($('.industry-considerations').length,1);assert.equal($('.industry-support').length,1);assert.equal($('.industry-topic-tabs').length,0);assert.equal($('.story-next').length,0);
  assert.ok($('.story-intro').text().includes(copy.intro[locale]));assert.equal($('#industry-considerations-title').text(),copy.considerations[locale]);
  assert.equal($('.industry-consideration').length,detail.sections.length);assert.equal($('details.industry-support-item').length,detail.sections.length);assert.equal($('.industry-service-selection').length,0);
  for(const section of detail.sections){
   const consideration=$('#consideration-'+section.anchor),support=$('#industry-'+section.anchor),need=needs[section.anchor],chapter=story.chapters[section.anchor];
   assert.equal(consideration.find('h3').first().text(),need.label[locale]);assert.ok(consideration.text().includes(need.situation[locale]));assert.equal(consideration.find('.industry-checklist li').length,3);
   for(const check of need.checks[locale])assert.ok(consideration.text().includes(check),path+' missing '+check);
   assert.equal(consideration.find('a').attr('href'),'#industry-'+section.anchor);assert.ok(support.find('summary').text().includes(need.label[locale]));assert.ok(support.text().includes(need.help[locale]));assert.ok(support.text().includes(need.benefit[locale]));
   for(const link of support.find('a').toArray()){assert.ok(!/[↗→←↓↑]/.test($(link).text()));assert.equal($(link).find('svg').length,0);}
   if(chapter.layout==='standards')for(const point of chapter.points)assert.ok(support.text().includes(point.text[locale]));
   for(const serviceId of section.services){const service=serviceById(serviceId);assert.ok(service);assert.ok(support.find('a').toArray().some(a=>$(a).attr('href')===serviceUrl(service,locale)));}
  }
  for(const document of copy.documents[locale])assert.ok($('.industry-preparation').text().includes(document));
 }
}
for(const locale of ['id','en']){const $=load(readFileSync(`dist/client/${locale}/industries/index.html`,'utf8'));assert.equal($('.industry-cover-card').length,6);assert.equal($('.regulatory-section').length,1);}
console.log('Industry validation passed: 12 bilingual pages; visible considerations separated from support; complete checklists, explanations, service links and documents.');
