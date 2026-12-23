import {CalendarCheck, Heart, ShoppingBag, Truck} from 'lucide-react'
import {groups, packages, SHOP} from '../data/catalog'
import {FAQ_ITEMS,HOW_IT_WORKS_STEPS} from '../data/content'
import {trackBookingClick} from '../utils/analytics'

export function Book({source}:{source:string}){
 return <a className="cta" href={SHOP} target="_blank" rel="noopener" onClick={()=>trackBookingClick(source)}><CalendarCheck size={20}/>Book on BabyQuip</a>
}
export function Photo({index}:{index:number}){
 return <i aria-hidden="true" className="obj" style={{backgroundPosition:(index%3)*50+'% '+(index>=3?100:0)+'%'}}/>
}
export function Categories(){
 return <section className="wrap gear" id="gear">
 <div className="line"><h2>Shop by category</h2><a className="under" href="/gear">Browse all gear</a></div>
 <div className="shop-grid">{groups.slice(0,6).map((g,i)=>
 <a key={g.path} className="cat" href={'/gear#'+g.path}><span className="tile"><Photo index={i}/></span>{['Cribs & sleep','Strollers','Car seats','High chairs','Toys & books','Outdoor play'][i]}</a>)}</div>
 </section>
}
export function Featured(){
 return <section className="section tint" id="packages"><div className="wrap">
 <div className="line"><h2>Featured packages</h2><a className="under" href="/packages">All {packages.length} packages</a></div>
 <div className="shop-grid packs">{packages.slice(0,4).map(p=>
 <a className="pkg" key={p.slug} href={SHOP+'/items/'+p.slug} target="_blank" rel="noopener" onClick={()=>trackBookingClick('featured_'+p.slug)}>
 <span className="tile">{p.photos?.map((photo,i)=><Photo key={i} index={photo}/>)}</span>
 <h3>{p.name}</h3><p>{p.details}</p><span className="price"><span><b>${p.price}</b> / day</span><strong>View on BabyQuip</strong></span>
 </a>)}</div>
 <p className="note">These four packages have a three-day minimum. Photos illustrate gear types. Check BabyQuip for exact models, dates and total cost.</p>
 </div></section>
}
export function Steps(){
 const icons=[ShoppingBag,Truck,Heart];
 return <section className="wrap section" id="how"><h2>How it works</h2>
 <div className="shop-grid steps">{HOW_IT_WORKS_STEPS.map((step,i)=>{const Icon=icons[i];return <div key={step.step}><Icon size={34}/><h3>{step.title}</h3><p>{step.description}</p></div>})}</div></section>
}
export function FAQ(){
 return <section className="section wrap faq" id="faq"><h2>Questions about renting in Austin</h2>
 {FAQ_ITEMS.map(f=><details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</section>
}
