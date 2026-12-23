import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {renderToStaticMarkup,renderToString} from 'react-dom/server'
import {StaticRouter} from 'react-router-dom'
import App from '../src/App'
import SEO from '../src/components/SEO'
import {PAGE_META} from '../src/data/seo'
import {packages,groups,itemUrl,shopUrl,CHECKED,MIN_DAYS} from '../src/data/catalog'
import {FAQ_ITEMS,PHONE} from '../src/data/content'
import {dirname} from 'node:path'

const template=readFileSync('dist/index.html','utf8')
if(!template.includes('<!--page-meta-->')) throw new Error('Missing page metadata slot')
// /gear is written as gear.html rather than gear/index.html, so Netlify answers the
// indexed address directly instead of redirecting it to /gear/.
for (const path of [...Object.keys(PAGE_META),'/404']){
 const head=path==='/404'?'<title>Page not found | Austin Baby Rentals</title><meta name="robots" content="noindex">':
 renderToStaticMarkup(<StaticRouter location={path}><SEO/></StaticRouter>)
 const html=renderToString(<StaticRouter location={path}><App/></StaticRouter>)
 const file='dist'+(path==='/'?'/index':path)+'.html'
 mkdirSync(dirname(file),{recursive:true})
 writeFileSync(file,template.replace('<!--page-meta-->',()=>head).replace('<div id="root"></div>',()=>'<div id="root">'+html+'</div>'))
}
const urls=Object.values(PAGE_META).map(m=>'<url><loc>'+m.canonical+'</loc>'+(m.updated?'<lastmod>'+m.updated+'</lastmod>':'')+'</url>')
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>\n')
writeFileSync('dist/llms.txt',[
 '# Austin Baby Rentals','',
 '> Teresa A. rents baby gear in Austin, Texas through BabyQuip. She delivers to hotels, vacation rentals, and family homes, or customers pick up. Customers install car seats themselves.','',
 '- Book and check dates: '+shopUrl(),'- Phone: '+PHONE,'- Rentals have a '+MIN_DAYS+'-day minimum. Prices checked '+CHECKED+'. BabyQuip adds delivery, taxes, and fees.',
 '','## Questions',...FAQ_ITEMS.map(f=>'- '+f.question+' '+[f.answer,...(f.points??[])].join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1')),
 '','## Gear categories',...groups.map(g=>'- ['+g.name+']('+shopUrl('/'+g.path)+')'),
 '','## Packages',...packages.map(p=>'- ['+p.name+']('+itemUrl(p.slug)+'): $'+p.price+' a day. '+p.details),
 '','## Pages',...Object.values(PAGE_META).map(p=>'- ['+p.title+']('+p.canonical+'): '+p.description)
].join('\n')+'\n')
console.log('Prerendered',urls.length,'pages plus the 404 page')
