import {BLOG_POSTS} from './blog'
import {NEIGHBORHOODS} from './neighborhoods'
import {LANDINGS} from './landing'

export const BASE_URL = 'https://austinbabyrentals.com'
export interface PageMeta {
 title:string; description:string; canonical:string; ogType?:string; updated?:string
}
const pages:Record<string,[string,string]> = {
 '/':['Baby Gear Rentals in Austin, TX | Cribs, Strollers, and Car Seats','Rent cribs, car seats, strollers, and high chairs in Austin from $5 a day. Teresa delivers to hotels, Airbnbs, and homes. Rated 5.0 on BabyQuip.'],
 '/gear':['Austin Baby Gear Rental Prices | Cribs, Strollers, and More','Compare daily prices for 140 baby gear rentals in Austin, including cribs, Pack ’n Plays, strollers, high chairs, toys, and car seats.'],
 '/packages':['Baby Gear Rental Packages in Austin | From $7 a Day','Compare 26 baby gear packages in Austin for hotels, Airbnbs, and grandparents’ homes. See what each one includes and what it costs for your stay.'],
 '/how-it-works':['How Baby Gear Rental Works in Austin | Delivery & FAQs','Reserve baby gear on BabyQuip for delivery to your Austin hotel, Airbnb, or home, or pick it up yourself. See costs, timing, and common questions.'],
 '/reviews':['Austin Baby Rentals Reviews | 5.0 on BabyQuip','Read reviews from families who rented cribs, car seats, and strollers from Teresa in Austin. Filter by hotels, Airbnbs, car seats, and more.'],
 '/austin-guide':['Austin With a Baby or Toddler | Family Travel Guide','Plan an Austin trip with a baby: what to arrange first, where to take a toddler, when to visit, and which areas suit families.'],
 '/blog':['Austin With Kids | Baby Gear & Family Travel Tips','Short, current guides for Austin trips with babies and toddlers: hotels, car seats, cribs, Lake Travis, SXSW, ACL Fest, and summer heat.']
}
export const PAGE_META:Record<string,PageMeta>={}
for(const [path,[title,description]] of Object.entries(pages)) PAGE_META[path]={title,description,canonical:BASE_URL+path}
for(const {slug,title,description} of [...LANDINGS,...NEIGHBORHOODS]) PAGE_META['/'+slug]={title,description,canonical:BASE_URL+'/'+slug}
for(const {slug,title,seoTitle,description,updated} of BLOG_POSTS) PAGE_META['/blog/'+slug]={title:seoTitle??title,description,updated,canonical:BASE_URL+'/blog/'+slug,ogType:'article'}
export const OG_DEFAULTS={siteName:'Austin Baby Rentals', image:BASE_URL+'/og-image.jpg',imageWidth:'1200',imageHeight:'630',type:'website',locale:'en_US'}
export function getPageMeta(path:string):PageMeta{
 return PAGE_META[path.replace(/\/+$/,'')||'/']??{title:'Page not found | Austin Baby Rentals',description:'Browse available baby gear rentals in Austin.',canonical:''}
}
