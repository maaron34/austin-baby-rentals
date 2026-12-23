import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { SHOP } from '../data/catalog';
import { trackBookingClick } from '../utils/analytics';

export default function Header() {
 const [open,setOpen] = useState(false);
 const toggle = useRef<HTMLButtonElement>(null);
 const header = useRef<HTMLElement>(null);
 useEffect(()=>{
  if (!open) return;
  function escape(e: KeyboardEvent) {
   if(e.key==='Escape'){ setOpen(false); toggle.current?.focus(); }
  }
  function outside(e:Event){if(!header.current?.contains(e.target as Node))setOpen(false)}
  document.addEventListener('keydown',escape);
  document.addEventListener('pointerdown',outside);
  document.addEventListener('focusin',outside);
  return ()=>{
   document.removeEventListener('keydown',escape);
   document.removeEventListener('pointerdown',outside);
   document.removeEventListener('focusin',outside);
  }
 },[open]);
 return <header ref={header}>
 <div className="bar wrap">
 <a href="/" className="brand"><img src="/favicon.svg" width="46" height="46" alt=""/><span><b>Austin</b> Baby Rentals</span></a>
 <nav id="nav" aria-label="Main navigation" className={open?'open':''} onClick={()=>setOpen(false)}>
 <a href="/gear">Rent gear</a><a href="/packages">Packages</a>
 <a href="/how-it-works">How it works</a><a href="/reviews">Reviews</a><a href="/austin-guide">Austin guide</a>
 </nav>
 <div className="tools">
 <a className="cta" href={SHOP} target="_blank" rel="noopener" aria-label="Book now on BabyQuip" onClick={()=>trackBookingClick('header')}><CalendarCheck size={20}/>Book Now</a>
 <button ref={toggle} className="menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>{open?<X size={26}/>:<Menu size={26}/>}</button>
 </div></div></header>
}
