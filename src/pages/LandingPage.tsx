import type {Landing} from '../data/landing'
import {Book, Faq, More, PageHead} from '../components/ui'
import Sections from '../components/Sections'

export default function LandingPage({page}:{page:Landing}){
 return <>
 <PageHead title={page.h1} lede={page.lede} photo={page.photo} crumbs={[{name:'Rent gear',path:'/gear'}]} here={page.name}>
  <div className="actions"><Book path={page.category}>{page.cta}</Book><a className="link solo" href="/reviews">Read reviews</a></div>
 </PageHead>
 <article className="wrap narrow section" style={{paddingTop:6}} data-place={'landing_'+page.slug.replace(/-rental-austin$/,'')}><Sections sections={page.sections}/></article>
 <section className="section tint"><div className="wrap narrow"><h2 style={{marginBottom:14}}>{page.name} questions</h2><Faq items={page.faq}/>
  <h2 style={{margin:'44px 0 10px',fontSize:24}}>Keep planning</h2><ul>{page.related.map(([href,name])=><li key={href}><More href={href}>{name}</More></li>)}</ul></div></section>
 </>
}
