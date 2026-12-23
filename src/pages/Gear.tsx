import { useState } from 'react'
import {STATS} from '../data/catalog'
import {REVIEWS} from '../data/content'
import { Search } from 'lucide-react'
import { CHECKED, SHOP, groups, packages, rentalCount } from '../data/catalog'
import { Book, Photo } from '../components/Shop'
import { trackBookingClick } from '../utils/analytics'

function normalize(s:string){
 return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/pack\s*(?:and|[’']?n|&)\s*play/g,'packplay').replace(/[^a-z0-9]/g,'')
}
export default function Gear({bundlesOnly=false}:{bundlesOnly?:boolean}){
 const [query,setQuery]=useState('')
 const [days,setDays]=useState(1)
 const term=normalize(query)
 const results = bundlesOnly ? [] : groups.map(g=>({...g,items:g.items.filter(([name])=>normalize(g.name+" "+name).includes(term))})).filter(g=>g.items.length)
 const bundles=packages.filter(p=>normalize('packages '+p.name+' '+(p.details??'')).includes(term))
 const matches=results.reduce((total,g)=>total+g.items.length,bundles.length)
 return <>
 <section className="catalog-title tint"><div className="wrap">
 <h1>{bundlesOnly?'Baby gear packages in Austin':'Austin baby gear rentals & prices'}</h1>
 <p>{bundlesOnly?'Compare '+packages.length+' packages for weekends with family, hotel stays and playtime. Select a package to see exactly what’s included.':'Browse '+rentalCount+' rentals, including '+packages.length+' packages, plus a few essentials for purchase. Choose a category, then select View on BabyQuip to check dates.'}</p>
 <label className="find"><Search size={22}/><input type="search" aria-label="Search rentals" placeholder={bundlesOnly?'Search packages':'Search gear, brands or packages'} value={query} onChange={e=>setQuery(e.target.value)}/></label>
 {query && <p role="status">{matches} {matches===1?'result':'results'} <button className="under" onClick={()=>setQuery('')}>Clear search</button></p>}
 </div></section>
 <div className="wrap catalog">
 <a href="/reviews" className="rating-strip">
 <span><span className="stars" aria-hidden="true">★★★★★</span> {STATS.rating} on BabyQuip · {STATS.reviews} reviews</span>
 <span>“{REVIEWS[3].text}”</span><span className="under">Read reviews</span></a>
 <p className="fine">Rates checked {CHECKED}. Rental minimums vary. Confirm availability, delivery fees, taxes and final prices in <a className="under" href={SHOP} target="_blank" rel="noopener" onClick={()=>trackBookingClick('catalog_intro')}>Teresa’s BabyQuip shop</a>.</p>
 {!bundlesOnly && <div className="jump">{bundles.length>0&&<a href="#packages">Packages</a>}{results.map(g=><a key={g.path} href={'#'+g.path}>{g.name}</a>)}</div>}
 {!matches && <section className="section"><h2>Can’t find what you need?</h2><p>Try a shorter name or ask Teresa through BabyQuip.</p><Book source="no_results"/></section>}
 {results.map(g=><section key={g.path} id={g.path} className="shelf">
 <div className="line"><h2>{g.photo!==undefined&&<Photo index={g.photo}/>}{g.name}</h2>
 <a className="under" href={SHOP+'/'+g.path} target="_blank" rel="noopener" onClick={()=>trackBookingClick('category_'+g.path)}>View on BabyQuip</a></div>
 {g.path==='carseats'&&<p className="notice">You install your rental car seat. BabyQuip providers can share instructions but cannot install seats.</p>}
 {g.path==='strollers'&&<p className="fine">The UPPAbaby Cruz requires advance notice.</p>}
 {g.path==='beach-and-outdoor'&&<p className="fine">The Step2 roller coaster requires advance notice.</p>}
 {g.path==='baby-activity-gear'&&<p className="fine">The Lovevery play gym requires advance notice.</p>}
 <ul className="products">{g.items.map(([name,price])=><li key={name}><span>{name}</span><b>${price.toFixed(price%1?2:0)}{g.path!=='for-purchase'&&<small> / day</small>}</b></li>)}</ul>
 </section>)}
 {bundles.length>0&&<section id="packages" className="shelf"><div className="line"><h2>{bundlesOnly?'Choose a package':'Baby gear packages'}</h2><a className="under" href={bundlesOnly?'/gear':'/packages'}>{bundlesOnly?'Browse individual items':'Compare packages'}</a></div>
 <p className="fine mb-4">For trip planning, compare daily rates or estimate a rental subtotal. Minimums, fees and taxes are confirmed on BabyQuip.</p>
 <label className="duration">Show prices for <select value={days} onChange={e=>setDays(Number(e.target.value))}>
 {[1,3,4,5,6,7,10,14].map(n=><option key={n} value={n}>{n===1?'Daily rate':n+' days'}</option>)}</select></label>
 <div className="bundle-list">{bundles.map(p=><a href={SHOP+'/items/'+p.slug} key={p.slug} target="_blank" rel="noopener" onClick={()=>trackBookingClick('package_'+p.slug)}>
 <div><h3>{p.name}</h3><b>${p.price*days} <small>{days===1?"/ day":"for "+days+" days"}</small></b></div>{p.details&&<p>{p.details}</p>}{days>1&&<p>${p.price} per day · estimate before fees</p>}<span className="under">View on BabyQuip</span>
 </a>)}</div></section>}
 </div></>
}
