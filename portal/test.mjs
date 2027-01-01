import test from 'node:test';import assert from 'node:assert/strict';import {readFile,readdir,stat} from 'node:fs/promises';import {join,resolve,dirname} from 'node:path';import {pages} from './content.mjs';
import {boot4Maven,coreVersion,studioVersion} from './release.mjs';
const root=resolve('build');
test('documentation indexes lead to the matching language installation guide and appear in the sitemap',async()=>{
 const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');
 for(const [prefix,lang,title] of [['','ko','문서'],['en/','en','Documentation']]){
  const html=await readFile(join(root,prefix+'docs/index.html'),'utf8');
  assert.ok(html.includes('<html lang="'+lang+'">'));
  assert.ok(html.includes('<h1>'+title+'</h1>'));
  const main=html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
  assert.ok(main.includes('href="/'+prefix+'docs/start/"'));
  if(lang==='en')assert.doesNotMatch(html.replaceAll('한국어',''),/[가-힣]/);
  const canonical=html.match(/rel="canonical" href="([^"]+)"/)[1];
  assert.equal(new URL(canonical).pathname,'/'+prefix+'docs/');
  assert.ok(sitemap.includes('<loc>'+canonical+'</loc>'));
 }
});
async function files(dir){let all=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);all.push(...e.isDirectory()?await files(p):[p]);}return all;}
test('all expected pages generated with accessible structure',async()=>{for(const p of ['index.html','docs/index.html','404.html',...pages.map(p=>'docs/'+p.slug+'/index.html')]){const html=await readFile(join(root,p),'utf8');assert.match(html,/<html lang="ko">/);assert.match(html,/name="viewport"/);assert.equal((html.match(/<h1[ >]/g)||[]).length,1);assert.match(html,/id="main"/);assert.match(html,/aria-labelledby="search-title"/);assert.match(html,/rel="canonical"/);assert.doesNotMatch(html,/dyte|hipaa|soc compliant|statuspage|googletagmanager|algolia/i);}});
test('internal links and asset paths resolve, including anchors',async()=>{for(const file of (await files(root)).filter(p=>p.endsWith('.html'))){const html=await readFile(file,'utf8');for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){const raw=m[1];if(/^https?:\/\//.test(raw))continue;const [path,hash]=raw.split('#');let target=path?(path.startsWith('/')?join(root,path):resolve(dirname(file),path)):file;if((await stat(target)).isDirectory())target=join(target,'index.html');await stat(target);if(hash){assert.match(await readFile(target,'utf8'),new RegExp('id="'+hash+'"'));}}}});
test('search includes all pages and important terms',async()=>{const search=JSON.parse(await readFile(join(root,'search.json'),'utf8'));assert.equal(search.length,pages.length);for(const word of ['ruleSetId','rollback','rate limit'])assert.ok(search.some(p=>(p.title+' '+p.text).toLowerCase().includes(word.toLowerCase())),word);});
test('only explicit portal files are shipped',async()=>{const output=await files(root);assert.equal(output.filter(p=>p.endsWith('.html')).length,2*(pages.length+3));assert.ok(output.every(p=>!p.includes('/modules/')&&!p.includes('/static/')));assert.equal(await readFile(join(root,'LICENSE'),'utf8'),await readFile('LICENSE','utf8'));assert.ok((await stat(join(root,'assets/style.css'))).size<40000);});
test('current Maven coordinates, upgrade notes and Spring advisories are visible in both languages',async()=>{
 const {pages:english}=await import('./content.en.mjs');
 for(const locale of [pages,english]){
  const start=locale.find(p=>p.slug==='start');
  const recipe=start.sections.map(s=>s.code||'').join('\n');
  assert.ok(recipe.includes('<artifactId>fluxgate-spring-boot4-starter</artifactId>\n    <version>'+coreVersion+'</version>'));
  assert.ok(recipe.includes('io.github.openfluxgate:fluxgate-spring-boot4-starter:'+coreVersion));
  assert.ok(recipe.includes('<artifactId>fluxgate-testkit</artifactId>\n    <version>'+coreVersion+'</version>\n    <scope>test</scope>'));
  assert.ok(recipe.includes('git clone --branch v'+coreVersion+' '));
  assert.match(recipe,/dependency:tree/);
  assert.match(recipe,/dependencyInsight/);
  for(const starter of ['fluxgate-spring-boot3-starter','fluxgate-spring-boot2-starter']) assert.ok(JSON.stringify(start).includes(starter),starter);
  const maven=JSON.stringify(start.sections.find(s=>s.code===boot4Maven));
  for(const term of ['fluxgate-redis-ratelimiter','fluxgate-mongo-adapter','5.2.1','README.md#mongodb-driver']) assert.ok(maven.includes(term),term);
  assert.ok(start.sections.flatMap(s=>s.links||[]).some(([,url])=>url.endsWith('/releases/tag/v0.3.8')));
  const upgradePage=locale.find(p=>p.slug==='upgrade');
  const oldIndex=upgradePage.sections.find(s=>(s.links||[]).some(([,url])=>url.includes('lts-mongo-identity-migration')));
  assert.ok(oldIndex?.text.includes('unique id_1'),'unique id_1');
  const upgrade=JSON.stringify(upgradePage);
  for(const term of ['0.3.7','ACL','TTL','shared-redis-legacy-migration','0.5.x',coreVersion,studioVersion,'api-key-header','spring-boot-starter-aspectj','ADMIN_API_URL','STUDIO_LIVE_FINGERPRINT_SECRET','studio_minute_rollup','docker compose -p fluxgate-studio-070']) assert.ok(upgrade.includes(term),term);
  const core=JSON.stringify(locale.find(p=>p.slug==='core'));
  for(const term of ['CVE-2016-1000027','no-remoting','knowledge.broadcom.com','release-0.5.0-readiness','fluxgate-spring-boot4-starter','0.8.0']) assert.ok(core.includes(term),term);
 }
});

test('the installation guide opens with the same agent prompt in both languages and keeps the manual steps',async()=>{
 const {pages:english}=await import('./content.en.mjs');
 const prompts=[];
 for(const [prefix,locale] of [['',pages],['en/',english]]){
  const agent=locale.find(p=>p.slug==='start').agent;
  const html=await readFile(join(root,prefix+'docs/start/index.html'),'utf8');
  const order=['class="lead"','id="agent-quick-start"','class="article-meta"','id="section-0"'].map(part=>html.indexOf(part));
  assert.ok(order.every((at,i)=>at>(i?order[i-1]:0)),prefix+' order '+order);
  const block=html.slice(order[1],order[2]);
  // Narrow screens show the link next to the button and a second button after the prompt.
  assert.equal(block.match(/href="#section-0"/g).length,2);
  assert.equal(block.match(/class="copy-code"/g).length,2);
  assert.ok(block.includes('href="/'+prefix+'docs/quickstart/"'));
  assert.match(block,/class="copy-status" role="status"/);
  assert.match(html.slice(order[3]),/<\/section>/);
  // The text a reader copies is the source text, character for character.
  const shown=block.match(/<code>([\s\S]*?)<\/code>/)[1].replace(/<[^>]+>/g,'').replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
  assert.equal(shown,agent.prompt);
  const lines=agent.prompt.split('\n');
  assert.ok(lines.length<=25,String(lines.length));
  for(const line of lines) assert.equal(line,line.trimEnd());
  const search=JSON.parse(await readFile(join(root,prefix+'search.json'),'utf8'));
  for(const words of ['Claude Code','Gemini CLI']) assert.ok(search.find(p=>p.url.endsWith('/docs/start/')).text.includes(words),words);
  for(const other of locale.filter(p=>p.slug!=='start')) assert.ok(!(await readFile(join(root,prefix+'docs/'+other.slug+'/index.html'),'utf8')).includes('agent-quick-start'),other.slug);
  prompts.push(agent.prompt);
 }
 const [korean,translated]=prompts;
 // Same steps and the same names, versions and status codes in both languages.
 const shape=text=>text.split('\n').map(line=>line.match(/^(?:\d\. |- | {3})?/)[0]||(line?'text':''));
 assert.deepEqual(shape(translated),shape(korean));
 const names=text=>[...text.replaceAll('/en/docs/','/docs/').replaceAll('README.ko.md','README.md').matchAll(/https:\S+|fluxgate-[a-z0-9-]+|io\.github\.openfluxgate|FluxGate|Redis|MongoDB|@Configuration|Java 11|Retry-After|WebFlux|README|\/api\/hello|GET|HEAD|\b(?:200|429)\b|\d+\.\d+(?:\.\d+)?/g)].map(m=>m[0]).sort();
 assert.deepEqual(names(translated),names(korean));
 for(const text of prompts){
  assert.ok(text.includes('https://raw.githubusercontent.com/OpenFluxGate/fluxgate/v'+coreVersion+'/README'));
  for(const starter of ['boot4','boot3','boot2']) assert.ok(text.includes('fluxgate-spring-'+starter+'-starter'),starter);
  for(const [,version] of text.matchAll(/(\d+\.\d+\.\d+)/g)) assert.equal(version,coreVersion);
 }
});

test('copying the agent prompt reports success, and a failure selects the prompt instead',async()=>{
 const {runInNewContext}=await import('node:vm');const js=await readFile('portal/assets/app.js','utf8');
 const from=js.indexOf('const quickStart=');const snippet=js.slice(from,js.indexOf('\n}\n',from)+3);
 const run=async(write,{before='',row=100,start=200}={})=>{
  const calls=[],timers=[],clicks=[];
  const code={textContent:'prompt text'};
  const message={textContent:before,parentElement:{getBoundingClientRect:()=>({top:row})}};
  const pre={querySelector:()=>code,focus:()=>calls.push('focus'),getBoundingClientRect:()=>({top:start})};
  const button={addEventListener:(event,handler)=>clicks.push(handler)};
  const box={dataset:{copied:'Copied.',failed:'Selected.'},querySelector:name=>name==='pre'?pre:message,querySelectorAll:()=>[button,button],scrollIntoView:()=>calls.push('scroll')};
  runInNewContext(snippet,{document:{querySelector:()=>box},navigator:{clipboard:{writeText:write}},getSelection:()=>({selectAllChildren:node=>calls.push(node===code?'select':'other')}),innerHeight:800,setTimeout:task=>timers.push(task),clearTimeout:()=>{}});
  assert.equal(clicks.length,2);await clicks[1]();
  // After a second copy the message is gone for a moment, so the same words are announced again.
  if(before){assert.equal(message.textContent,'');timers.shift()();}
  return {message:message.textContent,state:box.dataset.state,calls,later:()=>{timers.shift()();return box.dataset.state;}};
 };
 const written=[];const ok=await run(async text=>written.push(text));
 assert.deepEqual([written[0],ok.message,ok.state,ok.calls.length],['prompt text','Copied.','copied',0]);assert.equal(ok.later(),undefined);
 assert.equal((await run(async()=>{},{before:'Copied.'})).message,'Copied.');
 const refuse=async()=>{throw new Error('denied');};
 const denied=await run(refuse);assert.deepEqual([denied.message,denied.state,...denied.calls],['Selected.','failed','focus','select']);
 // The message or the selection is out of view, so the block scrolls back to its start.
 for(const place of [{row:-900},{start:700}]) assert.deepEqual((await run(refuse,place)).calls,['focus','select','scroll']);
});

test('other code blocks keep their own copy messages',async()=>{
 const {runInNewContext}=await import('node:vm');const js=await readFile('portal/assets/app.js','utf8');
 const from=js.indexOf("for(const button of document.querySelectorAll('.code-wrap:not([data-copied]) .copy-code'))");assert.ok(from>0);
 const run=async write=>{let click;const message={textContent:''};const box={querySelector:name=>name==='code'?{textContent:'code'}:message};
  runInNewContext(js.slice(from,js.indexOf('\n',from)),{document:{querySelectorAll:()=>[{closest:()=>box,addEventListener:(event,handler)=>click=handler}]},navigator:{clipboard:{writeText:write}},t:(ko,en)=>en});
  await click();return message.textContent;};
 assert.equal(await run(async()=>{}),'Code copied.');
 assert.match(await run(async()=>{throw new Error('denied');}),/^Copy failed/);
});

test('both release pages link to the published parent, every Maven binary and the earlier releases',async()=>{
 const names=['core','redis-ratelimiter','mongo-adapter','control-support','spring-boot4-starter','spring-boot3-starter','spring-boot2-starter','testkit','envoy-extauth'];
 const base='https://repo.maven.apache.org/maven2/io/github/openfluxgate';
 const tag='https://github.com/OpenFluxGate/fluxgate/releases/tag/v';
 for(const prefix of ['','en/']){
  const html=await readFile(join(root,prefix+'docs/releases/index.html'),'utf8');
  for(const version of [coreVersion,'0.5.1','0.5.0','0.3.8']) assert.ok(html.includes('href="'+tag+version+'"'),version);
  assert.ok(html.includes('href="'+base+'/fluxgate/'+coreVersion+'/fluxgate-'+coreVersion+'.pom"'));
  for(const module of names){
   const file='fluxgate-'+module;
   assert.ok(html.includes('href="'+base+'/'+file+'/'+coreVersion+'/'+file+'-'+coreVersion+'.jar"'),file);
  }
  const prompt=await readFile(join(root,prefix+'docs/quickstart/index.html'),'utf8');
  assert.ok(prompt.includes(tag+coreVersion));
 }
});

test('Studio downloads, versioned installation guides and public demos appear in both languages',async()=>{
 const release='https://github.com/OpenFluxGate/fluxgate-studio/releases';
 const assets=['fluxgate-studio-admin-api-'+studioVersion+'.zip','fluxgate-studio-ui-'+studioVersion+'.zip','fluxgate-studio-'+studioVersion+'-source.tar.gz','SHA256SUMS'];
 for(const prefix of ['','en/']){
  for(const slug of ['studio','releases']){
   const html=await readFile(join(root,prefix+'docs/'+slug+'/index.html'),'utf8');
   assert.ok(html.includes('href="'+release+'/tag/v'+studioVersion+'"'));
   for(const file of assets) assert.ok(html.includes('href="'+release+'/download/v'+studioVersion+'/'+file+'"'),file);
   assert.ok(html.includes('href="/'+prefix+'docs/mcp/"'));
  }
  const studio=await readFile(join(root,prefix+'docs/studio/index.html'),'utf8');
  assert.ok(studio.includes(prefix ? 'README.md#quick-start' : 'README.ko.md#빠른-시작'));
  for(const term of ['ADMIN_API_URL','STUDIO_LIVE_FINGERPRINT_SECRET','FLUXGATE_CONTROL_SECRET','README.md#production-checklist']) assert.ok(studio.includes(term),term);
  assert.ok(studio.includes(prefix ? 'Studio demo with masked data (HTTPS)' : 'Studio 마스킹 데모 (HTTPS)'));
  assert.ok(studio.includes('href="https://studio.openfluxgate.org/"'));
  assert.ok(studio.includes('href="https://demo.openfluxgate.org/swagger-ui/index.html"'));
  assert.ok(studio.includes(prefix ? 'Rate-limiting API · Swagger UI (HTTPS)' : '요청 제한 API · Swagger UI (HTTPS)'));
 }
});

test('the MCP guide describes the released server and who saves a change in both languages',async()=>{
 for(const prefix of ['','en/']){
  const html=await readFile(join(root,prefix+'docs/mcp/index.html'),'utf8');
  for(const term of ['0.7.0','0.7.1','STUDIO_CONSOLE_URL','docker-compose.mcp.yml','claude mcp add ','codex mcp add ','Keycloak 26.2']) assert.ok(html.includes(term),term);
  assert.ok(html.includes('/fluxgate-studio/blob/v'+studioVersion+'/fluxgate-studio-mcp/README'));
  assert.ok(html.includes(prefix ? 'The MCP server saves nothing.' : 'MCP 서버는 아무것도 저장하지 않습니다.'));
  assert.doesNotMatch(html,/설계 제안|proposal/i);
 }
});

test('the home and shared navigation point to the current release in both languages',async()=>{
 for(const prefix of ['','en/']){
  const home=await readFile(join(root,prefix+'index.html'),'utf8');
  assert.ok(home.includes('<strong>Core '+coreVersion+' · Studio '+studioVersion+'</strong>'));
  assert.ok(home.includes('fluxgate-spring-boot4-starter:'+coreVersion));
  assert.doesNotMatch(home,/<video|<iframe|REQUEST LIFECYCLE|트래픽은 흐르게/);
  for(const path of ['index.html','docs/index.html',...pages.map(p=>'docs/'+p.slug+'/index.html')]){
   const html=await readFile(join(root,prefix+path),'utf8');
   assert.ok(html.includes('<strong>Core '+coreVersion+'</strong><span>Studio '+studioVersion+'</span>'),path);
  }
 }
});

test('installation examples use the current version and guides do not offer an older one',async()=>{
 for(const prefix of ['','en/']){
  for(const path of ['index.html','docs/index.html',...pages.map(p=>'docs/'+p.slug+'/index.html')]){
   const html=await readFile(join(root,prefix+path),'utf8');
   for(const m of html.matchAll(/fluxgate-[a-z0-9-]+:(\d+\.\d+\.\d+)|&lt;version&gt;(\d+\.\d+\.\d+)&lt;/g)) assert.equal(m[1]||m[2],coreVersion,path);
   for(const [,version] of html.matchAll(/repo\.maven\.apache\.org\/maven2\/io\/github\/openfluxgate\/[a-z0-9-]+\/([^/]+)\//g)) assert.equal(version,coreVersion,path);
   for(const [,version] of html.matchAll(/fluxgate-studio\/releases\/download\/v([^/]+)\//g)) assert.equal(version,studioVersion,path);
   // Upgrade notes and release history may name older versions.
   if(!/docs\/(core|studio|upgrade|releases)\//.test(path)) assert.doesNotMatch(html,/0\.5\.[01]/,path);
  }
 }
});

test('paper explainer retains poster fallback and prompt setup safety boundaries',async()=>{const home=await readFile(join(root,'index.html'),'utf8');assert.match(home,/id="paper-animation" src="\/assets\/fluxgate-paper.webp"/);assert.match(home,/id="paper-toggle"/);assert.match(home,/성능 보증이나 운영 SLA가 아닙니다/);assert.match(home,/Lua의 KEYS\[1\]/);assert.ok((await stat(join(root,'assets/fluxgate-paper.gif'))).size<1048576);assert.match((await readFile(join(root,'assets/fluxgate-paper.gif'))).subarray(0,6).toString(),/GIF8[79]a/);const guide=pages.find(p=>p.slug==='quickstart');assert.ok(guide);const text=JSON.stringify(guide);for(const term of ['자연어 설정 기능은 아닙니다','실제 빌드 설정','보안 게이트','0.3.8','0.3.7'])assert.ok(text.includes(term),term);});


test('English documents have complete matching sections and localized navigation',async()=>{
 const {pages:english}=await import('./content.en.mjs'); assert.deepEqual(english.map(p=>p.slug),pages.map(p=>p.slug));
 for(const [i,p] of english.entries()){assert.equal(p.sections.length,pages[i].sections.length,p.slug);const html=await readFile(join(root,'en/docs/'+p.slug+'/index.html'),'utf8');assert.match(html,/<html lang="en">/);assert.doesNotMatch(html.replaceAll('한국어',''),/[가-힣]/);for(const [,label] of html.matchAll(/<a [^>]*href="https:\/\/github\.com\/OpenFluxGate\/fluxgate-studio\/releases(?:\/tag\/[^"]*)?"[^>]*>(.*?)<\/a>/g))assert.match(label,/Korean/,p.slug);assert.match(html,/href="\/docs\//);assert.match(html,/id="theme-select"/);assert.match(html,/hreflang="ko"/);}
 const index=JSON.parse(await readFile(join(root,'en/search.json'),'utf8'));assert.equal(index.length,english.length);assert.ok(index.every(p=>p.url.startsWith('/en/docs/')));
 const home=await readFile(join(root,'en/index.html'),'utf8');assert.doesNotMatch(home.replaceAll('한국어',''),/[가-힣]/);assert.match(home,/50K TPS/);assert.ok(home.includes('fluxgate-spring-boot4-starter:'+coreVersion));
});
test('theme preference follows system, persists explicit choice and handles storage changes',async()=>{
 const {runInNewContext}=await import('node:vm');const js=await readFile('portal/assets/app.js','utf8');const theme=js.slice(js.indexOf('const themeSelect='));
 let stored='system';const events={};const select={value:'',addEventListener:(k,fn)=>events[k]=fn};const media={matches:true,addEventListener:(k,fn)=>events.media=fn};const document={documentElement:{dataset:{}},querySelector:()=>select};
 runInNewContext(theme,{document,matchMedia:()=>media,localStorage:{getItem:()=>stored,setItem:(k,v)=>stored=v},window:{addEventListener:(k,fn)=>events[k]=fn}});
 assert.equal(document.documentElement.dataset.theme,'dark');media.matches=false;events.media();assert.equal(document.documentElement.dataset.theme,'light');select.value='dark';events.change();assert.equal(stored,'dark');events.media();assert.equal(document.documentElement.dataset.theme,'dark');events.storage({key:'fluxgate-theme',newValue:'system'});assert.equal(document.documentElement.dataset.theme,'light');
});


test('animation autoplay respects reduced motion and manual stop',async()=>{
 const {runInNewContext}=await import('node:vm');const js=await readFile('portal/assets/app.js','utf8');const snippet=js.slice(js.indexOf('const paper='),js.indexOf('// Explicit selection'));
 for(const reduced of [true,false]){const events={};const img={src:'/assets/fluxgate-paper.webp',addEventListener:(k,fn)=>events[k]=fn};const btn={textContent:'Play',setAttribute:(k,v)=>btn[k]=v,addEventListener:(k,fn)=>events.click=fn};const status={};const media={matches:reduced,addEventListener:(k,fn)=>events.motion=fn};const document={querySelector:s=>s==='#paper-animation'?img:s==='#paper-toggle'?btn:status};runInNewContext(snippet,{document,matchMedia:()=>media,t:(ko,en)=>en});assert.ok(img.src.endsWith(reduced?'.webp':'.gif'));events.click();assert.ok(img.src.endsWith(reduced?'.gif':'.webp'));media.matches=true;events.motion();assert.ok(img.src.endsWith('.webp'));assert.equal(btn['aria-pressed'],'false');}
});
