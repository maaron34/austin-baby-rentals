import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Gear from './pages/Gear'
import HowItWorks from './pages/HowItWorks'
import Reviews from './pages/Reviews'
import AustinGuide from './pages/AustinGuide'
import NeighborhoodPage from './pages/NeighborhoodPage'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import {SHOP} from './data/catalog'
import {BASE_URL} from './data/seo'

const service = {
 '@context':'https://schema.org','@type':'Service','@id':BASE_URL+'/#rentals',
 name:'Austin Baby Rentals',serviceType:'Baby gear rental and delivery',
 provider:{'@type':'Person',name:'Teresa A.',url:SHOP,telephone:'+15127617698'},
 areaServed:{'@type':'City',name:'Austin',containedInPlace:{'@type':'State',name:'Texas'}},
 url:BASE_URL+'/',image:BASE_URL+'/og-image.jpg',
 hasOfferCatalog:{'@type':'OfferCatalog',name:'Baby gear rentals',url:BASE_URL+'/gear'}
}

export default function App(){
 return <>
 <Header/>
 <main>
 <Routes>
 <Route path="/" element={<Home/>}/>
 <Route path="/gear" element={<Gear/>}/>
 <Route path="/packages" element={<Gear bundlesOnly/>}/>
 <Route path="/how-it-works" element={<HowItWorks/>}/>
 <Route path="/reviews" element={<Reviews/>}/>
 <Route path="/austin-guide" element={<AustinGuide/>}/>
 <Route path="/blog" element={<Blog/>}/>
 <Route path="/blog/:slug" element={<BlogPost/>}/>
 <Route path="/:slug" element={<NeighborhoodPage/>}/>
 <Route path="*" element={<section className="section wrap"><h1>Page not found</h1><a href="/gear" className="under">Browse baby gear</a></section>}/>
 </Routes>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(service)}}/>
 </main><Footer/>
 </>
}
