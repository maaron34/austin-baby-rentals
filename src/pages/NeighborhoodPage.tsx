import {review} from '../data/content'
import {near, type Neighborhood} from '../data/neighborhoods'
import {Book, BookBox, GearRows, More, PageHead, Quote, Rich} from '../components/ui'

export default function NeighborhoodPage({place}:{place:Neighborhood}){
 return <>
 <PageHead title={place.h1} lede={place.lede} crumbs={[{name:'Austin guide',path:'/austin-guide'}]} here={place.name}>
  <div className="actions"><Book/><a className="link solo" href="/packages">Compare packages</a></div>
 </PageHead>
 <article className="wrap narrow section" style={{paddingTop:6}} data-place={'area_'+place.slug.replace('-baby-gear-rental','')}>
  <section className="prose"><h2>Arrange your delivery</h2><ul>{place.delivery.map(t=><li key={t}><Rich text={t}/></li>)}</ul></section>
  <section className="prose"><h2>Popular gear and prices</h2><GearRows slugs={place.items}/><p>Rentals have a three-day minimum. BabyQuip adds delivery, taxes, and fees before you pay.</p><p><More href="/gear">See all gear and prices</More></p></section>
  <section className="prose"><h2>With kids near {place.name}</h2><ul>{place.outings.map(t=><li key={t}><Rich text={t}/></li>)}</ul><Quote review={review(place.review)}/></section>
  <div style={{marginTop:40}}><BookBox place="area_book" title={'Check your '+place.name+' address'} text="Enter your address and dates on BabyQuip to see the delivery fee and total."/></div>
  <section className="prose"><h2>Nearby areas</h2><ul className="chips plain">{near(place).map(n=><li key={n.slug} style={{margin:0}}><a className="chip" href={'/'+n.slug}>{n.name}</a></li>)}</ul></section>
 </article></>
}
