// Manually checked against Teresa's public shop. These are display prices, not date availability.
export const SHOP = 'https://www.babyquip.com/p/1079';
export const CHECKED = 'December 23, 2026';
export const STATS = { rating: '5.0', reviews: 78, reservations: 539 };

export type Rental = [name: string, price: number];
export type Section = { name: string; path: string; items: Rental[]; photo?: number };
export const groups: Section[] = [
{ name: 'Cribs & sleep', path: 'cribs-sleep', photo: 0, items: [
['Dream On Me Quinn folding full-size crib',20],
['Graco Pack ’n Play portable playard',10],
['Dream On Me Traveler bassinet',10],
['Guava Lotus travel crib',12],
['BabyBjörn Travel Crib Light',12],
['Graco Pack ’n Play Quick Connect DLX',14],
['Graco Pack ’n Play with optional bassinet',12],
['Newton crib mattress upgrade',10],
['SlumberPod privacy pod',13],
['SlumberPod with fan',13],
['SlumberPod fan',3],
['Hiccapop inflatable toddler bed',7],
['Regalo My Cot toddler bed',6],
['Foam bed bumpers, pair',8],
['Toddler bed rail',6],
['Blackout curtain',5],
['Dohm sound machine',5],
['Marpac Dohm Original noise machine',5],
['Hatch Rest sound machine and night light',5],
['MyBaby SoundSpa Lullaby',5],
['Humidifier',4],
['Lasko box fan',3],
['VTech audio baby monitor',3],
['VTech 2.8-inch video baby monitor',7]
]},
{ name: 'Strollers & wagons', path:'strollers', photo:1, items:[
['BOB Revolution Flex 3.0 Duallie double jogging stroller',20],
['UPPAbaby Cruz stroller',15],
['Britax B-Agile stroller',14],
['Maclaren Mark II Style Set stroller',6],
['Urbini umbrella stroller',5],
['Graco SnugRider Elite stroller frame only',8],
['Wagon',10],
['Stroller fan',2],
['BOB Duallie rain cover',3]
]},
{ name:'Car seats',path:'carseats',photo:2,items:[
['Graco SnugRide SnugFit 35 Elite infant car seat',11],
['Nuna RAVA convertible car seat',15],
['Graco Extend2Fit convertible car seat',12],
['Graco SlimFit 3-in-1 car seat',11],
['Graco TriRide 3-in-1 car seat',12],
['Graco TurboBooster 2.0 highback booster',11],
['Graco TurboBooster LX backless booster with Affix',8],
['Graco backless TurboBooster',8],
['Graco SnugRider Elite travel system',15],
['Headrest mirror',1.5]
]},
{ name:'High chairs & feeding',path:'mealtime-and-feeding',photo:3,items:[
['Joovy Nook NB high chair',9],
['Stokke Tripp Trapp high chair',12],
['Skip Hop 4-in-1 high chair',9],
['Graco Swift Fold high chair',9],
['Ingenuity Sun Valley folding high chair',9],
['Montessori weaning table and chair set',10],
['Fisher-Price Healthy Care booster seat',5],
['Baby Brezza Formula Pro Advanced dispenser',8],
['Bottle warmer',5],
['Instant Pot',5]
]},
{ name:'Toys, books & games',path:'toys-books-and-games',photo:4,items:[
['Montessori toy bin by age',12],
['Baby toys for ages 0–1',8],
['Toys',15],
['Books',5],
['LEGO DUPLO Classic brick box',4],
['Magna-Tiles',7],
['B. Wooden Bee ride-on',5],
['Hape Little Red Rider ride-on',5],
['B. Zany Zoo activity cube',5],
['Fat Brain Toys Air Toobz',10],
['Gonge River',3],
['Gonge Hilltops',5],
['Kinderfeets balance board',5],
['Pikler triangle climbing set and ramp',12],
['Board Game Package',6],
['ALEX Jr. Busy Table',6],
['Hot Wheels City Robo T-Rex Ultimate Garage',8],
['The Nugget',15],
['So Fresh and So Clean Package',12]
]},
{ name:'Outdoor play', path:'beach-and-outdoor',photo:5,items:[
['Step2 Rain Showers Splash Pond water table',8],
['Water Toy Package',5],
['Outside toys',5],
['Beach towels, set of four',3],
['Columbia outdoor picnic mat',4],
['Pop-up shade shelter',8],
['Outdoor chairs, pair',4],
['RTIC 65-quart cooler',10],
['Step2 Up & Down roller coaster',10],
['Hiccapop PlayPod',12],
['Baby Tula adjustable carrier',8],
['Yoga mat',2],
['Hand weights',3]
]},
{ name:'Bath & diapering',path:'bath-diapering-essentials',items:[
['Bath toys',5],
['Wipe warmer',2],
['Foot stool',2],
['Bamboo baby bath towels, pair',2],
['Skip Hop changing pad',3],
['Potty seat',3],
['Playtex Diaper Genie',4],
['Angelcare bath support',4],
['Skip Hop baby bath tub',4],
['BabyBjörn potty chair',4],
['Diaper changing station',6]
]},
{ name:'Baby activity gear',path:'baby-activity-gear',items:[
['BabyBjörn bouncer',8],
['Baby Delight Alpine Deluxe bouncer',6],
['Fisher-Price Jonathan Adler sensory gym',5],
['The Play Gym by Lovevery',6],
['Skip Hop Explore & More Jumpscape',8],
['Skip Hop activity center',8],
['Graco Slim Spaces compact swing',8]
]},
{ name:'Gates & play spaces',path:'comfort-safety',items:[
['Baby Delight Go With Me mesh gate',4],
['Regalo Easy Fit adjustable gate',4],
['Evenflo Versatile Play Space',8]
]},
{ name:'Pet gear',path:'pet-gear',items:[['30-inch pet crate',6]] },
{ name:'Household & extras',path:'miscellaneous',items:[
['Yoga blocks, pair',3],
['TriggerPoint foam roller',3],
['Cosori 1.7 L electric kettle',4],
['Garment steamer',5],
['Vitamix A3300 blender',6],
['Tiny Land foam climbing blocks',12],
['JBL Xtreme 4 speaker',15]
]},
{ name:'For purchase',path:'for-purchase',items:[
['Diapers and wipes, small pack',25],
['Diapers and wipes, large pack',45],
['Case of water',12],
['Amazon delivery',0]
]}
];

export type Bundle = {name:string; price:number; slug:string; details?:string; photos?:number[]};
export const packages: Bundle[] = [
{name:'Eat, Sleep, Play',price:40,slug:'eat-sleep-play',photos:[0,3,4],details:'A full-size crib with linens, a high chair and a bin of toys chosen for your child’s age.'},
{name:'Sleep Tight',price:32,slug:'sleeptightpackage',photos:[0],details:'A full-size crib with linens, a sound machine, a humidifier and a baby monitor.'},
{name:'Austin Backyard Package',price:28,slug:'austin-backyard-package',photos:[5],details:'A water table, toys, four beach towels, a picnic mat and a cooler for an afternoon outside.'},
{name:'Grandma’s House Weekend Package',price:26,slug:'grandmas-house-weekend-package',photos:[1,4],details:'A Pack ’n Play, high chair, lightweight Maclaren stroller and books for story time.'},
{name:'Car Seats for Two',price:22,slug:'car-seats-for-two',photos:[2,2],details:'Two convertible car seats. Tell Teresa which way each child faces. You install both seats.'},
{name:'Full Sized Crib + Newton Upgrade',price:28,slug:'full-sized-crib-newton-upgrade'},
{name:'Sleep Sound',price:28,slug:'sleep-sound'},
{name:'SlumberPod + Graco Pack n Play',price:22,slug:'slumberpod-graco-pack-n-play'},
{name:'Sleep Light',price:14,slug:'sleep-light-package'},
{name:'Keep It Exciting',price:22,slug:'keepitexciting'},
{name:'The Essentials',price:42,slug:'baby-toddler-basics'},
{name:'SlumberPod + Toddler Air Mattress',price:16,slug:'slumberpod-toddler-air-mattress'},
{name:'Gonge Hilltops and River',price:7,slug:'gonge-hilltops-and-river'},
{name:'Double the Fun Package',price:65,slug:'double-the-fun-package'},
{name:'Share-the-Room Sleep Package',price:32,slug:'share-the-room-sleep-package'},
{name:'Babyproof the Rental Package',price:23,slug:'babyproof-the-rental-package'},
{name:'Quiet Morning Big Kid Package',price:20,slug:'quiet-morning-big-kid-package'},
{name:'Fly-In Light Package',price:21,slug:'fly-in-light-package'},
{name:'Potty Training Away From Home Package',price:15,slug:'potty-training-away-from-home-package'},
{name:'Airbnb Kitchen and Morning Reset Package',price:18,slug:'airbnb-kitchen-and-morning-reset-package'},
{name:'Newborn Visit Package',price:30,slug:'newborn-visit-package'},
{name:'Morning Movement Package',price:8,slug:'morning-movement-package'},
{name:'Newborn Lite Package',price:21,slug:'newborn-lite-package'},
{name:'Indoor Energy Burn Package',price:20,slug:'indoor-energy-burn-package'},
{name:'Bath & Bedtime Package',price:14,slug:'bath-and-bedtime-package'},
{name:'Wedding Getting-Ready Package',price:31,slug:'wedding-getting-ready-package'}
];

export const rentalCount = packages.length + groups.filter(g=>g.path!=='for-purchase').reduce((sum,g)=>sum+g.items.length,0);
