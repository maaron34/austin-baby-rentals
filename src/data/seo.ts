import {BLOG_POSTS} from './blog'
import {NEIGHBORHOODS} from './neighborhoods'

export const BASE_URL = 'https://austinbabyrentals.com'
export interface PageMeta {
 title:string; description:string; canonical:string; ogType?:string
}
const pages:Record<string,[string,string]> = {
 '/':['Baby Gear Rentals in Austin, TX | Cribs, Strollers & Car Seats','Rent baby gear in Austin from Teresa A. on BabyQuip. Get cribs, car seats, high chairs and toys delivered to hotels, Airbnbs and homes, or choose local pickup.'],
 '/gear':['Austin Baby Gear Rental Prices | Cribs, Strollers & More','Compare daily rental prices for full-size cribs, Pack ’n Plays, strollers, high chairs, toys and car seats in Austin. Search by item or brand.'],
 '/packages':['Baby Gear Rental Packages in Austin | Austin Baby Rentals','Compare daily rates for Sleep Tight, Eat, Sleep, Play, Grandma’s House Weekend and other Austin baby gear packages. Reserve with Teresa A. on BabyQuip.'],
 '/how-it-works':['Austin Baby Gear Delivery, Pickup & Rental FAQs','Find out how to reserve baby equipment in Austin, arrange hotel or Airbnb delivery, pick up locally and return your rental through BabyQuip.'],
 '/reviews':['Austin Baby Rentals Reviews | Teresa A. on BabyQuip','Read what families say about renting cribs, bassinets and other baby equipment from Teresa A. for hotels and family visits in Austin, Texas.'],
 '/austin-guide':['Austin Family Travel Guide | Visiting With a Baby or Toddler','Plan a stay in Austin with a baby. Find neighborhood delivery tips, a packing list, hotel check-in questions and gear for visiting grandchildren.'],
 '/blog':['Austin With Kids | Baby Gear & Family Travel Tips','Practical guides for Austin trips with babies and toddlers, from choosing a crib and packing to visiting family and attending festivals.']
}
export const PAGE_META:Record<string,PageMeta>={}
for(const [path,[title,description]] of Object.entries(pages)) PAGE_META[path]={title,description,canonical:BASE_URL+path}
for(const {slug,title,description} of NEIGHBORHOODS) PAGE_META['/'+slug]={title,description,canonical:BASE_URL+'/'+slug}
for(const {slug,title,description} of BLOG_POSTS) PAGE_META['/blog/'+slug]={title,description,canonical:BASE_URL+'/blog/'+slug,ogType:'article'}
export const OG_DEFAULTS={siteName:'Austin Baby Rentals', image:BASE_URL+'/og-image.jpg',imageWidth:'1200',imageHeight:'630',type:'website',locale:'en_US'}
export function getPageMeta(path:string):PageMeta{
 return PAGE_META[path.replace(/\/+$/,'')||'/']??{title:'Page not found | Austin Baby Rentals',description:'Browse available baby gear rentals in Austin.',canonical:''}
}
