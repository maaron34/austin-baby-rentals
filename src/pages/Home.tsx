import {Home as House, ShieldCheck, ShoppingBag, Truck, Undo2, UserCheck} from 'lucide-react'
import {STATS, groups, packages} from '../data/catalog'
import {FAQ_ITEMS, HOW_IT_WORKS_STEPS, PHONE, PHONE_LINK, TRUST_PAGE, review} from '../data/content'
import {BLOG_POSTS} from '../data/blog'
import {Book, Faq, JsonLd, More, Out, PackageCards, Photo, Quote, Stars} from '../components/ui'
import {BASE_URL} from '../data/seo'

const CATEGORIES=[
 ['/crib-rental-austin','Cribs & sleep','from $10 a day'],['/stroller-rental-austin','Strollers','from $5 a day'],['/car-seat-rental-austin','Car seats','from $8 a day'],
 ['/high-chair-rental-austin','High chairs','from $9 a day'],['/gear#toys-books-and-games','Toys & books','for every age'],['/gear#beach-and-outdoor','Outdoor play','for the yard'],
]
const TILES=groups.slice(0,6).map(g=>g.photo!)
const STEP_ICONS=[ShoppingBag,Truck,Undo2]
const GUIDES=['crib-rental-austin-hotels-airbnbs','car-seat-rental-austin-airport','visiting-grandchildren-austin-home']

export default function Home(){
 return <>
 <section className="hero" data-place="hero">
  <img className="scene" width="1400" height="850" fetchPriority="high" src="/hero-gear.webp" srcSet="/hero-gear-780.webp 780w, /hero-gear.webp 1400w" sizes="(max-width:740px) 100vw, 52vw" alt="A stroller, a wooden crib, a high chair, a car seat, and a ride-on bee that Teresa rents in Austin"/>
  <div className="wrap"><div className="intro">
   <h1>Baby gear rentals in <span>Austin, TX<svg aria-hidden="true" viewBox="0 0 280 18" preserveAspectRatio="none"><path fill="#ffbc38" d="M2 12C65-3 205-2 275 9q8 6-2 6C180 9 92 8 7 18Z"/></svg></span></h1>
   <p>Leave the bulky gear at home. Teresa brings clean cribs, car seats, strollers, and toys to your Austin hotel, Airbnb, or family home.</p>
   <div className="actions"><Book/><a className="link solo" href="/gear">See gear and prices</a></div>
   <div><a className="proof" href="/reviews"><Stars/><span><b>{STATS.rating}</b> from <u>{STATS.reviews} BabyQuip reviews</u></span></a></div>
  </div></div>
  <svg className="wave" aria-hidden="true" viewBox="0 0 1440 48" preserveAspectRatio="none"><path fill="white" d="M0 23Q185 -9 425 20T910 22T1440 13V48H0Z"/></svg>
 </section>
 <div className="wrap"><ul className="facts">
  <li><House size={24} aria-hidden="true"/><span><b>{STATS.reservations} reservations</b>completed on BabyQuip</span></li>
  <li><UserCheck size={24} aria-hidden="true"/><span><b>Background checked</b>through BabyQuip</span></li>
  <li><ShieldCheck size={24} aria-hidden="true"/><span><b>Insured rentals</b><Out className="link" href={TRUST_PAGE}>BabyQuip’s coverage</Out></span></li>
  <li><Truck size={24} aria-hidden="true"/><span><b>Delivery or pickup</b>You choose when you book</span></li>
 </ul></div>
 <section className="wrap section" id="gear">
  <div className="head"><h2>What do you need in Austin?</h2><More href="/gear">All 140 rentals</More></div>
  <div className="cats">{CATEGORIES.map(([href,name,from],i)=><a key={href} className="cat" href={href}><span className={'tile t'+i}><Photo slug={TILES[i]}/></span>{name}<small>{from}</small></a>)}</div>
 </section>
 <section className="section tint" id="packages"><div className="wrap">
  <div className="head"><h2>Packages for the whole stay</h2><More href="/packages">All {packages.length} packages</More></div>
  <PackageCards slugs={['eat-sleep-play','grandmas-house-weekend-package','sleeptightpackage','austin-backyard-package']}/>
 </div></section>
 <section className="wrap section meet" data-place="meet_teresa">
  <img src="/teresa.webp" alt="Teresa, who owns Austin Baby Rentals" width="320" height="320" loading="lazy"/>
  <div><h2>Meet Teresa</h2><p>Teresa owns the gear, cleans it, and brings it to you. She has completed {STATS.reservations} reservations on BabyQuip.</p>
  <p>Not sure what to rent? Call her at <a className="link" href={PHONE_LINK}>{PHONE}</a>.</p></div>
 </section>
 <section className="wrap section" style={{paddingTop:0}}>
  <div className="head"><h2>What Austin visitors say</h2><More href="/reviews">Read more reviews</More></div>
  <div className="trio">{['bassinet','condo','rental-car-lot'].map(id=><Quote key={id} review={review(id)}/>)}</div>
 </section>
 <section className="section tint" id="how"><div className="wrap"><h2>How it works</h2>
  <ol className="steps">{HOW_IT_WORKS_STEPS.map((s,i)=>{const Icon=STEP_ICONS[i];return <li key={s.title}><Icon size={32} aria-hidden="true"/><h3>{s.title}</h3><p>{s.description}</p></li>})}</ol>
 </div></section>
 <section className="wrap section">
  <div className="head"><h2>Plan your visit</h2><More href="/austin-guide">Austin family guide</More></div>
  <div className="guides">{GUIDES.map(g=>BLOG_POSTS.find(p=>p.slug===g)!).map(p=><a key={p.slug} className="guide" href={'/blog/'+p.slug}><h3>{p.title}</h3><p>{p.description}</p></a>)}</div>
 </section>
 <section className="section tint" id="faq"><div className="wrap narrow"><h2 style={{marginBottom:14}}>Questions about renting in Austin</h2><Faq items={FAQ_ITEMS}/></div></section>
 <JsonLd data={{'@context':'https://schema.org','@type':'WebSite','@id':BASE_URL+'/#website',name:'Austin Baby Rentals',url:BASE_URL+'/'}}/>
 </>
}
