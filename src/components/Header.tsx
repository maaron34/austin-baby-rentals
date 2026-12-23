import {useEffect, useRef, useState} from 'react'
import {useLocation} from 'react-router-dom'
import {CalendarCheck, Menu, X} from 'lucide-react'
import {shopUrl} from '../data/catalog'

const LINKS=[['/gear','Rent gear'],['/packages','Packages'],['/how-it-works','How it works'],['/reviews','Reviews'],['/austin-guide','Austin guide']]

export default function Header(){
 const [open,setOpen]=useState(false)
 const toggle=useRef<HTMLButtonElement>(null)
 const header=useRef<HTMLElement>(null)
 const {pathname}=useLocation()
 useEffect(()=>{
  if(!open) return
  header.current?.querySelector<HTMLElement>('#nav a')?.focus() // The links sit before the button in the page.
  function escape(e:KeyboardEvent){if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}
  function outside(e:Event){if(!header.current?.contains(e.target as Node))setOpen(false)}
  document.addEventListener('keydown',escape)
  document.addEventListener('pointerdown',outside)
  document.addEventListener('focusin',outside)
  return ()=>{
   document.removeEventListener('keydown',escape)
   document.removeEventListener('pointerdown',outside)
   document.removeEventListener('focusin',outside)
  }
 },[open])
 return <header ref={header} data-place="header"><div className="bar wrap">
  <a href="/" className="brand"><img src="/favicon.svg" width="44" height="44" alt=""/><span><b>Austin</b> Baby Rentals</span></a>
  <nav id="nav" aria-label="Main" className={open?'main open':'main'} onClick={()=>setOpen(false)}>
   {LINKS.map(([href,name])=><a key={href} href={href} aria-current={pathname.replace(/\/$/,'')===href?'page':undefined}>{name}</a>)}
  </nav>
  <div className="tools">
   <a className="cta" href={shopUrl()} target="_blank" rel="noopener"><CalendarCheck size={19} aria-hidden="true"/>Book Now<span className="sr"> on BabyQuip (opens in a new tab)</span></a>
   <button ref={toggle} className="menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>{open?<X size={26}/>:<Menu size={26}/>}</button>
  </div></div></header>
}
