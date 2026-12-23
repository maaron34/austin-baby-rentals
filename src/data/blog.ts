import type {Section} from './blocks';
import {bundle, money, rental} from './catalog';

export interface BlogPost {
  slug: string; title: string; seoTitle?: string; description: string;
  date: string; updated: string; answer: string; sections: Section[];
  book: {title: string; text: string; path?: string; label?: string};
}

// Totals are calculated from the catalog, so an updated price can never disagree with an article.
const stay = (name: string, price: number) => [name, money(price), money(price*3), money(price*5), money(price*7)];
const item = (label: string, slug: string) => stay(label, rental(slug)[1]);
const pack = (slug: string) => stay(bundle(slug).name, bundle(slug).price);
const COLUMNS = ['Rental','A day','3 days','5 days','7 days'];

export const BLOG_POSTS: BlogPost[] = [
{
  slug:'crib-rental-austin-hotels-airbnbs',
  title:'Renting a crib in Austin for a hotel, Airbnb, or family visit',
  seoTitle:'Renting a Crib in Austin for a Hotel, Airbnb, or Family Visit',
  description:'What to ask your hotel or host, which crib fits the room, and what a crib costs for three nights in Austin.',
  date:'2026-12-23', updated:'2026-12-23',
  answer:'A three-day crib rental in Austin starts at $30 for a Pack ’n Play and $60 for a full-size crib, before delivery, taxes, and fees. Ask your hotel or host what they can guarantee before you rent.',
  sections:[
    {heading:'Two questions to ask first',blocks:[{points:['Which kind of crib can you guarantee for our dates? “Crib” can mean a full-size crib or a portable playard.','Who can let in a delivery before we arrive?']}]},
    {heading:'Hotels',blocks:[
      {points:['Some Austin hotels lend cribs at no charge, and others offer them only if one is free that day. [Compare hotel crib policies](/blog/best-austin-hotels-families-babies).','Ask whether you must be in the room when Teresa arrives, or whether the bell desk can hold a crib.','Send Teresa the hotel name, the name on the room, and your check-in time.','If your pickup window is after checkout, agree on where to leave the crib.']},
      {quote:'hotel-room'}]},
    {heading:'Airbnbs and vacation rentals',blocks:[
      {points:['Get the bedroom’s dimensions and compare them with the crib’s footprint on the listing.','For a small room, look at the Guava Lotus or BabyBjörn travel crib. Each is $12 a day.','Tell Teresa about gates, stairs, and which entrance to use.','Arrange early access through your host, and wait for a clear yes.']},
      {quote:'crib-zena'}]},
    {heading:'Grandparents’ houses',blocks:[
      'A crib alone may be enough if the house already has a high chair and toys. These packages cover more of the visit.',
      {packs:['grandmas-house-weekend-package','eat-sleep-play']}]},
    {heading:'What a crib costs',blocks:[
      {table:{head:COLUMNS,rows:[item('Pack ’n Play','graco-pack-n-play-portable-playard-crib'),item('Travel crib','guava-lotus-travel-crib'),item('Bassinet','portable-bassinett'),item('Full-size crib','fullsizecribwithlinens'),pack('sleeptightpackage')]}},
      'These totals are before delivery, taxes, and fees. [See every crib and bassinet](/crib-rental-austin).']},
  ],
  book:{title:'Check a crib for your dates',text:'Enter your address on BabyQuip to see the delivery fee and total.',path:'/cribs-sleep',label:'See cribs on BabyQuip'},
},
{
  slug:'best-austin-hotels-families-babies',
  title:'Austin hotels for families with babies: cribs, pools, and kitchens',
  seoTitle:'Best Austin Hotels for Families With Babies | Crib Policies',
  description:'Which Austin hotels lend cribs, which have a pool, and what to ask before you book. Every detail links to the hotel’s own page.',
  date:'2026-12-23', updated:'2026-12-23',
  answer:'Four Seasons and Austin Proper both list free cribs. Embassy Suites on South Congress lists cribs, an indoor pool, and free breakfast, which makes it a practical pick for a longer family stay.',
  sections:[
    {heading:'Crib policies at a glance',blocks:[
      {table:{head:['Hotel','Cribs','Pool and extras'],rows:[
        ['[Four Seasons Austin](https://www.fourseasons.com/austin/services-and-amenities/family/)','Free to use','Outdoor pool, diaper pails, childproofing items, and babysitting. It is on the lake trail'],
        ['[Austin Proper](https://www.properhotel.com/austin/faq/)','Free on request','Rooftop pool, covered by a $45 daily amenity fee'],
        ['[1 Hotel Austin](https://www.1hotels.com/austin/faq)','On request, if one is available','Rooftop pool for hotel guests. No rollaway beds'],
        ['[Embassy Suites Downtown South Congress](https://www.hilton.com/en/hotels/auslkes-embassy-suites-austin-downtown-south-congress/hotel-info/)','Listed as available','Indoor pool and free cooked breakfast'],
        ['[Hampton Inn & Suites Downtown](https://www.hilton.com/en/hotels/ausdthx-hampton-suites-austin-downtown/hotel-info/)','Listed as available','Outdoor pool, free breakfast, and confirmed connecting rooms'],
        ['[Hyatt Regency Lost Pines](https://www.hyatt.com/hyatt-regency/en-US/auslp-hyatt-regency-lost-pines-resort-and-spa/faqs)','Not stated','Water park with a kiddie pool and lazy river. It is about 23 miles from downtown'],
        ['[Hotel Van Zandt](https://www.hotelvanzandt.com/faqs/)','Not stated','Heated rooftop pool. Rollaways are $25 a night in some rooms'],
        ['[Hyatt Place Downtown](https://www.hyatt.com/hyatt-place/en-US/auszd-hyatt-place-austin-downtown/faqs)','Not stated','Sofa bed and mini fridge in every room, and free breakfast. There is no pool'],
      ]}},
      'We checked these pages on December 23, 2026. Policies change, so confirm with the hotel. We are not paid by any hotel here.']},
    {heading:'How to choose',blocks:[
      {points:['Napping baby: choose a suite with a door, so you do not spend the afternoon in the dark.','Toddler with energy: choose Lost Pines, and plan to drive for anything in Austin.','Walks before breakfast: choose a hotel near the Lady Bird Lake trail.','Bottles and leftovers: ask for a fridge and a microwave in writing.']}]},
    {heading:'Questions to ask before you book',blocks:[
      {points:['Is the crib full-size or a portable playard?','Can you guarantee it on the reservation, or is it first come, first served?','Does the crib fit in the room type I am booking?','Can the bell desk accept a delivery before I check in?','Is there a high chair at breakfast?']}]},
    {heading:'When renting a crib makes sense',blocks:[
      {points:['The hotel cannot guarantee one for your dates.','You want a full-size crib instead of a playard.','You need a high chair, a sound machine, or a SlumberPod in the same delivery.']},
      {quote:'bassinet'},
      'Compare [cribs and bassinets](/crib-rental-austin), or read [how hotel crib delivery works](/blog/crib-rental-austin-hotels-airbnbs).']},
  ],
  book:{title:'Need a crib at your hotel?',text:'Enter the hotel’s address and your dates to see the delivery fee and total.',path:'/cribs-sleep',label:'See cribs on BabyQuip'},
},
{
  slug:'visiting-grandchildren-austin-home',
  title:'Grandchildren visiting? How to get your Austin home ready',
  seoTitle:'Visiting Grandchildren? How to Prepare Your Austin Home',
  description:'A short checklist for Austin grandparents: what to borrow, rent, or skip, how to set up each room, and what a weekend costs.',
  date:'2026-12-23', updated:'2026-12-23',
  answer:'Start with a safe place to sleep, a seat for meals, and a plan for the stairs. Rent the big items for the visit, so nothing has to live in your closet afterward.',
  sections:[
    {heading:'Ask the parents first',blocks:[{points:['How old is each child, and what do they weigh?','Where does the baby sleep at home, and is the room dark?','Do they need a car seat in your car?','Is anyone climbing, potty training, or using a booster?']}]},
    {heading:'Room by room',blocks:[
      {table:{head:['Room','Do this','Rent if you need it'],rows:[
        ['Guest room','Clear floor space away from blinds and cords','Crib or Pack ’n Play, sound machine, and monitor'],
        ['Kitchen','Move cleaners and medicines up high','High chair or booster seat'],
        ['Living room','Move glass and small objects out of reach','Toy bin, books, and a baby gate'],
        ['Bathroom','Check the water temperature and stay within arm’s reach','Bath support or a potty chair'],
        ['Driveway','Install the car seat before you leave for the airport','Car seat that fits the child’s height and weight'],
      ]}}]},
    {heading:'What about an old crib in the attic?',blocks:[
      'Do not use a crib with a drop side or missing parts. The Consumer Product Safety Commission [linked drop-side cribs to 32 deaths](https://www.cpsc.gov/Newsroom/News-Releases/2010/CPSC-Issues-Warning-on-Drop-Side-Cribs32-Fatalities-in-Drop-Side-Cribs-in-Last-9-Years) and warned that older cribs have more problems.']},
    {heading:'Packages for a grandparent weekend',blocks:[
      {packs:['grandmas-house-weekend-package','eat-sleep-play','babyproof-the-rental-package']},
      {quote:'tim'}]},
    {heading:'Save on delivery',blocks:['Austin grandparents can choose Self-Pickup/Return on BabyQuip, which has no delivery charge. Ask Teresa whether the items fit in your car.']},
    {heading:'When the kids get restless',blocks:[
      {points:['[Thinkery](https://thinkeryaustin.org/visit-us/) is an indoor children’s museum. Baby Bloomers mornings are for ages 0 to 36 months.','[Austin Nature & Science Center](https://www.austintexas.gov/parks/locations/austin-nature-science-center) is open every day.','The [Zilker Eagle](https://www.zilkertrain.org/plan-your-visit/) runs Friday to Tuesday, and children under 2 ride free on a lap.']},
      'Our [Austin family guide](/austin-guide) has more ideas.']},
  ],
  book:{title:'Set up the visit',text:'Choose your dates on BabyQuip, then tell Teresa the children’s ages.',path:'/items/grandmas-house-weekend-package',label:'See Grandma’s House'},
},
{
  slug:'car-seat-rental-austin-airport',
  title:'Renting a car seat in Austin when you fly into AUS',
  seoTitle:'Car Seat Rental at Austin Airport (AUS): What to Arrange',
  description:'How to get a car seat before your first drive from Austin airport, where to meet, how long to allow, and who installs it.',
  date:'2026-12-23', updated:'2026-12-23',
  answer:'Arrange your car seat before you fly, and plan to receive it before your first drive. Teresa has met families at the rental car center, and you install the seat yourself.',
  sections:[
    {heading:'Three ways to get your seat',blocks:[
      {table:{head:['Plan','Works when','Ask first'],rows:[
        ['Meet at your rental car','You are driving away from the airport','Whether Teresa can meet your flight, and any added charge'],
        ['Have family bring it','Someone is picking you up','Whether they can receive and install the seat the day before'],
        ['Delivery to your stay','Your first ride does not need your own seat','Which seat the car service supplies, in writing'],
      ]}},
      {quote:'evan'}]},
    {heading:'Finding the rental car center',blocks:[
      'The rental car facility is behind the Red Garage, across from the Barbara Jordan Terminal. [The airport’s ground transportation page](https://www.flyaustin.com/ground-transportation-barbara-jordan-terminal) has the current directions and tram hours.',
      {points:['Collect your bags and your car before the handoff, so you know which stall to meet at.','Message Teresa when you land and again when you have your car.']}]},
    {heading:'What to send Teresa',blocks:[{points:['Airline, flight number, and landing time','Rental car company','Each child’s age, height, and weight','The make of car, if you have two or three seats to fit','Your return flight, so you can agree on the handoff back']}]},
    {heading:'Installing the seat',blocks:[
      {points:['BabyQuip providers cannot install car seats.','Watch the manufacturer’s video at home, and save it to your phone.','Allow extra time in the garage. Installation takes longer in a car you do not know.','BabyQuip lists [video checks with a certified technician](https://support.babyquip.com/help_center/car-seat-safety-and-installation-policy-at-babyquip) at $30 when you book through BabyQuip.']}]},
    {heading:'Bring your own or rent?',blocks:[
      {points:['Bring yours if your child will sit in it on the plane. Check that it has an aircraft-approval label.','Rent if you have two children, a connection, or no spare hands.','Many airlines check a car seat free. Weigh the rental price against carrying it.']},
      {quote:'parker'}]},
    {heading:'The Texas law',blocks:['Children younger than 8 must ride in a child safety seat unless they are taller than 4 feet 9 inches. [Texas DPS publishes the full text](https://www.dps.texas.gov/section/media-and-communications-office/texas-occupant-restraint-laws).']},
  ],
  book:{title:'Reserve a car seat',text:'Boosters start at $8 a day, and infant and convertible seats start at $11.',path:'/carseats',label:'See car seats on BabyQuip'},
},
{
  slug:'baby-gear-rental-prices-austin',
  title:'What baby gear rental costs in Austin',
  seoTitle:'Baby Gear Rental Prices in Austin, TX: Cost by Item & Stay',
  description:'Daily, three-day, and weekly prices for renting cribs, car seats, strollers, and high chairs in Austin, plus the fees to expect.',
  date:'2026-12-23', updated:'2026-12-23',
  answer:'Most families can rent a crib for $30 to $60, a car seat for $33 to $45, and a high chair for $27 for three days. Delivery, taxes, and fees are extra.',
  sections:[
    {heading:'Prices by item',blocks:[
      {table:{head:COLUMNS,rows:[
        item('Pack ’n Play','graco-pack-n-play-portable-playard-crib'),item('Bassinet','portable-bassinett'),item('Full-size crib','fullsizecribwithlinens'),
        item('Infant car seat','graco-snugride-snugfit-35-elite-infant-car-seat'),item('Convertible car seat','graco-extend2fit-convertible-car-seat'),item('Backless booster','graco-backless-turbo-booster-car-seat'),
        item('Umbrella stroller','urbini-umbrella-stroller'),item('Full-size stroller','britax-b-agile'),item('Double jogging stroller','bobdoublejoggingstroller'),
        item('High chair','fullsizehighchair'),item('Video monitor','monitor'),item('Sound machine','hatch-rest-sound-machine-night-light-and-time-to-rise')]}},
      'Teresa’s rentals have a three-day minimum, so a one-night stay costs the same as three days. Prices were checked on December 23, 2026.']},
    {heading:'Prices by package',blocks:[
      {table:{head:COLUMNS,rows:['sleep-light-package','grandmas-house-weekend-package','sleeptightpackage','fly-in-light-package','eat-sleep-play','baby-toddler-basics'].map(pack)}},
      'A package is easier to book, and it is not always cheaper than single items. [Compare all 26 packages](/packages), then price the two or three items you need.']},
    {heading:'What BabyQuip adds',blocks:[
      {points:['Delivery, based on your address. Self-pickup has no delivery charge.','Taxes and service fees.','Optional damage protection and cancellation coverage.','A possible extra charge for airport handoffs.']},
      'Enter your address and dates to see the total before you pay.']},
    {heading:'Rent, buy, or bring it',blocks:[
      {points:['Rent for a visit of a few days to two weeks, or when you cannot carry it.','Buy if you will need the same item every month.','Bring small things your baby already sleeps with, such as a sleep sack.']},
      'Our [pack or rent guide](/blog/what-to-pack-vs-rent-austin-trip) goes item by item.']},
    {heading:'Three ways to spend less',blocks:[{points:['Choose self-pickup if you have a car.','Ask your hotel or host what they already have.','Put everything in one order, so you pay for one delivery.']}]},
  ],
  book:{title:'Get your exact total',text:'BabyQuip shows delivery, taxes, and fees once you enter your address and dates.'},
},
{
  slug:'lake-travis-baby-gear-rental',
  title:'Baby gear to rent for a Lake Travis vacation',
  seoTitle:'Lake Travis With a Baby: Best Gear to Rent for a Lake House',
  description:'What to rent for a Lake Travis house with a baby or toddler: gates, shade, sleep, and car seats, plus what to ask your host.',
  date:'2026-12-23', updated:'2026-12-23',
  answer:'For a lake house, start with a crib, a high chair, and gates for doorways, then add shade and a car seat. Many lake homes have stairs, decks, and water close to the door.',
  sections:[
    {heading:'Rent these first',blocks:[
      {packs:['babyproof-the-rental-package','eat-sleep-play','austin-backyard-package']},
      'Prices are the same as in Austin. Delivery depends on the address, so check it on BabyQuip before you book.']},
    {heading:'Ask your host',blocks:[
      {points:['How many stairs are there between the parking spot, the bedrooms, and the water?','Is the pool or hot tub fenced, and does the gate latch?','How wide are the stair openings? A gate at the top of stairs has to screw into the wall, so ask whether one is installed.','What is the gate code, and can a delivery van turn around?','Is there a level, shaded spot for a playpen or water table?']}]},
    {heading:'Water safety',blocks:[
      'Indoor baby gates are not pool barriers, and they do not replace an adult watching the water.',
      {points:['Choose one adult to watch the water, and swap every 15 minutes.','Bring a Coast Guard-approved life jacket that fits your child’s weight. Teresa’s shop does not list life jackets.','Keep doors to the deck and dock locked.']}]},
    {heading:'Naps at a bright house',blocks:[{items:['blackout-curtain','slumberpod-portable-privacy-pod','hatch-rest-sound-machine-night-light-and-time-to-rise','monitor']}]},
    {heading:'Getting there and around',blocks:[
      {points:['You will drive to almost everything, so arrange a [car seat](/car-seat-rental-austin) before you leave the airport.','Buy groceries and diapers on the way. The nearest store may be a long drive back.','[Bee Cave Central Park](https://www.beecavetexas.gov/government/departments/parks_public_works/index.php) has a playscape when you want a break from the water.']},
      'Staying near the Galleria? See our [Bee Cave page](/bee-cave-baby-gear-rental).']},
  ],
  book:{title:'Check your lake address',text:'Enter the full address and your dates to see whether Teresa delivers there and what it costs.'},
},
{
  slug:'best-airbnbs-austin-families-babies',
  title:'How to choose an Austin Airbnb with a baby',
  seoTitle:'Best Austin Airbnbs for Families With Babies: Where to Stay',
  description:'Which Austin areas suit families, whether a rental beats a hotel, which amenities matter, and the message to send your host.',
  date:'2026-02-20', updated:'2026-12-23',
  answer:'Search Zilker and Barton Hills for parks, South Congress for restaurants, and Circle C or Bee Cave for more space. Then ask the host about the crib, the stairs, and deliveries before you book.',
  sections:[
    {heading:'Is a vacation rental better than a hotel?',blocks:[
      {table:{head:['Choose a rental if','Choose a hotel if'],rows:[
        ['You are staying four nights or more','You are staying one to three nights'],
        ['Your baby needs a separate room for naps','You want a pool with staff and a front desk'],
        ['You will cook, warm bottles, and do laundry','You want breakfast handled for you'],
        ['Grandparents or another family are joining','You are attending a downtown event'],
      ]}},
      'If you lean toward a hotel, compare [Austin hotels and their crib policies](/blog/best-austin-hotels-families-babies).']},
    {heading:'Where to look',blocks:[
      {table:{head:['Area','Good for','Check first'],rows:[
        ['[Zilker](/zilker-baby-gear-rental) and Barton Hills','Zilker Park, the nature center, and the botanical garden','Hills and street crossings on your walking route'],
        ['[South Congress](/south-congress-baby-gear-rental)','Walking to breakfast and shops','Street noise and parking'],
        ['[East Austin](/east-austin-baby-gear-rental) and Mueller','Thinkery and casual restaurants','Whether it is a house or an apartment building'],
        ['[Circle C](/circle-c-baby-gear-rental)','Quiet streets and larger homes','Pools are for residents and registered guests'],
        ['[Bee Cave](/bee-cave-baby-gear-rental)','Lake Travis and Hill Country day trips','The drive into Austin at rush hour'],
      ]}}]},
    {heading:'Amenities that matter most with a baby',blocks:[
      {points:['A bedroom with a door and curtains that block light','A full-size fridge, a stove, and a dishwasher','A washer and dryer','One level, or doors at the stairs','A fenced yard, and a separate fence around any pool','A driveway close to the entrance']},
      'Listings use “crib” for anything from a full-size crib to a playard, so ask for a photo.']},
    {heading:'A message to send the host',blocks:[
      {note:'“We’re traveling with a baby. Is the crib full-size or a portable playard, and is it there for our whole stay? Is there a high chair? How many stairs are there? If we rent gear, can someone let in a delivery before check-in?”'}]},
    {heading:'What to rent if the house has nothing',blocks:[
      {packs:['eat-sleep-play','fly-in-light-package']},
      {quote:'wedding'},
      'Only need a bed? A Pack ’n Play is $30 for three days before fees. [Compare cribs](/crib-rental-austin).']},
  ],
  book:{title:'Set up your Airbnb',text:'Eat, Sleep, Play covers a full-size crib, a high chair, and toys for $40 a day, with a three-day minimum.',path:'/items/eat-sleep-play',label:'See Eat, Sleep, Play'},
},
{
  slug:'what-to-pack-vs-rent-austin-trip',
  title:'Flying to Austin with a baby: what to pack and what to rent',
  seoTitle:'What to Pack vs. Rent for an Austin Trip With a Baby',
  description:'An item-by-item list of what to pack, what to buy in Austin, and what to rent when you fly with a baby or toddler.',
  date:'2026-02-15', updated:'2026-12-23',
  answer:'Pack your baby’s clothes, feeding supplies, sleep sack, and pacifiers. Rent the crib, the high chair, and any seat or stroller you do not need at the airport.',
  sections:[
    {heading:'Pack, buy, or rent',blocks:[
      {table:{head:['Item','Best plan','Why'],rows:[
        ['Sleep sack and pacifiers','Pack','They have to be the right ones'],
        ['Formula and medicine','Pack in your carry-on','You cannot count on finding the same brand'],
        ['Diapers and wipes','Pack one day, then buy','Any Austin H-E-B or Target carries them'],
        ['Crib','Rent, from $10 a day','It is the bulkiest thing you own'],
        ['High chair','Rent, $9 a day','Rentals rarely have a good one'],
        ['Car seat','Pack or rent, from $11 a day','Pack it if your child will use it on the plane'],
        ['Stroller','Pack or rent, from $5 a day','Pack it if you have a long connection'],
        ['Toys and books','Pack two, rent the rest','A toy bin fills a rainy afternoon'],
      ]}}]},
    {heading:'Check the airline first',blocks:['Many airlines check a car seat and a stroller free. Look up your airline’s policy, then compare the rental with carrying them through two airports.']},
    {heading:'In your carry-on',blocks:[{points:['Diapers for the flight, plus several extra','Two changes of clothes for the baby and a shirt for you','Bottles, formula, or snacks for longer than you expect','Medicine, and a copy of any prescription','One new small toy']}]},
    {heading:'Plan the first two hours',blocks:[
      {points:['Decide where your [car seat handoff](/blog/car-seat-rental-austin-airport) will be before you drive.','Have a crib, bassinet, or playard ready before the first nap. If your baby falls asleep in a stroller or car seat, move them to a firm, flat bed on their back as soon as you can.','Save the gate code and Teresa’s delivery window in your phone.']},
      {quote:'amanda'}]},
    {heading:'One package for a light trip',blocks:[{packs:['fly-in-light-package','newborn-lite-package']}]},
  ],
  book:{title:'Leave the bulky gear at home',text:'Fly In Light has a travel crib, a stroller, and a sound machine.',path:'/items/fly-in-light-package',label:'See Fly In Light'},
},
{
  slug:'sxsw-with-a-baby-austin-guide',
  title:'SXSW 2027 with a baby',
  seoTitle:'SXSW 2027 With a Baby or Toddler: Austin Parent Guide',
  description:'SXSW 2027 dates, the rule for children under 13, where to stay with a baby, and which gear to book before March.',
  date:'2026-02-24', updated:'2026-12-23',
  answer:'SXSW runs March 15 to 21, 2027. Children 12 and under can attend with a credentialed adult who stays with them, although some venues set their own age limits.',
  sections:[
    {heading:'The rules for kids',blocks:[
      {points:['An adult with a credential must stay with the child at all times.','Bars and clubs can turn away anyone under 18 or 21.','Policies can change, so read [SXSW’s age rules](https://support.sxsw.com/hc/en-us/articles/360023566512-Are-there-age-restrictions-for-SXSW-events) before you buy a badge.']}]},
    {heading:'Where to stay',blocks:[
      {points:['Downtown puts you near sessions, so one parent can go back for naps. [Check hotel crib policies](/blog/best-austin-hotels-families-babies).','South Congress and Travis Heights are quieter at night and still close.','Book a refundable room early, then rent your gear once the address is final.']}]},
    {heading:'Gear to book before March',blocks:[
      {items:['graco-pack-n-play-portable-playard-crib','lightweightstroller','slumberpod-portable-privacy-pod','hatch-rest-sound-machine-night-light-and-time-to-rise']},
      'Bring your own hearing protection for the baby, so you can test the fit at home.']},
    {heading:'A day that works with a baby',blocks:[
      {points:['Morning: walk the lake trail or visit [Waterloo Park](https://waterloogreenway.org/visit/), which has a playground and restrooms.','Midday: nap in the room while one parent goes to a session.','Afternoon: ride out to [Thinkery](https://thinkeryaustin.org/visit-us/) at Mueller.','Evening: eat early, then trade off.']}]},
    {heading:'Getting around',blocks:[
      {points:['Streets close downtown, so ask your hotel where cars can stop.','A child under 8 needs a safety seat in a private car in Texas. Plan your [car seat](/car-seat-rental-austin) before you order a ride.','Give Teresa a delivery window outside the evening rush.']}]},
  ],
  book:{title:'Coming for SXSW?',text:'Check your March dates and downtown address on BabyQuip.'},
},
{
  slug:'acl-festival-with-kids-parent-guide',
  title:'ACL Fest 2027 with kids',
  seoTitle:'ACL Fest 2027 With Kids: Tickets, Strollers, and Hotels',
  description:'ACL Fest 2027 dates, free tickets for young kids, the stroller size limit, and what to rent for a festival weekend in Austin.',
  date:'2026-02-10', updated:'2026-12-23',
  answer:'ACL Fest is October 1 to 3 and October 8 to 10, 2027, in Zilker Park. Children 8 and under get in free with a ticketed adult, with a limit of two per adult.',
  sections:[
    {heading:'Rules to know',blocks:[
      {points:['Strollers can be up to 31 by 52 inches.','Wagons are banned, and so are stroller wagons.','Platinum tickets have different rules for children. [Check the kids’ ticket page](https://help.aclfestival.com/article/852-kids-tickets).','[Read the allowed items list](https://help.aclfestival.com/article/856-allowed-prohibited) the week you go.']}]},
    {heading:'Austin Kiddie Limits',blocks:['The festival’s kids’ area is due back in 2027. [ACL will post details](https://help.aclfestival.com/article/851-austin-kiddie-limits) closer to the dates.']},
    {heading:'What to rent',blocks:[
      {items:['urbini-umbrella-stroller','lightweightstroller','stroller-fan','graco-pack-n-play-portable-playard-crib']},
      {points:['A light stroller is easier to steer through a crowd and lift over grass.','Measure a double stroller against the festival limit before you rent it.','Leave the wagon at the house.']}]},
    {heading:'Where to stay',blocks:[
      'Zilker and Barton Hills are the closest neighborhoods, so you can walk back for a nap. Check the route for hills before you book.',
      'See [gear rental near Zilker](/zilker-baby-gear-rental) or [how to choose an Airbnb](/blog/best-airbnbs-austin-families-babies).']},
    {heading:'A plan for festival day',blocks:[
      {points:['Go when the gates open, and leave before the headliners.','Put hearing protection on before you reach the stages.','Write your phone number on a wristband for each child.','Agree on a meeting spot, because phones can be slow in a crowd.','Bring shade. Early October in Austin can still be hot.']}]},
  ],
  book:{title:'Bringing the kids to ACL?',text:'Reserve your stroller and crib before the festival weekends fill up.'},
},
{
  slug:'austin-summer-baby-beat-the-heat',
  title:'Austin in summer with a baby',
  seoTitle:'Austin Summer With a Baby: Indoor Fun, Pools, and Shade',
  description:'How to plan summer days in Austin with a baby or toddler: indoor stops, pool hours to check, and gear for shade and water play.',
  date:'2026-02-05', updated:'2026-12-23',
  answer:'Go outside before 10 a.m. and after dinner, and spend the middle of the day indoors. Check each pool’s page on the morning you go, because closures are common.',
  sections:[
    {heading:'Indoor stops',blocks:[
      {points:['[Thinkery](https://thinkeryaustin.org/visit-us/) is a hands-on children’s museum. Baby Bloomers mornings are set aside for ages 0 to 36 months.','[Austin Central Library](https://library.austintexas.gov/central-library) is free and runs storytimes.','[Austin Nature & Science Center](https://www.austintexas.gov/parks/locations/austin-nature-science-center) has indoor exhibits and shaded trails.']}]},
    {heading:'Pools and splash pads',blocks:[
      {table:{head:['Place','What to know'],rows:[
        ['[Barton Springs Pool](https://www.austintexas.gov/services/visit-barton-springs-pool)','It is a deep, cold, spring-fed pool that suits adults more than babies. It closes on Thursdays from 9 a.m. to 7 p.m. for cleaning'],
        ['[Deep Eddy Pool](https://www.austintexas.gov/parks/locations/deep-eddy-pool)','It was closed for maintenance in December 2026. Check that it has reopened'],
        ['[Liz Carpenter Splash Pad](https://www.austintexas.gov/parks/locations/liz-carpenter-splash-pad)','The city lists it as closed until further notice'],
      ]}},
      'We checked these pages on December 23, 2026.']},
    {heading:'Water play at your rental',blocks:[
      'A water table in the yard is easier than a pool with a one-year-old. Ask your host about hose access, and empty it after every use.',
      {packs:['austin-backyard-package','keepitexciting']},
      {quote:'water-table'}]},
    {heading:'Heat rules for babies',blocks:[
      {points:['Keep babies in the shade, and stay inside on heat advisory days.','Do not cover a stroller with a blanket. It traps heat.','Touch the car seat buckle before you strap your child in.','Never leave a child in a parked car, even for a minute.','Ask your pediatrician about fluids and sunscreen for a young baby.']}]},
  ],
  book:{title:'Set up the backyard',text:'The Austin Backyard Package has a water table, toys, towels, a picnic mat, and a cooler.',path:'/items/austin-backyard-package',label:'See the backyard package'},
},
];

export function getBlogPostBySlug(slug: string) {
  return BLOG_POSTS.find(p => p.slug === slug);
}
