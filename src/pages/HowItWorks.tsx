import {ShoppingBag, Truck, Undo2} from 'lucide-react'
import {FAQ_ITEMS, HOW_IT_WORKS_STEPS, TRUST_PAGE, review} from '../data/content'
import {Book, Faq, More, Out, PageHead, Quote} from '../components/ui'

const ICONS=[ShoppingBag,Truck,Undo2]
const COMPARE=[
 ['Cost','Based on your address and shown before you book','No delivery charge'],
 ['Where','Your hotel, Airbnb, or family home','The exact address arrives after your booking is confirmed'],
 ['Best for','Cribs, high chairs, and packages','A stroller or toys when you already have a car'],
]
export default function HowItWorks(){
 return <>
 <PageHead title="How renting baby gear in Austin works" lede="You reserve and pay on BabyQuip. Teresa arranges your delivery and pickup and answers your questions."><div className="actions"><Book/><a className="link solo" href="/gear">See gear and prices</a></div></PageHead>
 <section className="wrap section"><h2>Three steps</h2><ol className="steps">{HOW_IT_WORKS_STEPS.map((s,i)=>{const Icon=ICONS[i];return <li key={s.title}><Icon size={32} aria-hidden="true"/><h3>{s.title}</h3><p>{s.description}</p></li>})}</ol></section>
 <section className="section tint"><div className="wrap split">
  <div className="prose"><h2 style={{marginTop:0}}>Delivery or self-pickup</h2>
   <div className="table"><table><thead><tr><th scope="col"><span className="sr">Question</span></th><th scope="col">Delivery</th><th scope="col">Self-pickup</th></tr></thead><tbody>{COMPARE.map(([k,a,b])=><tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody></table></div></div>
  <div className="prose"><h2 style={{marginTop:0}}>What to send Teresa</h2><ul className="ticks plain">
   <li>Your full address, with the unit number or gate code</li><li>The name on the hotel or Airbnb booking</li><li>Your check-in and checkout times</li><li>Your child’s age, and height and weight for a car seat</li></ul></div>
 </div></section>
 <section className="wrap section split">
  <div className="prose"><h2 style={{marginTop:0}}>What BabyQuip covers</h2><ul className="ticks plain">
   <li>BabyQuip includes liability insurance with every rental.</li><li>Providers follow BabyQuip’s cleaning standards.</li><li>Quality Providers, including Teresa, pass a third-party background check.</li></ul>
   <p><Out className="link solo" href={TRUST_PAGE}>Read BabyQuip’s trust and safety page</Out></p></div>
  <div><Quote review={review('shannon')}/><More href="/reviews">Read more reviews</More></div>
 </section>
 <section className="section tint" id="faq"><div className="wrap narrow"><h2 style={{marginBottom:14}}>Rental questions</h2><Faq items={FAQ_ITEMS}/></div></section>
 </>
}
