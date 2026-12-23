// Checks the built site offline: npm run build && npm test
import {existsSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=path=>readFileSync('dist/'+path,'utf8')
const TAGS='?utm_source=QP&utm_medium=redirect&utm_campaign=directaccess'
const SHOP='https://www.babyquip.com/p/1079'
const GOOGLE='https://share.google/ijzpheMxNTn68j52e'
const PRESERVED=['/','/gear','/packages','/how-it-works','/reviews','/austin-guide','/blog',
 ...['westlake-hills','tarrytown','downtown-austin','south-congress','zilker','barton-creek','east-austin','bee-cave','rollingwood','circle-c','buda','south-austin'].map(s=>'/'+s+'-baby-gear-rental'),
 ...['crib-rental-austin-hotels-airbnbs','sxsw-with-a-baby-austin-guide','best-airbnbs-austin-families-babies','what-to-pack-vs-rent-austin-trip','acl-festival-with-kids-parent-guide','austin-summer-baby-beat-the-heat'].map(s=>'/blog/'+s)]
const paths=[...read('sitemap.xml').matchAll(/<loc>https:\/\/austinbabyrentals\.com(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(paths.length,new Set(paths).size)
for(const p of PRESERVED)assert(paths.includes(p),'lost URL '+p)
const text=s=>s.replaceAll('<!-- -->','').replaceAll('&amp;','&').replaceAll('&#x27;',"'")
const pages=new Map(paths.map(p=>[p,text(read(p==='/'?'index.html':p.slice(1)+'.html'))]))
const titles=new Set(),descriptions=new Set(),shop=new Set(),external=new Set(),linkedTo=new Set()
for(const [path,s] of pages){
 for(const pattern of [/<h1\b/g,/<title>/g,/<meta name="description"/g,/rel="canonical"/g])assert.equal([...s.matchAll(pattern)].length,1,path+' '+pattern)
 const title=s.match(/<title>(.*?)<\/title>/)[1], description=s.match(/<meta name="description" content="(.*?)"/)[1]
 assert(!titles.has(title),title);titles.add(title)
 assert(!descriptions.has(description),description);descriptions.add(description)
 assert(title.length<=65,path+' title '+title.length);assert(description.length<=165,path+' description '+description.length)
 assert(s.includes('rel="canonical" href="https://austinbabyrentals.com'+path+'"'),path)
 assert(/<header.*?<\/header>/s.exec(s)[0].includes('href="'+SHOP+TAGS+'"'),path+' header booking link')
 const body=s.slice(s.indexOf('<body>'))
 assert(!/371\+|118\+|free delivery|car seats installed|we install|555-0199|teresa594|—|\bvibes?\b|undefined|\bNaN\b/i.test(body),path+' banned text')
 for(const m of s.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g))JSON.parse(m[1])
 for(const [tag,link] of s.matchAll(/<a\b[^>]*?href="([^"]+)"[^>]*>/g)){
  if(link.startsWith('tel:')){assert.equal(link,'tel:+15127617698');continue}
  if(link.startsWith('http')){
   assert(link.startsWith('https:'),link);assert(tag.includes('target="_blank"')&&tag.includes('rel="noopener"'),link)
   if(link.startsWith(SHOP)){assert(link.endsWith(TAGS),'missing provider tags '+link);shop.add(link)}
   else if(link!==GOOGLE)external.add(link)
   continue
  }
  const [url,anchor]=link.split('#'), target=url||path
  assert(pages.has(target),path+' -> '+link)
  if(target!==path)linkedTo.add(target)
  if(anchor)assert(pages.get(target).includes('id="'+anchor+'"'),path+' -> '+link)
 }
 for(const [,url] of s.matchAll(/(?:src|href)="(\/(?:assets\/[a-zA-Z0-9_.-]+|[^"]+\.(?:svg|webp|woff2)))"/g))assert(existsSync('dist'+url),url)
}
for(const p of paths)assert(p==='/'||linkedTo.has(p),'orphan page '+p)
const items=s=>new Set([...s.matchAll(/\/items\/([a-z0-9-]+)\?/g)].map(m=>m[1]))
assert.equal(items(pages.get('/packages')).size,26)
assert.equal((pages.get('/gear').match(/class="row"/g)||[]).length,118)
assert(pages.get('/gear').includes('Browse 140 rentals'))
assert.equal((pages.get('/reviews').match(/<figure/g)||[]).length,24)
assert(pages.get('/reviews').includes('Based on 78 BabyQuip reviews'))
assert(pages.get('/reviews').includes(GOOGLE))
for(const p of ['/gear','/how-it-works','/car-seat-rental-austin','/blog/car-seat-rental-austin-airport'])assert(/cannot install/.test(pages.get(p)),p)
assert(read('404.html').includes('noindex'))
assert(!existsSync('dist/_redirects'))
if(process.argv.includes('--links'))console.log([...external].join('\n'))
else console.log('Verified',pages.size,'pages,',shop.size,'BabyQuip links with provider tags, and',external.size,'outside sources (offline).')
