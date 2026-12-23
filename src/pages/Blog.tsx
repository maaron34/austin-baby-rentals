import {BLOG_POSTS} from '../data/blog'
import {PageHead} from '../components/ui'

export default function Blog(){
 return <>
 <PageHead title="Austin travel tips for families" lede="Short guides for visiting Austin with a baby or toddler, with prices and current details."/>
 <div className="wrap section"><div className="guides">{BLOG_POSTS.map(p=><a key={p.slug} className="guide" href={'/blog/'+p.slug}><h2>{p.title}</h2><p>{p.description}</p></a>)}</div></div>
 </>
}
