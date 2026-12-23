import {BadgeCheck} from 'lucide-react'
import {STATS} from '../data/catalog'
import {Book, Categories, FAQ, Featured, Steps} from '../components/Shop'
export default function Home(){
 return <>
 <section className="hero">
 <img width="1774" height="887" fetchPriority="high" className="scene" src="/austin-crib.webp" alt="Smiling baby standing in a white crib"/>
 <div className="wrap"><div className="intro">
 <div className="kicker"><BadgeCheck size={21}/>Teresa A. · BabyQuip Quality Provider</div>
 <h1>Baby gear rentals<br/>in <span>Austin, TX<svg aria-hidden="true" viewBox="0 0 280 18" preserveAspectRatio="none"><path fill="#ffbc38" d="M2 12C65-3 205-2 275 9q8 6-2 6C180 9 92 8 7 18Z"/></svg></span></h1>
 <p>Leave the bulky gear at home. Teresa delivers clean cribs, car seats, strollers and toys to your Austin hotel, Airbnb or family home.</p>
 <div className="actions"><Book source="hero"/><a className="under" href="#packages">View packages</a></div>
 <a className="proof" href="/reviews"><span aria-hidden="true" className="stars">★★★★★</span><b>{STATS.rating}</b> <span>{STATS.reviews} reviews</span><span className="extra">· &nbsp;{STATS.reservations} rentals</span></a>
 </div></div>
 <svg className="burst" viewBox="0 0 60 60" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" aria-hidden="true"><path d="M6 46l21 3M17 15l18 19M47 4l3 19"/></svg>
<svg className="wave" aria-hidden="true" viewBox="0 0 1440 48" preserveAspectRatio="none"><path fill="white" d="M0 23Q185 -9 425 20T910 22T1440 13V48H0Z"/></svg>
 </section>
 <Categories/><Featured/><Steps/>
 <section className="quote" aria-label="BabyQuip review"><span className="stars" aria-label="5 stars">★★★★★</span><blockquote>“She delivered the bassinet straight to our hotel earlier than we requested.”</blockquote><p>Jasmine · February 2026 · BabyQuip</p><a className="under" href="/reviews">Read more reviews</a></section>
 <FAQ/>
 </>
}
