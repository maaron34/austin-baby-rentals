import {Route, Routes, useParams} from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import {Book, JsonLd, PageHead} from './components/ui'
import Home from './pages/Home'
import Gear, {Packages} from './pages/Gear'
import HowItWorks from './pages/HowItWorks'
import Reviews from './pages/Reviews'
import AustinGuide from './pages/AustinGuide'
import NeighborhoodPage from './pages/NeighborhoodPage'
import LandingPage from './pages/LandingPage'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import {SHOP} from './data/catalog'
import {getBlogPostBySlug} from './data/blog'
import {getNeighborhoodBySlug} from './data/neighborhoods'
import {landing} from './data/landing'
import {GOOGLE_PROFILE} from './data/content'
import {BASE_URL} from './data/seo'

// Ratings are left out on purpose: Google does not allow a business to mark up its own reviews.
const business={
 '@context':'https://schema.org','@graph':[
  {'@type':'Organization','@id':BASE_URL+'/#business',name:'Austin Baby Rentals',url:BASE_URL+'/',logo:BASE_URL+'/favicon.svg',image:BASE_URL+'/og-image.jpg',telephone:'+15127617698',areaServed:{'@type':'City',name:'Austin',containedInPlace:{'@type':'State',name:'Texas'}},sameAs:[SHOP,GOOGLE_PROFILE]},
  {'@type':'Service','@id':BASE_URL+'/#rentals',name:'Baby gear rental in Austin, Texas',serviceType:'Baby gear rental and delivery',provider:{'@id':BASE_URL+'/#business'},areaServed:{'@type':'City',name:'Austin'},url:BASE_URL+'/gear',
   hasOfferCatalog:{'@type':'OfferCatalog',name:'Baby gear rentals',url:BASE_URL+'/gear'}}]
}
function NotFound(){
 return <PageHead title="We can’t find that page" lede="It may have moved. Browse the gear, or go straight to Teresa’s BabyQuip shop."><div className="actions"><Book/><a className="link solo" href="/gear">See gear and prices</a></div></PageHead>
}
function Slug(){
 const {slug=''}=useParams()
 const page=landing(slug), place=getNeighborhoodBySlug(slug)
 return page?<LandingPage page={page}/>:place?<NeighborhoodPage place={place}/>:<NotFound/>
}
function Post(){
 const post=getBlogPostBySlug(useParams().slug??'')
 return post?<BlogPost post={post}/>:<NotFound/>
}
export default function App(){
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <Header/>
 <main id="main">
 <Routes>
 <Route path="/" element={<Home/>}/>
 <Route path="/gear" element={<Gear/>}/>
 <Route path="/packages" element={<Packages/>}/>
 <Route path="/how-it-works" element={<HowItWorks/>}/>
 <Route path="/reviews" element={<Reviews/>}/>
 <Route path="/austin-guide" element={<AustinGuide/>}/>
 <Route path="/blog" element={<Blog/>}/>
 <Route path="/blog/:slug" element={<Post/>}/>
 <Route path="/:slug" element={<Slug/>}/>
 <Route path="*" element={<NotFound/>}/>
 </Routes>
 </main><Footer/>
 <JsonLd data={business}/>
 </>
}
