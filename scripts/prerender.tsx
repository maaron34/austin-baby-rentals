import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {renderToStaticMarkup,renderToString} from 'react-dom/server'
import {StaticRouter} from 'react-router-dom'
import App from '../src/App'
import SEO from '../src/components/SEO'
import {PAGE_META} from '../src/data/seo'
import {packages, groups,SHOP,CHECKED} from '../src/data/catalog'

const template=readFileSync('dist/index.html','utf8')
if(!template.includes('<!--page-meta-->')) throw new Error('Missing page metadata slot')
for (const path of [...Object.keys(PAGE_META),'/404']){
 const dir=path==='/404'?'dist':'dist'+path
 mkdirSync(dir,{recursive:true})
 const head=path==='/404'?'<title>Page not found | Austin Baby Rentals</title><meta name="robots" content="noindex">':
 renderToStaticMarkup(<StaticRouter location={path}><SEO/></StaticRouter>)
 const html=renderToString(<StaticRouter location={path}><App/></StaticRouter>)
 const file=path==='/404'?'/404.html':'/index.html'
 writeFileSync(dir+file,template.replace('<!--page-meta-->',()=>head).replace('<div id="root"></div>',()=>'<div id="root">'+html+'</div>'))
}
const urls=Object.values(PAGE_META).map(m=>'<url><loc>'+m.canonical+'</loc></url>')
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>\n')
writeFileSync('dist/llms.txt',[
 '# Austin Baby Rentals','',
 'Teresa A. offers baby gear rentals for Austin hotels, vacation rentals and family homes through BabyQuip. Customers install car seats themselves. Choose delivery or arrange self-pickup and return. Ask Teresa about same-day requests.',
 'Shop and check dates: '+SHOP,'',
 '## Gear categories',...groups.map(g=>'- '+g.name+': '+SHOP+'/'+g.path),
 '','## Packages','Listed daily rates checked '+CHECKED+'. Confirm minimums, availability, fees and totals on BabyQuip.',
 ...packages.map(p=>'- '+p.name+' ($'+p.price+'/day): '+SHOP+'/items/'+p.slug),
 '','## Website', ...Object.values(PAGE_META).map(p=>'- ['+p.title+']('+p.canonical+')')
].join('\n'))
console.log('Prerendered',urls.length,'pages plus the 404 page')
