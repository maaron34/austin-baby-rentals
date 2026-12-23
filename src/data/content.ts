// Quotes are copied word for word from Teresa's public BabyQuip reviews (checked December 23, 2026).
// "Customer" is how BabyQuip shows a renter who left no name. Never merge these with Google reviews.
export type Topic = 'hotel' | 'home' | 'carseat' | 'family' | 'toys' | 'repeat';
export interface Review { id: string; name: string; date?: string; topics: Topic[]; text: string; excerpt?: boolean }

export const TOPICS: [Topic, string][] = [
  ['hotel', 'Hotels and condos'],
  ['home', 'Airbnbs and homes'],
  ['carseat', 'Car seats'],
  ['family', 'Visiting family'],
  ['toys', 'Toys and play'],
  ['repeat', 'Repeat customers'],
];

export const REVIEWS: Review[] = [
  {id:'bassinet',name:'Customer',date:'February 2026',topics:['hotel'],excerpt:true,text:'The bassinet was clean, comfortable and easy to put together. Our baby slept like a dream and it made traveling with her for the first time so easy.'},
  {id:'stephen-again',name:'Stephen',date:'April 2026',topics:['repeat'],text:'This is our second time working with Teresa. Everything was perfect once again. The prices are reasonable, and the equipment is top notch and super clean. She was communicative and right on time for drop off and pick up. Not sure what we\'d do without her! Recommend 10000%'},
  {id:'rental-car-lot',name:'Customer',date:'November 2022',topics:['carseat','toys'],excerpt:true,text:'She met us right at our rental car pickup location for pickup and drop off. The car seats were super clean and one was even brand new. The toys we rented were perfectly age appropriate and my two kids loved them.'},
  {id:'condo',name:'Customer',date:'June 2026',topics:['hotel'],text:'Teresa was wonderful!!! High quality items for our baby and timely delivery at a very busy condo downtown. We also really appreciate her for accommodating our last minute order. Highly highly recommend!!!'},
  {id:'wedding',name:'Customer',date:'November 2023',topics:['home','family'],excerpt:true,text:'Teresa made it so easy, arriving before us to set up the pack-n-plays, etc. and returning before check out to pick up the items. It relieved a huge burden and I felt at ease knowing my kiddos had the comforts of home during our trip.'},
  {id:'shannon',name:'Shannon',date:'February 2026',topics:['family'],text:'My sister-in-law and kids were visiting this weekend and renting from Teresa made things so much easier. We had everything we needed for the kids. The convenience of her dropping off and picking up made the whole process seamless. Teresa\'s items were clean and in great shape.'},
  {id:'water-table',name:'Nicole',date:'May 2024',topics:['family','toys'],excerpt:true,text:'Teresa suggested the water table due to the high temps and it was a HIT! We used it everyday! Quick to respond to messages and flexible when I needed an extra day.'},
  {id:'erin',name:'Erin',date:'December 2025',topics:['carseat','repeat'],text:'This was our second time renting carseats from Teresa and it again made our travels so much easier! Teresa is so accommodating, friendly, responsive and the car seats were perfect for our two young kids! Thank you again!'},
  {id:'hotel-room',name:'Customer',date:'April 2026',topics:['hotel'],text:'Awesome service and very clean equipment. They even brought our order up to our hotel room. Highly recommend!'},
  {id:'crib-zena',name:'Zena',topics:['home'],excerpt:true,text:'The folding crib was exactly what I needed for my little one who does not sleep well in a pack and play. She was excellent with communication and flexible with delivery/pickup which was extremely helpful!'},
  {id:'airbnb-crib',name:'Customer',date:'March 2023',topics:['home'],excerpt:true,text:'She promptly delivered a crib, high chair, and bed rails to our AirBnB and managed the assembly. The items were good quality and clean. She picked them up right before we checked out on our last day as well.'},
  {id:'parker',name:'Parker',date:'April 2024',topics:['carseat','home'],excerpt:true,text:'I even made it extra complicated by having two different dropoff and pickup locations for the car seats (car rental company) and crib (rental house). Teresa handled everything so we didn’t have to worry.'},
  {id:'grandson',name:'James',date:'January 2020',topics:['hotel','family'],excerpt:true,text:'Teresa was very accommodating to our last minute search for a crib for our visiting grandson. The crib was delivered to the hotel and set up prior to check in.'},
  {id:'car-seat-size',name:'Customer',date:'November 2026',topics:['carseat'],text:'Teresa was great. She made sure I had everything I needed. When there was a concern about the size of the car seat for one of my kids, she went above and beyond to accommodate me.'},
  {id:'amanda',name:'Amanda',date:'December 2021',topics:['home','toys'],excerpt:true,text:'We rented a crib, pack n play, booster high chair seat, toys, books, double stroller and a potty chair for my potty training 2.5 yr old, which I added the stroller and potty seat after I made the original booking and Teresa responded super quick and got them added! Everything was set up in our Airbnb before we arrived!'},
  {id:'stephen-first',name:'Stephen',date:'February 2025',topics:['home'],excerpt:true,text:'This was our first time traveling with our baby. Teresa was awesome -- she was on time and all the equipment was clean and in excellent condition.'},
  {id:'chelsea',name:'Chelsea',date:'November 2025',topics:['carseat'],excerpt:true,text:'She was very communicative and arrived early to make sure we got our carseats quickly.'},
  {id:'two-stops',name:'Customer',date:'October 2026',topics:['home'],text:'Teresa was so easy to work with - we had to drop off at one location and have the pickup at another. She was totally accommodating for us! Highly recommend!!'},
  {id:'karina',name:'Karina',date:'November 2024',topics:['toys'],excerpt:true,text:'She was very communicative and accommodating, and the gear and toys were all top notch. My daughter was very entertained by the wide selection of toys!'},
  {id:'evan',name:'Evan',date:'March 2023',topics:['carseat'],text:'We had a great experience renting car seats with Teresa, after failing to get the rental car company to provide them. She met us at the rental agency, and the seats were as advertised, clean and safe.'},
  {id:'loren',name:'Loren',date:'April 2022',topics:['home'],excerpt:true,text:'We stayed at an airbnb and she made it easy with rentals sitting on the front porch when we arrived at our rental.'},
  {id:'tim',name:'Tim',date:'June 2021',topics:['family'],text:'Daughter, son in law and grandkids flew in for a visit and these items made it so easy for all of us. Teresa was very responsive which made it a great experience'},
  {id:'highchairs',name:'Customer',date:'May 2024',topics:['toys'],text:'Teresa was great! Super communicative, sent the BEST collection of toys, and clean, perfect bedding and highchairs. Absolutely would recommend!'},
  {id:'kristen',name:'Kristen',date:'September 2020',topics:['toys'],text:'Everything went great! Great service, loved all the toys, nice quality high chair, easy and quick to communicate with Teresa. All around great experience!'},
];
export function review(id: string): Review {
  const found = REVIEWS.find(r => r.id === id);
  if (!found) throw new Error('Unknown review ' + id);
  return found;
}

export const GOOGLE_PROFILE = 'https://share.google/ijzpheMxNTn68j52e';
export const PHONE = '(512) 761-7698';
export const PHONE_LINK = 'tel:+15127617698';
export const TRUST_PAGE = 'https://www.babyquip.com/trustandsafety';

export const HOW_IT_WORKS_STEPS = [
  {title:'Choose your gear and dates',description:'Enter your dates and full Austin address in Teresa’s BabyQuip shop. You see the delivery fee and total before you book.'},
  {title:'Get it delivered or pick it up',description:'Teresa brings it to your hotel, Airbnb, or family home. Local pickup has no delivery charge.'},
  {title:'Hand it back',description:'Teresa collects everything in your pickup window. If you picked it up, return it at the time you agreed on.'},
];

export interface FAQItem { question: string; answer: string; points?: string[] }
export const FAQ_ITEMS: FAQItem[] = [
  {question:'Can you deliver a crib to my Austin hotel or Airbnb?',answer:'Yes, Teresa delivers cribs to Austin hotels, Airbnbs, and family homes.',points:['Enter your full address and dates on BabyQuip to see the delivery fee.','At a hotel, ask the front desk how it handles deliveries before check-in.','At an Airbnb, tell Teresa which entrance and room to use.']},
  {question:'How much does it cost to rent baby gear in Austin?',answer:'A Pack ’n Play is $10 a day, a full-size crib is $20 a day, and a convertible car seat starts at $11 a day.',points:['Rentals have a three-day minimum.','Packages run from $7 to $65 a day.','Delivery, taxes, and fees are added on BabyQuip before you pay.']},
  {question:'Can I pick up the gear myself?',answer:'Yes, choose Self-Pickup/Return on BabyQuip and there is no delivery charge.',points:['You receive the exact pickup address after your reservation is confirmed.']},
  {question:'Can I rent gear for today?',answer:'Sometimes, so message Teresa on BabyQuip before you book a same-day rental.',points:['A few items, such as the UPPAbaby Cruz stroller, always need advance notice.']},
  {question:'Will Teresa install a rental car seat?',answer:'No, you install the seat yourself.',points:['BabyQuip providers can share the manufacturer’s instructions but cannot install car seats.','See [your options for installation help](/car-seat-rental-austin).']},
  {question:'Is the gear clean and insured?',answer:'Yes, BabyQuip sets cleaning standards for its providers and includes liability insurance with every rental.',points:['Quality Providers also pass a third-party background check.']},
];
