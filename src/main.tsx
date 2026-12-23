import {createRoot,hydrateRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import './index.css'
import App from './App'
import SEO from './components/SEO'
import {startClickTracking} from './utils/analytics'

// Every URL is its own document. Production metadata comes from prerender.tsx.
const root=document.getElementById('root')!
const page=<BrowserRouter>{import.meta.env.DEV&&<SEO/>}<App/></BrowserRouter>
if(root.hasChildNodes()) hydrateRoot(root,page)
else createRoot(root).render(page)
startClickTracking()
