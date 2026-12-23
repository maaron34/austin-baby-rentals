export function trackBookingClick(source:string){
 if(typeof window.gtag!=='function')return
 const kind=source.startsWith('package_')||source.startsWith('featured_')?'package':
 source.startsWith('category_')?'category':source==='reviews_babyquip_cta'?'reviews':'shop'
 window.gtag('event','booking_click',{
  event_label:source, placement:source, destination_type:kind,
  page_path:location.pathname, provider_id:'1079',transport_type:'beacon'
 })
}
