import {Fragment, type ReactNode} from 'react'
import {CalendarCheck, ChevronRight, ExternalLink, Star} from 'lucide-react'
import {MIN_DAYS, bundle, itemUrl, money, rental, shopUrl, type Bundle, type Rental} from '../data/catalog'
import type {FAQItem, Review} from '../data/content'
import {BASE_URL} from '../data/seo'

export function Out({href,className,children,review}:{href:string;className?:string;children:ReactNode;review?:string}){
 return <a className={className} href={href} target="_blank" rel="noopener" data-review={review}>{children}<span className="sr"> (opens in a new tab)</span></a>
}
export function Book({path='',children='Book on BabyQuip'}:{path?:string;children?:ReactNode}){
 return <Out className="cta" href={shopUrl(path)}><CalendarCheck size={20} aria-hidden="true"/>{children}</Out>
}
export function Stars({size=18}:{size?:number}){
 return <span className="stars" role="img" aria-label="5 out of 5 stars">{[0,1,2,3,4].map(i=><Star key={i} size={size} fill="currentColor" aria-hidden="true"/>)}</span>
}
/** A picture from Teresa's own BabyQuip listing. Decorative, because the item's name is always beside it. */
export function Photo({slug,small=false,eager=false}:{slug:string;small?:boolean;eager?:boolean}){
 const size=small?136:400
 return <img className={small?'thumb':'obj'} src={'/photos/'+slug+(small?'-s':'')+'.webp'} alt="" width={size} height={size} loading={eager?undefined:'lazy'} decoding="async"/>
}
export function JsonLd({data}:{data:object}){
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>
}

/** Plain text with [label](url) links, so long-form copy can stay in the data files. */
export function Rich({text}:{text:string}){
 return <>{text.split(/(\[[^\]]+\]\([^)]+\))/).map((part,i)=>{
  const m=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
  if(!m) return <Fragment key={i}>{part}</Fragment>
  return m[2].startsWith('http')?<Out key={i} className="link" href={m[2]}>{m[1]}</Out>:<a key={i} className="link" href={m[2]}>{m[1]}</a>
 })}</>
}

export interface Crumb {name:string; path:string}
export function PageHead({title,lede,photo,crumbs,here,children}:{title:string;lede:string;photo?:string;crumbs?:Crumb[];here?:string;children?:ReactNode}){
 return <section className="page-head" data-place="page_header"><div className="wrap">
  <div className="copy">
   {crumbs&&<nav className="crumbs" aria-label="Breadcrumb">{[{name:'Home',path:'/'},...crumbs].map((c,i)=>i?<span key={c.path}><a href={c.path}>{c.name}</a></span>:<a key={c.path} href={c.path}>{c.name}</a>)}{here&&<span aria-current="page">{here}</span>}</nav>}
   <h1>{title}</h1><p className="lede">{lede}</p>{children}
  </div>
  {photo!==undefined&&<Photo slug={photo} eager/>}
 </div>
 {crumbs&&<JsonLd data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{name:'Home',path:'/'},...crumbs,{name:here??title,path:''}].map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,...(c.path?{item:BASE_URL+c.path}:{})}))}}/>}
 </section>
}

export function GearRow({item,sale=false}:{item:Rental;sale?:boolean}){
 const [name,price,slug,note]=item
 return <li className="row-item"><a className="row" href={itemUrl(slug)} target="_blank" rel="noopener"><Photo slug={slug} small/><span>{name}{note&&<small>{note}</small>}</span><b>{money(price)}{!sale&&<i> / day</i>}</b><ExternalLink size={17} aria-hidden="true"/><span className="sr">View on BabyQuip (opens in a new tab)</span></a></li>
}
export function GearRows({slugs}:{slugs:string[]}){
 return <ul className="rows plain" data-place="price_list">{slugs.map(s=><GearRow key={s} item={rental(s)}/>)}</ul>
}

export function PackageCard({pack,days=MIN_DAYS}:{pack:Bundle;days?:number}){
 return <a className="pack" href={itemUrl(pack.slug)} target="_blank" rel="noopener">
  <span className={'tile t'+(pack.price%6)+' n'+pack.photos.length}>{pack.photos.map((p,i)=><Photo key={i} slug={p}/>)}</span>
  <h3>{pack.name}</h3><p>{pack.details}</p>{pack.note&&<p className="note">{pack.note}</p>}
  <span className="price"><b>{money(pack.price)} a day</b><small>{money(pack.price*days)} for {days} days, before fees</small></span>
  <span className="go">See it on BabyQuip<span className="sr"> (opens in a new tab)</span></span>
 </a>
}
export function PackageCards({slugs}:{slugs:string[]}){
 return <div className={'packs'+(['',' one',' two',' three'][slugs.length]??'')} data-place="package_card">{slugs.map(s=><PackageCard key={s} pack={bundle(s)}/>)}</div>
}

export function Quote({review}:{review:Review}){
 return <figure className="quote"><Stars/><blockquote>“{review.excerpt&&!/^[A-Z]/.test(review.text)?'… ':''}{review.text}”</blockquote><figcaption><b>{review.name==='Customer'?'BabyQuip customer':review.name}</b>{review.date&&' · '+review.date}</figcaption></figure>
}

export function Faq({items}:{items:FAQItem[]}){
 return <>{items.map(f=><details key={f.question}><summary>{f.question}</summary><div><p><Rich text={f.answer}/></p>{f.points&&<ul className="ticks">{f.points.map(p=><li key={p}><Rich text={p}/></li>)}</ul>}</div></details>)}
 <JsonLd data={{'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:[f.answer,...(f.points??[])].join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1')}}))}}/></>
}

export function BookBox({title,text,place,path,label}:{title:string;text:string;place:string;path?:string;label?:string}){
 return <aside className="bookbox" data-place={place}><div><h2>{title}</h2><p>{text}</p></div><Book path={path}>{label??'Book on BabyQuip'}</Book></aside>
}
export function More({href,children}:{href:string;children:ReactNode}){
 return <a className="link solo" href={href}>{children}<ChevronRight size={16} aria-hidden="true" style={{display:'inline',verticalAlign:'-2px',marginLeft:2}}/></a>
}
