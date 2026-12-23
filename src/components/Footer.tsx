import {shopUrl} from '../data/catalog'
import {PHONE, PHONE_LINK} from '../data/content'
import {Book, Out} from './ui'

const RENT=[['/crib-rental-austin','Crib rentals'],['/car-seat-rental-austin','Car seat rentals'],['/stroller-rental-austin','Stroller rentals'],['/high-chair-rental-austin','High chair rentals'],['/gear','All gear and prices'],['/packages','Packages']]
const PLAN=[['/austin-guide','Austin family guide'],['/blog','Travel tips'],['/how-it-works','How it works'],['/how-it-works#faq','FAQ'],['/reviews','Reviews']]

export default function Footer(){
 return <>
 <section className="end" data-place="closing" aria-labelledby="closing"><h2 id="closing">Ready to pack a little lighter?</h2><p>Check your dates and reserve with Teresa on BabyQuip.</p><Book>Book Now</Book></section>
 <footer data-place="footer"><div className="wrap">
  <div className="cols">
   <div><h2>Austin Baby Rentals</h2><p>Baby gear rentals from Teresa A.,<br/>who rents through BabyQuip in Austin, Texas.</p></div>
   <div><h2>Rent</h2><ul>{RENT.map(([h,n])=><li key={h}><a href={h}>{n}</a></li>)}</ul></div>
   <div><h2>Plan</h2><ul>{PLAN.map(([h,n])=><li key={h}><a href={h}>{n}</a></li>)}</ul></div>
   <div><h2>Contact</h2><ul><li><a href={PHONE_LINK}>Call {PHONE}</a></li><li><Out href={shopUrl()}>Message on BabyQuip</Out></li></ul></div>
  </div>
  <p className="legal">© 2026 Austin Baby Rentals. Gear photos come from Teresa’s BabyQuip listings. Models can vary, so confirm yours when you book.</p>
 </div></footer>
 </>
}
