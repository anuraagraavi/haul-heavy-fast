// Run after the supported production build. Checks directory geography without changing routing.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync,existsSync} = require('node:fs');
const {join} = require('node:path');
const root=join(__dirname,'..','dist');
const slugs=['san-mateo-county','alameda-county','santa-clara-county','contra-costa-county'];
const read=(route)=>readFileSync(join(root,route,'index.html'),'utf8');
const main=(html)=>html.slice(html.indexOf('<main'),html.lastIndexOf('</main>')).replace(/<script[\s\S]*?<\/script>/g,'');
const links=(html)=>[...html.matchAll(/href="(\/towing-[a-z-]+)"/g)].map(m=>m[1]);
const directorySection=(html)=>html.split('All Cities We Serve')[1].split('Not sure which location page')[0];
const group=(html,name)=>html.split(`>${name}</h3>`)[1].split('</div></div>')[0];
const phoneDigits=(html)=>[...html.matchAll(/href="tel:([^\"]+)"/g)].map(m=>m[1].replace(/\D/g,''));
test('fresh county build output exists',()=>{for(const s of [...slugs,'../locations'])assert.ok(existsSync(join(root,s==='../locations'?'locations':`locations/${s}`,'index.html')),`missing ${s}; run npm run build`);});
test('directory lists each of the 26 city pages once',()=>{const all=links(directorySection(main(read('locations'))));assert.equal(all.length,26);assert.equal(new Set(all).size,26);assert.ok(all.includes('/towing-san-francisco'));assert.ok(all.includes('/towing-stockton'));});
test('Palo Alto is listed geographically in Santa Clara, not San Mateo',()=>{const html=directorySection(main(read('locations')));assert.ok(links(group(html,'Santa Clara County')).includes('/towing-palo-alto'));assert.ok(!links(group(html,'San Mateo County')).includes('/towing-palo-alto'));});
test('county city grid excludes neighboring county cities',()=>{const grid=s=>main(read(`locations/${s}`)).split(`Cities we serve in `)[1].split('How soon we can reach you')[0];assert.ok(!links(grid('san-mateo-county')).includes('/towing-san-francisco'));assert.ok(!links(grid('san-mateo-county')).includes('/towing-palo-alto'));assert.ok(links(grid('santa-clara-county')).includes('/towing-palo-alto'));});
test('approved county dispatch phones remain callable',()=>{const expected=['6508812400','5108003800','4088003800','9258882400'];slugs.forEach((s,i)=>assert.ok(phoneDigits(read(`locations/${s}`)).some(n=>n.endsWith(expected[i])),`${s}: missing regional number`));assert.ok(phoneDigits(read('towing-palo-alto')).some(n=>n.endsWith('6508812400')));});
test('counties have sourced guidance, commercial offering and qualified response wording',()=>{for(const s of slugs){const html=main(read(`locations/${s}`));assert.match(html,/Source: /);assert.match(html,/Commercial towing and equipment transport/);assert.match(html,/How soon we can reach you/);assert.match(html,/15 minutes/);assert.match(html,/(?:not|no).*guarantee/i);assert.doesNotMatch(html,/Cities (&amp;|&) districts|Freeways (&amp;|&) landmarks/);}});
test('county FAQs do not repeat another county question or answer',()=>{const seen=new Set();for(const s of slugs){const html=main(read(`locations/${s}`));for(const match of html.matchAll(/<details[\s\S]*?<\/details>/g)){const text=match[0].replace(/<\/summary>/g,'\n').replace(/<[^>]+>/g,' ').split('\n').map(v=>v.replace(/\s+/g,' ').trim());for(const value of text){assert.ok(!seen.has(value),`${s}: repeated FAQ: ${value}`);seen.add(value);}}}});

// Editorial regression threshold only; Google has no numeric uniqueness requirement.
test('county pages are mostly distinct from one another',()=>{
 const blocks=(s)=>main(read(`locations/${s}`)).replace(/<(?:\/)?(?:p|h[1-6]|li|div|section|article|summary|details|label|button|a|span|option|ul)\b[^>]*>/g,'\n').replace(/<[^>]+>/g,' ').split('\n').map(v=>v.replace(/San Mateo County|Alameda County|Santa Clara County|Contra Costa County/g,'{county}').replace(/\s+/g,' ').trim()).filter(Boolean);
 const all=Object.fromEntries(slugs.map(s=>[s,blocks(s)]));
 const words=lines=>lines.reduce((n,l)=>n+l.split(' ').length,0);
 for(const s of slugs){const others=new Set(slugs.filter(o=>o!==s).flatMap(o=>all[o]));const share=words(all[s].filter(v=>!others.has(v)))/words(all[s]);console.log(`${s}: ${(share*100).toFixed(1)}% distinct blocks`);assert.ok(share>=0.5,`${s}: less than half distinct text`);}
});
