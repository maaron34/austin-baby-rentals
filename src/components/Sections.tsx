import type {Section} from '../data/blocks'
import {review} from '../data/content'
import {GearRows, PackageCards, Quote, Rich} from './ui'

export default function Sections({sections}:{sections:Section[]}){
 return <>{sections.map(s=><section key={s.heading} className="prose"><h2>{s.heading}</h2>{s.blocks.map((b,i)=>{
  if(typeof b==='string') return <p key={i}><Rich text={b}/></p>
  if('points' in b) return <ul key={i}>{b.points.map(p=><li key={p}><Rich text={p}/></li>)}</ul>
  if('items' in b) return <GearRows key={i} slugs={b.items}/>
  if('packs' in b) return <PackageCards key={i} slugs={b.packs}/>
  if('quote' in b) return <Quote key={i} review={review(b.quote)}/>
  if('note' in b) return <p key={i} className="callout"><Rich text={b.note}/></p>
  return <div key={i} className={'table'+(b.table.head.length===3?' stack':'')} tabIndex={0} role="region" aria-label={s.heading}><table><thead><tr>{b.table.head.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{b.table.rows.map(r=><tr key={r[0]}>{r.map((c,j)=>j?<td key={j} data-label={b.table.head[j]}><span><Rich text={c}/></span></td>:<th key={j} scope="row"><Rich text={c}/></th>)}</tr>)}</tbody></table></div>
 })}</section>)}</>
}
