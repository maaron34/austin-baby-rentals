import {useEffect, useRef, useState} from 'react'
import {Search} from 'lucide-react'
import {CHECKED, MIN_DAYS, NEEDS, STATS, groups, packages, rentalCount, shopUrl, type Need} from '../data/catalog'
import {Book, BookBox, GearRow, More, Out, PackageCard, PackageCards, PageHead, Photo, Stars} from '../components/ui'

function normalize(s:string){
 return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/pack\s*(?:and|[’']?n|&)\s*play/g,'packplay').replace(/[^a-z0-9]/g,'')
}
const LANDING:Record<string,[string,string]>={
 'cribs-sleep':['/crib-rental-austin','Help choosing a crib'],
 strollers:['/stroller-rental-austin','Help choosing a stroller'],
 carseats:['/car-seat-rental-austin','Help choosing a car seat'],
 'mealtime-and-feeding':['/high-chair-rental-austin','Help choosing a high chair'],
}

const ICON:Partial<Record<Need,number>>={stay:3,sleep:0,play:4,safety:2}

function Rating(){
 return <a className="proof" href="/reviews"><Stars/><span><b>{STATS.rating}</b> from <u>{STATS.reviews} BabyQuip reviews</u></span></a>
}
function Days({days,setDays}:{days:number;setDays:(n:number)=>void}){
 return <label className="days">Length of stay <select value={days} onChange={e=>setDays(Number(e.target.value))}>{[3,4,5,6,7,10,14].map(n=><option key={n} value={n}>{n} days</option>)}</select></label>
}

export function Packages(){
 const [need,setNeed]=useState<Need|null>(null)
 const [days,setDays]=useState(MIN_DAYS)
 return <>
 <PageHead title="Baby gear packages in Austin" lede={'Compare '+packages.length+' packages for hotel stays, weekends with grandparents, and longer visits. Prices start at $7 a day.'}><Rating/></PageHead>
 <div className="wrap section" style={{paddingTop:28}}>
  <div className="controls">
   <div className="chips" role="group" aria-label="Filter packages">
    <button className="chip" aria-pressed={!need} onClick={()=>setNeed(null)}>All {packages.length}</button>
    {NEEDS.map(([key,name])=><button key={key} className="chip" aria-pressed={need===key} onClick={()=>setNeed(key)}>{name}</button>)}
   </div>
   <Days days={days} setDays={setDays}/>
  </div>
  <p className="small" style={{marginTop:16}}>Every package has a {MIN_DAYS}-day minimum. Prices were checked {CHECKED}. BabyQuip adds delivery, taxes, and fees before you pay.</p>
  {NEEDS.filter(([key])=>!need||need===key).map(([key,name])=><section key={key} style={{marginTop:38}}>
   <h2 className="iconed">{ICON[key]!==undefined&&<Photo index={ICON[key]}/>}{name}</h2>
   <div className="packs three" data-place={'packages_'+key}>{packages.filter(p=>p.need===key).map(p=><PackageCard key={p.slug} pack={p} days={days}/>)}</div>
  </section>)}
  <div style={{marginTop:44}}><BookBox place="packages_help" title="Need a different mix?" text="Message Teresa on BabyQuip and tell her your dates and your child’s age." label="Ask on BabyQuip"/></div>
  <p style={{marginTop:22}}><More href="/gear">Browse single items</More></p>
 </div></>
}

export default function Gear(){
 const [query,setQuery]=useState('')
 const [open,setOpen]=useState<string[]>([])
 const [current,setCurrent]=useState('')
 const rail=useRef<HTMLDivElement>(null)
 const term=normalize(query)
 const results=groups.map(g=>({...g,items:g.items.filter(([name])=>normalize(g.name+' '+name).includes(term))})).filter(g=>g.items.length)
 const bundles=term?packages.filter(p=>normalize('packages '+p.name+' '+p.details).includes(term)):[]
 const matches=results.reduce((n,g)=>n+g.items.length,bundles.length)

 // Keep the category bar in step with the section on screen.
 useEffect(()=>{
  const seen=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setCurrent(e.target.id)},{rootMargin:'-140px 0px -70% 0px'})
  document.querySelectorAll('.shelf[id]').forEach(el=>seen.observe(el))
  return ()=>seen.disconnect()
 },[term])
 useEffect(()=>{
  const bar=rail.current, chip=bar?.querySelector<HTMLElement>('[aria-current]')
  if(bar&&chip)bar.scrollTo({left:chip.offsetLeft-bar.clientWidth/2+chip.clientWidth/2})
 },[current])

 return <>
 <PageHead title="Austin baby gear rentals and prices" lede={'Browse '+rentalCount+' rentals with daily prices. Select any item to see photos and check your dates on BabyQuip.'}>
  <label className="find"><Search size={21} aria-hidden="true"/><input type="search" aria-label="Search rentals" placeholder="Search gear, brands, or packages" value={query} onChange={e=>setQuery(e.target.value)}/></label>
  <div role="status">{query&&<p style={{marginTop:12}}>{matches} {matches===1?'result':'results'} <button className="link solo" style={{marginLeft:8}} onClick={()=>setQuery('')}>Clear search</button></p>}</div>
  {!query&&<Rating/>}
 </PageHead>
 <nav className="rail" aria-label="Gear categories"><div className="wrap chips" ref={rail}>
  {results.map(g=><a key={g.path} className="chip" href={'#'+g.path} aria-current={current===g.path?'true':undefined}>{g.name}</a>)}
  <a className="chip" href="#packages" aria-current={current==='packages'?'true':undefined}>Packages</a>
 </div></nav>
 <div className="wrap catalog" style={{paddingBottom:64}}>
  <p className="small" style={{marginTop:22}}>Rentals have a {MIN_DAYS}-day minimum. Prices were checked {CHECKED}. BabyQuip adds delivery, taxes, and fees before you pay.</p>
  {!matches&&<section className="section"><h2>No match for “{query}”</h2><p style={{margin:'12px 0 20px'}}>Try a shorter name, or ask Teresa. She may have it or be able to get it.</p><Book>Ask on BabyQuip</Book></section>}
  {results.map(g=>{
   const all=!!term||open.includes(g.path)||g.items.length<=6
   return <section key={g.path} id={g.path} className="shelf" data-place={'gear_'+g.path}>
    <div className="head"><h2>{g.photo!==undefined&&<Photo index={g.photo}/>}{g.name}</h2>
     {LANDING[g.path]?<More href={LANDING[g.path][0]}>{LANDING[g.path][1]}</More>:<Out className="link solo" href={shopUrl('/'+g.path)}>See photos on BabyQuip</Out>}</div>
    {g.path==='carseats'&&<p className="callout">You install your rental car seat. BabyQuip providers can share instructions but cannot install seats.</p>}
    <ul className={all?'rows':'rows short'}>{g.items.map(i=><GearRow key={i[2]} item={i} sale={g.path==='for-purchase'}/>)}</ul>
    {!all&&<button className="chip more" onClick={()=>setOpen([...open,g.path])}>Show all {g.items.length}</button>}
   </section>
  })}
  <section id="packages" className="shelf">
   <div className="head"><h2>Packages</h2><More href="/packages">Compare all {packages.length}</More></div>
   {term?<div className="packs three" data-place="gear_search">{bundles.map(p=><PackageCard key={p.slug} pack={p}/>)}</div>:
   <PackageCards slugs={['eat-sleep-play','grandmas-house-weekend-package','fly-in-light-package']}/>}
  </section>
 </div></>
}
