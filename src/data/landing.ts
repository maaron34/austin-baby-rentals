import type {Section} from './blocks';
import type {FAQItem} from './content';

export interface Landing {
  slug: string; name: string; title: string; description: string; h1: string; lede: string;
  photo: string; category: string; cta: string; sections: Section[]; faq: FAQItem[]; related: [string, string][];
}
const TOT_SQUAD = 'https://support.babyquip.com/help_center/car-seat-safety-and-installation-policy-at-babyquip';
const DPS = 'https://www.dps.texas.gov/section/media-and-communications-office/texas-occupant-restraint-laws';

export const LANDINGS: Landing[] = [
{
  slug:'car-seat-rental-austin', name:'Car seat rental', photo:'graco-extend2fit-convertible-car-seat', category:'/carseats', cta:'See car seats on BabyQuip',
  title:'Car Seat Rental in Austin, TX | Infant, Convertible, and Booster',
  description:'Rent an infant, convertible, or booster car seat in Austin from $8 a day. Meet Teresa at your rental car or have it delivered to your hotel, Airbnb, or home.',
  h1:'Car seat rental in Austin',
  lede:'Rent a booster for $8 a day or an infant, convertible, or 3-in-1 seat from $11 a day. Arrange the handoff before your first drive, and install the seat yourself.',
  sections:[
    {heading:'Car seats and daily prices',blocks:[
      {items:['graco-snugride-snugfit-35-elite-infant-car-seat','graco-slimfit-3-in-1-car-seat','graco-extend2fit-convertible-car-seat','graco-triride-3-in-1-car-seat','nuna-rava-convertible-car-seat','graco-turbobooster-20-highback-booster-car-seat-declan','graco-turbobooster-lx-backless-booster-with-affix-latch','headrest-mirror']},
      'Rentals have a three-day minimum. BabyQuip adds delivery, taxes, and fees before you pay.']},
    {heading:'Which seat fits your child',blocks:[
      {table:{head:['Your child','Seat to compare','Limits on the listing'],rows:[
        ['Young baby','Graco SnugRide 35 Elite','4 to 35 pounds and up to 32 inches, rear-facing'],
        ['Older baby or toddler','Graco SlimFit 3-in-1','5 to 40 pounds rear-facing, 22 to 65 pounds forward-facing'],
        ['Bigger kid','Graco SlimFit 3-in-1 as a booster','40 to 100 pounds'],
      ]}},
      'Weigh and measure your child before you book, and send Teresa the numbers. Check the label on the seat again before you drive.',
      {quote:'car-seat-size'}]},
    {heading:'Get the seat before your first drive',blocks:[
      {points:[
        'At your rental car: Families have met Teresa at the rental car agency for both the handoff and the return. Ask her about airport delivery and any added charge before you book.',
        'At your hotel or Airbnb: This works when you ride in from the airport without needing your own seat.',
        'At a family home: A grandparent can receive the seat and install it before they pick you up.']},
      'At the airport, the rental car center is behind the Red Garage. Our [guide to renting a car seat at AUS](/blog/car-seat-rental-austin-airport) covers the timing.',
      {quote:'evan'}]},
    {heading:'You install the seat',blocks:[
      'BabyQuip providers cannot install car seats. Teresa can share the manufacturer’s instructions.',
      {points:['Watch the manufacturer’s video before you fly.','Leave extra time at pickup so you can install the seat without rushing.',`Book a virtual check with a certified technician. BabyQuip lists [Tot Squad video sessions](${TOT_SQUAD}) at $30 when you book through BabyQuip.`]}]},
    {heading:'The Texas car seat law',blocks:[
      `Texas requires a child safety seat for children younger than 8, unless the child is taller than 4 feet 9 inches. [Read the law on the Texas DPS site](${DPS}).`]},
    {heading:'Traveling with two kids',blocks:[{packs:['car-seats-for-two','baby-toddler-basics']}]},
  ],
  faq:[
    {question:'How much is a car seat rental in Austin?',answer:'Backless boosters are $8 a day, and infant, convertible, and 3-in-1 seats run from $11 to $15 a day.',points:['With the three-day minimum, an $11 seat comes to $33 before delivery, taxes, and fees.']},
    {question:'Can a car seat be delivered to the Austin airport?',answer:'Ask Teresa before you book. BabyQuip providers can offer airport delivery, and it may cost extra.',points:['Send your airline, landing time, and rental car company.']},
    {question:'Can you install the car seat for me?',answer:'No, BabyQuip providers cannot install car seats.',points:[`BabyQuip lists [places to get installation help](${TOT_SQUAD}).`]},
    {question:'Can a car seat be delivered to my Airbnb?',answer:'Yes, enter the Airbnb address and your dates on BabyQuip to see the delivery fee.',points:['If you are driving a rental car from the airport, you need the seat before you get to the Airbnb.']},
  ],
  related:[['/blog/car-seat-rental-austin-airport','Renting a car seat when you fly into AUS'],['/stroller-rental-austin','Stroller rental in Austin'],['/crib-rental-austin','Crib rental in Austin']],
},
{
  slug:'crib-rental-austin', name:'Crib rental', photo:'fullsizecribwithlinens', category:'/cribs-sleep', cta:'See cribs on BabyQuip',
  title:'Crib Rental in Austin, TX | Cribs, Pack ’n Plays, and Bassinets',
  description:'Rent a full-size crib, Pack ’n Play, travel crib, or bassinet in Austin from $10 a day. Get delivery to your hotel, Airbnb, or family home, or pick it up.',
  h1:'Crib and bassinet rental in Austin',
  lede:'Rent a Pack ’n Play or bassinet for $10 a day, or a full-size crib with a mattress and sheets for $20 a day. Teresa delivers to hotels, Airbnbs, and family homes.',
  sections:[
    {heading:'Cribs and daily prices',blocks:[
      {items:['graco-pack-n-play-portable-playard-crib','portable-bassinett','guava-lotus-travel-crib','travelcrib','graco-pack-n-play-with-optional-bassinet','graco-pack-n-play-quick-connect-dlx-playard-includes-portable-seat-and-rapid-remove-fabrics-for-easy-cleaning-ellison-w-rapid-remove-fabrics-ellison','fullsizecribwithlinens']},
      'Rentals have a three-day minimum. BabyQuip adds delivery, taxes, and fees before you pay.']},
    {heading:'Which crib suits your stay',blocks:[
      {table:{head:['Your stay','Compare','Why'],rows:[
        ['Hotel room','Guava Lotus or BabyBjörn travel crib','They fold up when you need the floor space'],
        ['A week in an Airbnb','Full-size crib','It comes with a firm mattress, a mattress protector, and muslin sheets'],
        ['Visit with a newborn','Dream On Me bassinet','It takes little space beside the bed'],
        ['Baby and parents in one room','Pack ’n Play with a SlumberPod','The SlumberPod keeps the crib dark while your lights are on'],
      ]}},
      'Measure the space before you book, and check the age and weight limits on the listing.',
      {quote:'crib-zena'}]},
    {heading:'Crib delivery to a hotel or Airbnb',blocks:[
      {points:['Give Teresa the name on the booking and your check-in time.','Ask the front desk or your host who can let a delivery in before you arrive.','Mention stairs, gates, and elevators.','Ask Teresa about setup when you book, so she can plan the time.']},
      {quote:'grandson'},
      'Our [hotel and Airbnb crib guide](/blog/crib-rental-austin-hotels-airbnbs) has the questions to ask before you reserve.']},
    {heading:'Make the room easier to sleep in',blocks:[
      {items:['blackout-curtain','hatch-rest-sound-machine-night-light-and-time-to-rise','monitor','slumberpod-portable-privacy-pod','newton-baby-crib-mattress-upgrade']}]},
    {heading:'Sleep packages',blocks:[{packs:['sleeptightpackage','sleep-sound','share-the-room-sleep-package']}]},
  ],
  faq:[
    {question:'How much does it cost to rent a crib in Austin?',answer:'A Pack ’n Play is $10 a day, travel cribs are $12 a day, and a full-size crib is $20 a day.',points:['With the three-day minimum, that is $30, $36, or $60 before delivery, taxes, and fees.']},
    {question:'Do the cribs come with sheets?',answer:'The full-size crib comes with a mattress, a mattress protector, and organic muslin sheets.',points:['For playards and travel cribs, check the listing or ask Teresa.']},
    {question:'Can I rent a bassinet for a hotel stay?',answer:'Yes, the Dream On Me Traveler bassinet is $10 a day.',points:['Check that your baby is within the limits on the listing before you book.']},
    {question:'Can the crib be there when I check in?',answer:'Often, if the hotel or host can let Teresa in before you arrive.',points:['Confirm access with them first, then agree on a time with Teresa.']},
  ],
  related:[['/blog/crib-rental-austin-hotels-airbnbs','Renting a crib for a hotel, Airbnb, or family visit'],['/blog/best-austin-hotels-families-babies','Austin hotels for families with babies'],['/high-chair-rental-austin','High chair rental in Austin']],
},
{
  slug:'stroller-rental-austin', name:'Stroller rental', photo:'uppababy-cruz-stroller-not-available-for-same-day-orders', category:'/strollers', cta:'See strollers on BabyQuip',
  title:'Stroller Rental in Austin, TX | Umbrella, Jogging, and Double',
  description:'Rent an umbrella, full-size, or double jogging stroller in Austin from $5 a day. Compare models for downtown, the lake trail, and festivals.',
  h1:'Stroller rental in Austin',
  lede:'Rent an umbrella stroller for $5 a day, a full-size stroller from $14 a day, or a BOB double jogger for $20 a day.',
  sections:[
    {heading:'Strollers and daily prices',blocks:[
      {items:['urbini-umbrella-stroller','lightweightstroller','britax-b-agile','uppababy-cruz-stroller-not-available-for-same-day-orders','bobdoublejoggingstroller','graco-snugrider-elite-car-seat-carrier-stroller-only','graco-snugrider-elite-car-seat-travel-system','folding-wagon']},
      'Rentals have a three-day minimum. BabyQuip adds delivery, taxes, and fees before you pay.']},
    {heading:'Match the stroller to your plans',blocks:[
      {table:{head:['Your plans','Compare','Good to know'],rows:[
        ['Restaurants and rideshares','Urbini or Maclaren','Both fold small. The Maclaren reclines, and its listing gives a 20-pound minimum'],
        ['Long days on foot','UPPAbaby Cruz or Britax B-Agile','The Cruz has a large basket. Book it at least 48 hours ahead'],
        ['Running, or two kids','BOB Duallie','The front wheel locks for running. Check that it fits your car and doorways'],
        ['Baby in an infant car seat','Graco SnugRider frame','It holds Graco infant seats, so you can move a sleeping baby from the car'],
      ]}}]},
    {heading:'Where you will use it in Austin',blocks:[
      {points:[
        'The Butler Trail around Lady Bird Lake mixes packed gravel and boardwalk, so bigger wheels are more comfortable.',
        'Parts of [Zilker Botanical Garden](https://www.austintexas.gov/parks/locations/zilker-botanical-garden) have stone steps. Bring a light stroller you can lift.',
        'The [Zilker Eagle train](https://www.zilkertrain.org/plan-your-visit/) does not allow strollers on board.',
        '[ACL Fest](https://help.aclfestival.com/article/856-allowed-prohibited) allows strollers up to 31 by 52 inches and bans wagons, including stroller wagons.']}]},
    {heading:'Packages with a stroller',blocks:[{packs:['fly-in-light-package','grandmas-house-weekend-package']}]},
  ],
  faq:[
    {question:'How much does it cost to rent a stroller in Austin?',answer:'Strollers run from $5 a day for an umbrella model to $20 a day for a BOB double jogging stroller.',points:['With the three-day minimum, that is $15 to $60 before delivery, taxes, and fees.']},
    {question:'Can I rent a double stroller?',answer:'Yes, the BOB Revolution Flex Duallie seats two side by side for $20 a day.',points:['A matching rain cover is $3 a day.']},
    {question:'Can I pick up a stroller instead of paying for delivery?',answer:'Yes, choose Self-Pickup/Return on BabyQuip and there is no delivery charge.'},
  ],
  related:[['/blog/acl-festival-with-kids-parent-guide','ACL Fest with kids'],['/austin-guide','Austin family travel guide'],['/car-seat-rental-austin','Car seat rental in Austin']],
},
{
  slug:'high-chair-rental-austin', name:'High chair rental', photo:'chicco-zest-high-chair', category:'/mealtime-and-feeding', cta:'See high chairs on BabyQuip',
  title:'High Chair Rental in Austin, TX | $9 a Day, Delivery Available',
  description:'Rent a high chair in Austin from $9 a day, or a booster seat for $5. Compare folding, reclining, and Stokke Tripp Trapp chairs for an Airbnb or family home.',
  h1:'High chair rental in Austin',
  lede:'Rent a full-size high chair for $9 a day, a Stokke Tripp Trapp for $12 a day, or a booster seat for $5 a day.',
  sections:[
    {heading:'High chairs and daily prices',blocks:[
      {items:['fullsizehighchair','joovy-nook-nb-high-chair-reclinable-seat-compact-fold-swing-open-tray','chicco-zest-high-chair','ity-by-ingenuity-sun-valley-compact-folding-high-chair','stokke-adjustable-ergonomic-tripp-trapp-high-chair','boosterchair','montessori-weaning-table-and-chair-set']},
      'Rentals have a three-day minimum. BabyQuip adds delivery, taxes, and fees before you pay.']},
    {heading:'Pick a chair for the room',blocks:[
      {table:{head:['Where you are staying','Compare','Why'],rows:[
        ['Small kitchen','Joovy Nook or Ingenuity Sun Valley','Both fold between meals'],
        ['Baby who still needs to recline','Graco full-size chair or Joovy Nook','Both listings describe a reclining seat'],
        ['Toddler at the family table','Stokke Tripp Trapp','It pulls up to the table'],
        ['Restaurant meals and day trips','Fisher-Price booster','It belts onto a dining chair and has a removable tray'],
      ]}}]},
    {heading:'Before you book',blocks:[
      {points:['Ask your Airbnb host for a photo of the high chair, because listings often count a booster as a high chair.','Check that the dining chairs have a back and a flat seat if you want a booster.','Tell Teresa your child’s age so she can confirm the chair fits.']},
      {quote:'airbnb-crib'}]},
    {heading:'Packages with a high chair',blocks:[{packs:['eat-sleep-play','grandmas-house-weekend-package','baby-toddler-basics']}]},
  ],
  faq:[
    {question:'How much is it to rent a high chair in Austin?',answer:'Full-size high chairs are $9 a day, so a three-day rental is $27 before delivery, taxes, and fees.',points:['The Stokke Tripp Trapp is $12 a day, and a booster seat is $5 a day.']},
    {question:'Can I rent a high chair for a party?',answer:'Yes, and the three-day minimum still applies to a one-day party.',points:['Message Teresa if you need more than one chair.']},
    {question:'Can I add a high chair to a crib rental?',answer:'Yes, or compare the [Eat, Sleep, Play package](/packages), which has a full-size crib, a high chair, and toys for $40 a day.'},
  ],
  related:[['/blog/visiting-grandchildren-austin-home','Get your Austin home ready for grandchildren'],['/crib-rental-austin','Crib rental in Austin'],['/packages','Compare packages']],
},
];
export const landing = (slug: string) => LANDINGS.find(l => l.slug === slug);
