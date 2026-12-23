import { readFileSync,existsSync } from 'node:fs'
import assert from 'node:assert/strict'
const read=(path)=>readFileSync('dist/'+path,'utf8')
const paths=[...read('sitemap.xml').matchAll(/<loc>https:\/\/austinbabyrentals\.com(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(paths.length,new Set(paths).size)
assert(paths.length>=25)
const pages=new Map(paths.map(p=>[p,read(p.slice(1)+(p==='/'?'':'/')+'index.html')]))
const titles=new Set()
const uniqueLinks=new Set()
for(const [path,s] of pages){
 const one=pattern=>assert.equal([...s.matchAll(pattern)].length,1,path+' '+pattern)
 one(/<h1\b/g); one(/<title>/g);one(/<meta name="description"/g);one(/rel="canonical"/g)
 const title=s.match(/<title>(.*?)<\/title>/)[1]
 assert(!titles.has(title),title);titles.add(title)
 assert(s.includes('rel="canonical" href="https://austinbabyrentals.com'+path+'"'),path)
 assert.match(s,/<header>.*?<\/nav>.*?href="https:\/\/www.babyquip.com\/p\/1079".*?Book Now.*?<\/header>/s)
 assert(!/371\+|118\+|free delivery|car seats installed|555-0199|teresa594/i.test(s),path)
 for(const m of s.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g)) JSON.parse(m[1])
 for(const [,link] of s.matchAll(/<a\b[^>]*?href="([^"]+)"/g)){
  if(link.startsWith('tel:'))continue
  if(link.startsWith('https:')){
   if(link==="https://share.google/ijzpheMxNTn68j52e")continue
   assert(/^https:\/\/www\.babyquip\.com\/p\/1079(\/|$)/.test(link),link)
   uniqueLinks.add(link)
   continue
  }
  let [url,anchor]=link.split('#')
  url=url||path
  assert(pages.has(url),path+' -> '+link)
  if(anchor)assert(pages.get(url).includes('id="'+anchor+'"'),path+' -> '+link)
 }
 for(const [,url] of s.matchAll(/(?:src|href)="(\/(?:assets\/[a-zA-Z0-9_.-]+|[^"]+\.(?:svg|webp)))"/g))assert(existsSync('dist'+url),url)
}
assert.equal([...uniqueLinks].filter(u=>u.includes('/items/')).length,26)
assert.equal((pages.get('/gear').match(/<li>/g)||[]).length,118)
assert(pages.get('/gear').includes('Browse 140 rentals'))
assert(pages.get('/packages').includes('Compare 26 packages'))
assert(read('404.html').includes('noindex'))
assert(!existsSync('dist/_redirects'))
console.log('Verified',pages.size,'pages, internal links, anchors, metadata and',uniqueLinks.size,'BabyQuip destinations (offline).')
assert.equal((pages.get('/reviews').match(/<figure>/g)||[]).length,6)
assert.match(pages.get('/reviews').replaceAll('<!-- -->',''),/Based on 78 BabyQuip reviews/)
assert(pages.get('/reviews').includes('https://share.google/ijzpheMxNTn68j52e'))
assert(pages.get('/how-it-works').includes('cannot install car seats'))
assert(pages.get('/blog/best-airbnbs-austin-families-babies').includes('/items/eat-sleep-play'))
