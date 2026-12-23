import {NEIGHBORHOODS} from '../data/neighborhoods'
import {BLOG_POSTS} from '../data/blog'
import type {Section} from '../data/blocks'
import {BookBox, More, PageHead} from '../components/ui'
import Sections from '../components/Sections'

const SECTIONS:Section[]=[
 {heading:'Arrange these before you arrive',blocks:[{table:{head:['For','Do this','Read more'],rows:[
  ['The first drive','Plan a car seat handoff before you leave the airport','[Car seats at AUS](/blog/car-seat-rental-austin-airport)'],
  ['The first night','Ask your hotel or host what crib they can guarantee','[Crib rental](/crib-rental-austin)'],
  ['The first meal','Ask for a photo of the high chair','[High chair rental](/high-chair-rental-austin)'],
  ['Every day after','Match the stroller to your plans','[Stroller rental](/stroller-rental-austin)'],
 ]}}]},
 {heading:'What to do with a baby or toddler',blocks:[{table:{head:['Place','Good for','Know before you go'],rows:[
  ['[Thinkery](https://thinkeryaustin.org/visit-us/)','Hot or rainy days','Tickets are $19.95 for ages 1 and up. Baby Bloomers, for 0 to 36 months, is Friday and Saturday from 8 to 10 a.m.'],
  ['[Austin Nature & Science Center](https://www.austintexas.gov/parks/locations/austin-nature-science-center)','Animals and short walks','Monday to Saturday 9 to 5, and Sunday 12 to 5'],
  ['[Zilker Botanical Garden](https://www.austintexas.gov/parks/locations/zilker-botanical-garden)','A quiet morning','Free for ages 2 and under. Some paths have stone steps'],
  ['[Zilker Eagle train](https://www.zilkertrain.org/plan-your-visit/)','Toddlers who love trains','Friday to Tuesday. $6 plus tax, and free under 2 on a lap. No strollers on board'],
  ['[Waterloo Park](https://waterloogreenway.org/visit/)','A playground downtown','It has restrooms and accessible trails'],
  ['[Wildflower Center](https://www.wildflower.org/visit)','Spring visits','Free for ages 2 and under. Buy tickets ahead'],
  ['[Austin Central Library](https://library.austintexas.gov/central-library)','An indoor hour, free','Check the storytime calendar'],
 ]}},'We checked these details on December 23, 2026. Open the link before you leave, because hours change.']},
 {heading:'When to visit',blocks:[{table:{head:['When','What is on','For families'],rows:[
  ['March','[SXSW, March 15 to 21, 2027](/blog/sxsw-with-a-baby-austin-guide)','Hotels fill up, so reserve a room and gear early'],
  ['April and May','Wildflowers and mild mornings','A good time for parks and patios'],
  ['June to September','Hot afternoons','Plan [early mornings and indoor afternoons](/blog/austin-summer-baby-beat-the-heat)'],
  ['October','[ACL Fest, October 1 to 3 and 8 to 10, 2027](/blog/acl-festival-with-kids-parent-guide), and [Formula 1, October 22 to 24](https://circuitoftheamericas.com/event/f1/)','Book lodging months ahead'],
  ['November and December','Holiday visits','See our [checklist for grandparents](/blog/visiting-grandchildren-austin-home)'],
 ]}}]},
 {heading:'Where to stay',blocks:[{points:[
  'For a hotel, compare [crib policies, pools, and breakfast](/blog/best-austin-hotels-families-babies).',
  'For a house, read [how to find a baby-friendly Airbnb](/blog/best-airbnbs-austin-families-babies).',
  'For the lake, see [what to rent at Lake Travis](/blog/lake-travis-baby-gear-rental).']}]},
 {heading:'Small things that help',blocks:[{points:[
  'Restaurants with patios are the easiest with a toddler. Go at 5 p.m., before the wait builds.',
  'Barton Springs Pool is deep and cold. It suits swimmers more than babies.',
  'Texas requires a child safety seat for children under 8 unless they are taller than 4 feet 9 inches.',
  'Bring a baby carrier for the greenbelt, because the trails are rocky.']},{quote:'water-table'}]},
]
export default function AustinGuide(){
 return <>
 <PageHead title="Austin with a baby or toddler: a family travel guide" lede="What to arrange, where to go, when to visit, and where to stay with a child under 5."/>
 <article className="wrap narrow section" style={{paddingTop:6}} data-place="austin_guide">
  <Sections sections={SECTIONS}/>
  <section className="prose"><h2>Gear delivery by area</h2><ul className="chips plain">{NEIGHBORHOODS.map(n=><li key={n.slug} style={{margin:0}}><a className="chip" href={'/'+n.slug}>{n.name}</a></li>)}</ul></section>
  <div style={{marginTop:44}}><BookBox place="guide_book" title="Have the gear ready when you arrive" text="Enter your address and dates on BabyQuip to see the delivery fee and total."/></div>
 </article>
 <section className="section tint"><div className="wrap"><div className="head"><h2>Guides for your trip</h2><More href="/blog">All travel tips</More></div><div className="guides">{BLOG_POSTS.slice(0,6).map(p=><a key={p.slug} className="guide" href={'/blog/'+p.slug}><h3>{p.title}</h3><p>{p.description}</p></a>)}</div></div></section>
 </>
}
