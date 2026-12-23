import {CalendarCheck} from 'lucide-react'
import {SHOP} from '../data/catalog'
import {trackBookingClick} from '../utils/analytics'
export default function Footer(){
 return <>
 <section className="end"><h2>Ready to pack a little lighter?</h2><p>Check your dates and reserve directly with Teresa A. on BabyQuip.</p>
 <a className="cta" href={SHOP} target="_blank" rel="noopener" onClick={()=>trackBookingClick('footer')}><CalendarCheck size={20}/>Book Now</a></section>
 <footer className="wrap"><span>© Austin Baby Rentals · Austin, Texas</span><a href="/gear">Gear &amp; pricing</a><a href="/packages">Packages</a><a href="/how-it-works#faq">FAQ</a><a href="/austin-guide">Austin guide</a><a href="/blog">Travel tips</a><a href="/reviews">Reviews</a><a href="tel:+15127617698" onClick={()=>window.gtag?.('event','phone_click',{placement:'footer'})}>Call (512) 761-7698</a></footer>
 </>
}
