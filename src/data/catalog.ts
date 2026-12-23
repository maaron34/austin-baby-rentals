// Manually checked against Teresa's public shop. These are display prices, not date availability.
export const SHOP = 'https://www.babyquip.com/p/1079';
// babyquip.com/teresa594, Teresa's own BabyQuip link, redirects to her shop with exactly these
// tags. Keeping them on every link tells BabyQuip the visit came from its provider.
const PROVIDER_TAGS = 'utm_source=QP&utm_medium=redirect&utm_campaign=directaccess';
export const shopUrl = (path = '') => SHOP + path + '?' + PROVIDER_TAGS;
export const itemUrl = (slug: string) => shopUrl('/items/' + slug);
// Every rental listing in the shop showed "(3-day min)" when all 140 were checked.
export const MIN_DAYS = 3;
export const CHECKED = 'December 23, 2026';
export const STATS = { rating: '5.0', reviews: 78, reservations: 539 };

export type Rental = [name: string, price: number, slug: string, note?: string];
export type Section = { name: string; path: string; items: Rental[]; photo?: string };
export const groups: Section[] = [
{ name: 'Cribs & sleep', path: 'cribs-sleep', photo: 'fullsizecribwithlinens', items: [
['Dream On Me Quinn folding full-size crib',20,'fullsizecribwithlinens'],
['Graco Pack ’n Play portable playard',10,'graco-pack-n-play-portable-playard-crib'],
['Dream On Me Traveler bassinet',10,'portable-bassinett'],
['Guava Lotus travel crib',12,'guava-lotus-travel-crib'],
['BabyBjörn Travel Crib Light',12,'travelcrib'],
['Graco Pack ’n Play Quick Connect DLX',14,'graco-pack-n-play-quick-connect-dlx-playard-includes-portable-seat-and-rapid-remove-fabrics-for-easy-cleaning-ellison-w-rapid-remove-fabrics-ellison'],
['Graco Pack ’n Play with optional bassinet',12,'graco-pack-n-play-with-optional-bassinet'],
['Newton crib mattress upgrade',10,'newton-baby-crib-mattress-upgrade'],
['SlumberPod privacy pod',13,'slumberpod-portable-privacy-pod'],
['SlumberPod with fan',13,'slumberpod-with-fan'],
['SlumberPod fan',3,'slumberpod-fan'],
['Hiccapop inflatable toddler bed',7,'hiccapop-inflatable-toddler-travel-bed-with-safety-bumpers'],
['Regalo My Cot toddler bed',6,'portablebed'],
['Foam bed bumpers, pair',8,'toddler-foam-bed-bumper-2-pack'],
['Toddler bed rail',6,'bedrail'],
['Blackout curtain',5,'blackout-curtain'],
['Dohm sound machine',5,'dohm-sound-machine'],
['Marpac Dohm Original noise machine',5,'yogasleep-dohm-classic'],
['Hatch Rest sound machine and night light',5,'hatch-rest-sound-machine-night-light-and-time-to-rise'],
['MyBaby SoundSpa Lullaby',5,'soundmachine'],
['Humidifier',4,'humidifier'],
['Lasko box fan',3,'lasko-box-fan'],
['VTech audio baby monitor',3,'vtech-dm221-audio-baby-monitor'],
['VTech 2.8-inch video baby monitor',7,'monitor']
]},
{ name: 'Strollers & wagons', path:'strollers', photo: 'uppababy-cruz-stroller-not-available-for-same-day-orders', items:[
['BOB Revolution Flex 3.0 Duallie double jogging stroller',20,'bobdoublejoggingstroller'],
['UPPAbaby Cruz stroller',15,'uppababy-cruz-stroller-not-available-for-same-day-orders','Book at least 48 hours ahead'],
['Britax B-Agile stroller',14,'britax-b-agile'],
['Maclaren Mark II Style Set stroller',6,'lightweightstroller'],
['Urbini umbrella stroller',5,'urbini-umbrella-stroller'],
['Graco SnugRider Elite stroller frame only',8,'graco-snugrider-elite-car-seat-carrier-stroller-only'],
['Wagon',10,'folding-wagon'],
['Stroller fan',2,'stroller-fan'],
['BOB Duallie rain cover',3,'bob-duallie-rain-cover']
]},
{ name:'Car seats',path:'carseats',photo: 'graco-extend2fit-convertible-car-seat',items:[
['Graco SnugRide SnugFit 35 Elite infant car seat',11,'graco-snugride-snugfit-35-elite-infant-car-seat'],
['Nuna RAVA convertible car seat',15,'nuna-rava-convertible-car-seat'],
['Graco Extend2Fit convertible car seat',12,'graco-extend2fit-convertible-car-seat'],
['Graco SlimFit 3-in-1 car seat',11,'graco-slimfit-3-in-1-car-seat'],
['Graco TriRide 3-in-1 car seat',12,'graco-triride-3-in-1-car-seat'],
['Graco TurboBooster 2.0 highback booster',11,'graco-turbobooster-20-highback-booster-car-seat-declan'],
['Graco TurboBooster LX backless booster with Affix',8,'graco-turbobooster-lx-backless-booster-with-affix-latch'],
['Graco backless TurboBooster',8,'graco-backless-turbo-booster-car-seat'],
['Graco SnugRider Elite travel system',15,'graco-snugrider-elite-car-seat-travel-system'],
['Headrest mirror',1.5,'headrest-mirror']
]},
{ name:'High chairs & feeding',path:'mealtime-and-feeding',photo: 'chicco-zest-high-chair',items:[
['Joovy Nook NB high chair',9,'joovy-nook-nb-high-chair-reclinable-seat-compact-fold-swing-open-tray'],
['Stokke Tripp Trapp high chair',12,'stokke-adjustable-ergonomic-tripp-trapp-high-chair'],
['Skip Hop 4-in-1 high chair',9,'chicco-zest-high-chair'],
['Graco Swift Fold high chair',9,'fullsizehighchair'],
['Ingenuity Sun Valley folding high chair',9,'ity-by-ingenuity-sun-valley-compact-folding-high-chair'],
['Montessori weaning table and chair set',10,'montessori-weaning-table-and-chair-set'],
['Fisher-Price Healthy Care booster seat',5,'boosterchair'],
['Baby Brezza Formula Pro Advanced dispenser',8,'baby-brezza-formula-formula-dispenser-pro-advanced-formula'],
['Bottle warmer',5,'bottle-warmer'],
['Instant Pot',5,'instant-pot']
]},
{ name:'Toys, books, and games',path:'toys-books-and-games',photo: 'magna-tiles',items:[
['Montessori toy bin by age',12,'montessori-toy-bin-choose-your-age-group'],
['Baby toys for ages 0–1',8,'babytoys'],
['Toys',15,'toypackage'],
['Books',5,'bookpackage'],
['LEGO DUPLO Classic brick box',4,'lego-duplo-classic-brick-box'],
['Magna-Tiles',7,'magna-tiles'],
['B. Wooden Bee ride-on',5,'b-wooden-bee-ride-on'],
['Hape Little Red Rider ride-on',5,'hape-ride-on'],
['B. Zany Zoo activity cube',5,'b-zany-zoo-wooden-activity-cube'],
['Fat Brain Toys Air Toobz',10,'fat-brain-toys-air-toobz'],
['Gonge River',3,'gonge-river-set-of-6-assorted-1398-x-453-x-177-63-x-335-x-177'],
['Gonge Hilltops',5,'gonge-hilltops'],
['Kinderfeets balance board',5,'kinderfeets-waldorf-original-wooden-balance-board'],
['Pikler triangle climbing set and ramp',12,'pikler-triangle-climbing-set-with-ramp'],
['Board Game Package',6,'board-game-package'],
['ALEX Jr. Busy Table',6,'alex-jr-sound-and-play-busy-table'],
['Hot Wheels City Robo T-Rex Ultimate Garage',8,'hot-wheels-city-robo-t-rex-ultimate-garage-multi-level-multi-play-mode'],
['The Nugget',15,'the-nugget'],
['So Fresh and So Clean Package',12,'so-fresh-and-so-clean-package']
]},
{ name:'Outdoor play', path:'beach-and-outdoor',photo: 'step2-rain-showers-splash-pond-water-table-kids-water-play-table-with-13-pc-accessory-set-without-umbrella-playset',items:[
['Step2 Rain Showers Splash Pond water table',8,'step2-rain-showers-splash-pond-water-table-kids-water-play-table-with-13-pc-accessory-set-without-umbrella-playset'],
['Water Toy Package',5,'water-toy-package'],
['Outside toys',5,'outsidetoys'],
['Beach towels, set of four',3,'beach-towels-set-of-4'],
['Columbia outdoor picnic mat',4,'columbia-outdoor-picnic-mat'],
['Pop-up shade shelter',8,'pop-up-shade-shelter'],
['Outdoor chairs, pair',4,'outdoor-chairs-set-of-2'],
['RTIC 65-quart cooler',10,'rtic-65-qt-hard-cooler'],
['Step2 Up & Down roller coaster',10,'step2-up-and-down-roller-coaster-racing-green-not-available-for-same-day-orders','Not available same day'],
['Hiccapop PlayPod',12,'regalo-portable-play-yard-not-available-for-same-day-next-day-orders','Not available same or next day'],
['Baby Tula adjustable carrier',8,'baby-tula-adjustable-newborn-to-toddler-carrier'],
['Yoga mat',2,'yoga-mat'],
['Hand weights',3,'hand-weights']
]},
{ name:'Bath & diapering',path:'bath-diapering-essentials',items:[
['Bath toys',5,'bathtoypkg'],
['Wipe warmer',2,'wipe-warmer'],
['Foot stool',2,'footstool'],
['Bamboo baby bath towels, pair',2,'2-bamboo-baby-bath-towels'],
['Skip Hop changing pad',3,'skip-hop-baby-changing-pad'],
['Potty seat',3,'potty-seat'],
['Playtex Diaper Genie',4,'playtex-diaper-genie'],
['Angelcare bath support',4,'angelcare-baby-bath-support'],
['Skip Hop baby bath tub',4,'bathtub'],
['BabyBjörn potty chair',4,'pottychair'],
['Diaper changing station',6,'diaper-changing-station']
]},
{ name:'Baby activity gear',path:'baby-activity-gear',items:[
['BabyBjörn bouncer',8,'babybjorn-bouncer'],
['Baby Delight Alpine Deluxe bouncer',6,'baby-delight-alpine-deluxe-portable-bouncer'],
['Fisher-Price Jonathan Adler sensory gym',5,'playmat'],
['The Play Gym by Lovevery',6,'the-play-gym-by-lovevery','Not available same day'],
['Skip Hop Explore & More Jumpscape',8,'skip-hop-explore-and-more-jumpscape'],
['Skip Hop activity center',8,'skip-hop-baby-activity-center'],
['Graco Slim Spaces compact swing',8,'graco-slim-spaces-compact-baby-swing']
]},
{ name:'Gates & play spaces',path:'comfort-safety',items:[
['Baby Delight Go With Me mesh gate',4,'baby-delight-go-with-me-portable-mesh-baby-gate-span-36-60-expandable-folding-gate-pressure-mounted-charcoal-tweed-60-inch-pack-of-1'],
['Regalo Easy Fit adjustable gate',4,'regalo-easy-fit-adjustable-baby-gate'],
['Evenflo Versatile Play Space',8,'play-space']
]},
{ name:'Pet gear',path:'pet-gear',items:[['30-inch pet crate',6,'pet-crate']] },
{ name:'Household & extras',path:'miscellaneous',items:[
['Yoga blocks, pair',3,'gaiam-essentials-yoga-block-set-of-2'],
['TriggerPoint foam roller',3,'triggerpoint-foam-roller'],
['Cosori 1.7 L electric kettle',4,'cosori-17l-electric-kettle'],
['Garment steamer',5,'garment-steamer'],
['Vitamix A3300 blender',6,'vitamix-a3300-ascent-series-smart-blender-professional-grade-64-oz-low-profile-container-black-black-blender'],
['Tiny Land foam climbing blocks',12,'soft-foam-climbing-blocks'],
['JBL Xtreme 4 speaker',15,'jbl-xtreme-4-bluetooth-speaker']
]},
{ name:'For purchase',path:'for-purchase',items:[
['Diapers and wipes, small pack',25,'diapers-and-wipes-small-pack'],
['Diapers and wipes, large pack',45,'diapers-and-wipes-large-pack'],
['Case of water',12,'case-of-water'],
['Amazon delivery',0,'amazon-delivery']
]}
];

export type Need = 'stay' | 'sleep' | 'newborn' | 'play' | 'safety' | 'grownup';
export const NEEDS: [Need, string][] = [
 ['stay','For the whole stay'],['sleep','Sleep'],['newborn','Newborns'],['play','Play'],['safety','Car seats & childproofing'],['grownup','For the grown-ups']
];
export type Bundle = {need:Need; note?:string; name:string; price:number; slug:string; details:string; photos:string[]};
export const packages: Bundle[] = [
{name:'Eat, Sleep, Play',price:40,slug:'eat-sleep-play',photos:['fullsizecribwithlinens','joovy-nook-nb-high-chair-reclinable-seat-compact-fold-swing-open-tray','toypackage'],need:'stay',details:'A full-size crib with linens, a high chair, and a bin of toys chosen for your child’s age.'},
{name:'Sleep Tight',price:32,slug:'sleeptightpackage',photos:['fullsizecribwithlinens','humidifier','monitor'],need:'sleep',details:'A full-size crib with linens, a sound machine, a humidifier, and a baby monitor.'},
{name:'Austin Backyard Package',price:28,slug:'austin-backyard-package',photos:['step2-rain-showers-splash-pond-water-table-kids-water-play-table-with-13-pc-accessory-set-without-umbrella-playset','beach-towels-set-of-4','rtic-65-qt-hard-cooler'],need:'play',details:'A water table, toys, four beach towels, a picnic mat, and a cooler.'},
{name:'Grandma’s House Weekend Package',price:26,slug:'grandmas-house-weekend-package',photos:['graco-pack-n-play-portable-playard-crib','joovy-nook-nb-high-chair-reclinable-seat-compact-fold-swing-open-tray','lightweightstroller'],need:'stay',details:'A Pack ’n Play, a high chair, a lightweight Maclaren stroller, and books.'},
{name:'Car Seats for Two',price:22,slug:'car-seats-for-two',photos:['graco-slimfit-3-in-1-car-seat','graco-slimfit-3-in-1-car-seat'],need:'safety',details:'Two convertible car seats. You install both seats.'},
{name:'Full Sized Crib + Newton Upgrade',price:28,slug:'full-sized-crib-newton-upgrade',photos:['fullsizecribwithlinens','newton-baby-crib-mattress-upgrade'],need:'sleep',details:'A full-size Dream On Me crib with a Newton mattress and muslin sheets.'},
{name:'Sleep Sound',price:28,slug:'sleep-sound',photos:['fullsizecribwithlinens','blackout-curtain','hatch-rest-sound-machine-night-light-and-time-to-rise'],need:'sleep',details:'A portable folding crib, blackout curtains, and your choice of sound machine.'},
{name:'SlumberPod + Graco Pack n Play',price:22,slug:'slumberpod-graco-pack-n-play',photos:['slumberpod-portable-privacy-pod','graco-pack-n-play-portable-playard-crib'],need:'sleep',details:'A SlumberPod and a Graco Pack ’n Play with linens. For healthy, full-term babies 4 months and older.'},
{name:'Sleep Light',price:14,slug:'sleep-light-package',photos:['graco-pack-n-play-portable-playard-crib','yogasleep-dohm-classic','monitor'],need:'sleep',details:'A Pack ’n Play, a sound machine, and a monitor.'},
{name:'Keep It Exciting',price:22,slug:'keepitexciting',photos:['toypackage','bookpackage','hape-ride-on'],need:'play',details:'A tub of toys, 10 books, and a ride-on toy, chosen for your child’s age.'},
{name:'The Essentials',price:42,slug:'baby-toddler-basics',photos:['fullsizecribwithlinens','fullsizehighchair','graco-slimfit-3-in-1-car-seat'],need:'stay',details:'A full-size crib, a high chair, a single stroller, and a convertible car seat. You install the seat.'},
{name:'SlumberPod + Toddler Air Mattress',price:16,slug:'slumberpod-toddler-air-mattress',photos:['slumberpod-portable-privacy-pod','hiccapop-inflatable-toddler-travel-bed-with-safety-bumpers'],need:'sleep',details:'A SlumberPod and a toddler air mattress with a fitted sheet.'},
{name:'Gonge Hilltops and River',price:7,slug:'gonge-hilltops-and-river',photos:['gonge-hilltops','gonge-river-set-of-6-assorted-1398-x-453-x-177-63-x-335-x-177'],need:'play',details:'Stepping stones and hilltops for balance play. For ages 2 and up.'},
{name:'Double the Fun Package',price:65,slug:'double-the-fun-package',photos:['fullsizecribwithlinens','fullsizecribwithlinens','toypackage'],need:'stay',details:'Two full-size cribs, two high chairs, and toys for two.',note:'Check your dates first. This package was out of stock on December 23, 2026.'},
{name:'Share-the-Room Sleep Package',price:32,slug:'share-the-room-sleep-package',photos:['slumberpod-portable-privacy-pod','graco-pack-n-play-portable-playard-crib','monitor'],need:'sleep',details:'A SlumberPod, a Pack ’n Play, a Hatch Rest sound machine, and a video monitor.'},
{name:'Babyproof the Rental Package',price:23,slug:'babyproof-the-rental-package',photos:['baby-delight-go-with-me-portable-mesh-baby-gate-span-36-60-expandable-folding-gate-pressure-mounted-charcoal-tweed-60-inch-pack-of-1','regalo-portable-play-yard-not-available-for-same-day-next-day-orders','toddler-foam-bed-bumper-2-pack'],need:'safety',details:'Two baby gates, a PlayPod play yard, and foam bed bumpers.'},
{name:'Quiet Morning Big Kid Package',price:20,slug:'quiet-morning-big-kid-package',photos:['board-game-package','lego-duplo-classic-brick-box','magna-tiles'],need:'play',details:'Books, board games, DUPLO bricks, and Magna-Tiles. For ages 3 to 6.'},
{name:'Fly-In Light Package',price:21,slug:'fly-in-light-package',photos:['guava-lotus-travel-crib','lightweightstroller','hatch-rest-sound-machine-night-light-and-time-to-rise'],need:'stay',details:'A Guava Lotus travel crib, a lightweight Maclaren stroller, and a Hatch Rest sound machine.'},
{name:'Potty Training Away From Home Package',price:15,slug:'potty-training-away-from-home-package',photos:['pottychair','potty-seat','footstool'],need:'safety',details:'A potty chair, a travel potty seat, a foot stool, and foam bed bumpers.'},
{name:'Airbnb Kitchen and Morning Reset Package',price:18,slug:'airbnb-kitchen-and-morning-reset-package',photos:['instant-pot','vitamix-a3300-ascent-series-smart-blender-professional-grade-64-oz-low-profile-container-black-black-blender','cosori-17l-electric-kettle'],need:'grownup',details:'An Instant Pot, a Vitamix blender, an electric kettle, a yoga mat, and yoga blocks.'},
{name:'Newborn Visit Package',price:30,slug:'newborn-visit-package',photos:['portable-bassinett','babybjorn-bouncer','the-play-gym-by-lovevery'],need:'newborn',details:'A bassinet, a BabyBjörn bouncer, a play gym, a changing station, and a bath support.'},
{name:'Morning Movement Package',price:8,slug:'morning-movement-package',photos:['yoga-mat','gaiam-essentials-yoga-block-set-of-2','hand-weights'],need:'grownup',details:'A yoga mat, two yoga blocks, and a pair of hand weights.'},
{name:'Newborn Lite Package',price:21,slug:'newborn-lite-package',photos:['portable-bassinett','babybjorn-bouncer','hatch-rest-sound-machine-night-light-and-time-to-rise'],need:'newborn',details:'A portable bassinet, a bouncer, and a sound machine.'},
{name:'Indoor Energy Burn Package',price:20,slug:'indoor-energy-burn-package',photos:['pikler-triangle-climbing-set-with-ramp','soft-foam-climbing-blocks'],need:'play',details:'A Pikler climbing triangle with a ramp and soft foam climbing blocks.'},
{name:'Bath & Bedtime Package',price:14,slug:'bath-and-bedtime-package',photos:['angelcare-baby-bath-support','2-bamboo-baby-bath-towels','hatch-rest-sound-machine-night-light-and-time-to-rise'],need:'newborn',details:'A bath support, bamboo towels, a Hatch Rest sound machine, and a humidifier.'},
{name:'Wedding Getting-Ready Package',price:31,slug:'wedding-getting-ready-package',photos:['garment-steamer','jbl-xtreme-4-bluetooth-speaker'],need:'grownup',details:'A garment rack, a steamer, a full-length mirror, and a JBL speaker.'}
];

export const rentalCount = packages.length + groups.filter(g=>g.path!=='for-purchase').reduce((sum,g)=>sum+g.items.length,0);

const everyItem = new Map(groups.flatMap(g => g.items).map(i => [i[2], i]));
export function rental(slug: string): Rental {
 const found = everyItem.get(slug);
 if (!found) throw new Error('Unknown rental ' + slug);
 return found;
}
export function bundle(slug: string): Bundle {
 const found = packages.find(p => p.slug === slug);
 if (!found) throw new Error('Unknown package ' + slug);
 return found;
}
export const money = (n: number) => '$' + n.toFixed(n % 1 ? 2 : 0);
