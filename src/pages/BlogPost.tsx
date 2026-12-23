import {BLOG_POSTS, type BlogPost as Post} from '../data/blog'
import {BASE_URL, OG_DEFAULTS} from '../data/seo'
import {BookBox, JsonLd, PageHead} from '../components/ui'
import Sections from '../components/Sections'

const day=(d:string)=>new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})

export default function BlogPost({post}:{post:Post}){
 const url=BASE_URL+'/blog/'+post.slug
 const at=BLOG_POSTS.indexOf(post)
 const next=[1,2,3].map(n=>BLOG_POSTS[(at+n)%BLOG_POSTS.length])
 const org={'@type':'Organization',name:'Austin Baby Rentals',url:BASE_URL+'/'}
 return <>
 <PageHead title={post.title} lede={post.description} crumbs={[{name:'Travel tips',path:'/blog'}]}/>
 <article className="wrap narrow section" style={{paddingTop:34}} data-place="article">
  <div className="prose"><p className="answer">{post.answer}</p><p className="small">Updated {day(post.updated)}</p></div>
  <Sections sections={post.sections}/>
  <div style={{marginTop:44}}><BookBox place="article_book" {...post.book}/></div>
 </article>
 <section className="section tint"><div className="wrap"><h2 style={{marginBottom:20}}>More Austin guides</h2><div className="guides">{next.map(p=><a key={p.slug} className="guide" href={'/blog/'+p.slug}><h3>{p.title}</h3><p>{p.description}</p></a>)}</div></div></section>
 <JsonLd data={{'@context':'https://schema.org','@type':'Article',headline:post.title,description:post.description,datePublished:post.date,dateModified:post.updated,image:OG_DEFAULTS.image,mainEntityOfPage:url,author:org,publisher:org}}/>
 </>
}
