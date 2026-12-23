import {BadgeCheck, MessageSquare, Star} from 'lucide-react'
import {CHECKED, SHOP, STATS} from '../data/catalog'
import {GOOGLE_PROFILE,REVIEWS} from '../data/content'
import {Book} from '../components/Shop'

export default function Reviews(){
 return <>
  <section className="tint review-intro">
   <div className="wrap">
    <div className="kicker"><BadgeCheck size={20}/>Teresa A. · BabyQuip Quality Provider</div>
    <h1>What Austin families say</h1>
    <div className="review-count">
     <b>{STATS.rating}</b>
     <span className="stars" aria-label="5 out of 5 stars">{Array.from({length:5},(_,i)=><Star key={i} size={21} fill="currentColor"/>)}</span>
     <span>Based on {STATS.reviews} BabyQuip reviews</span>
    </div>
    <p>{STATS.reservations} reservations completed on BabyQuip as of {CHECKED}.</p>
    <div className="actions"><Book source="reviews_hero"/>
     <a className="under" href={SHOP} target="_blank" rel="noopener" onClick={()=>window.gtag?.('event','review_source_click',{review_source:'babyquip'})}>Read reviews on BabyQuip</a>
    </div>
   </div>
  </section>
  <section className="wrap review-body">
   <div className="line"><h2>From recent rentals</h2><a href="/gear" className="under">Browse gear &amp; prices</a></div>
   <div className="reviews-list">
    {REVIEWS.map(r=><figure key={r.topic}>
     <div><span className="stars" aria-label="Five stars">★★★★★</span><b>BabyQuip</b></div>
     <h3>{r.topic}</h3>
     <blockquote>“{r.text}”</blockquote>
     <figcaption>{r.name} · {r.date}</figcaption>
    </figure>)}
   </div>
   <p className="note">Selected excerpts from Teresa’s BabyQuip reviews.</p>
   <div className="google-panel">
    <MessageSquare size={31} aria-hidden="true"/>
    <div><h2>Already rented from Teresa?</h2><p>Share your experience on Google to help other families plan their stay.</p></div>
    <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="under" onClick={()=>window.gtag?.('event','review_source_click',{review_source:'google'})}>Visit Google profile</a>
   </div>
  </section>
 </>
}
