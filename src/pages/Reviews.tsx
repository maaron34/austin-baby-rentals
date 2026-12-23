import {useState} from 'react'
import {CHECKED, STATS, shopUrl} from '../data/catalog'
import {GOOGLE_PROFILE, REVIEWS, TOPICS, type Topic} from '../data/content'
import {Book, Out, PageHead, Quote, Stars} from '../components/ui'

export default function Reviews(){
 const [topic,setTopic]=useState<Topic|null>(null)
 const shown=REVIEWS.filter(r=>!topic||r.topics.includes(topic))
 return <>
 <PageHead title="Reviews from families who rented in Austin" lede="Families wrote these on BabyQuip after renting from Teresa.">
  <div className="ratings" data-place="reviews_summary">
   <div className="rating"><h2 style={{fontSize:21}}>BabyQuip</h2><div className="big">{STATS.rating} <Stars size={24}/></div>
    <p className="muted">Based on {STATS.reviews} BabyQuip reviews and {STATS.reservations} reservations, checked {CHECKED}.</p>
    <div className="actions"><Book/><Out className="link solo" href={shopUrl()} review="babyquip">See all {STATS.reviews}</Out></div></div>
   <div className="rating"><h2 style={{fontSize:21}}>Google</h2><p className="muted">Have you rented from Teresa? Your Google review helps the next family find her.</p>
    <div className="actions"><Out className="link solo" href={GOOGLE_PROFILE} review="google">Open the Google profile</Out></div></div>
  </div>
 </PageHead>
 <section className="wrap section" style={{paddingTop:32}}>
  <h2 className="sr">Selected reviews</h2>
  <div className="chips" role="group" aria-label="Filter reviews" style={{marginBottom:26}}>
   <button className="chip" aria-pressed={!topic} onClick={()=>setTopic(null)}>All</button>
   {TOPICS.map(([key,name])=><button key={key} className="chip" aria-pressed={topic===key} onClick={()=>setTopic(key)}>{name}</button>)}
  </div>
  <p className="sr" role="status">{shown.length} reviews shown</p>
  <div className="quotes">{shown.map(r=><Quote key={r.id} review={r}/>)}</div>
  <p className="small" style={{marginTop:12}}>These are {REVIEWS.length} of Teresa’s {STATS.reviews} BabyQuip reviews. Some are excerpts, and the wording is unchanged.</p>
 </section></>
}
