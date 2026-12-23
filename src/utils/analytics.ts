import {SHOP,packages} from '../data/catalog'

export interface TrackedClick { event: string; params: Record<string,string> }

/**
 * Works out which GA4 event a link click should send, or null for ordinary internal links.
 * booking_click means "left for Teresa's BabyQuip shop". It is never a completed reservation.
 */
export function classifyClick(href: string, placement: string, review?: string): TrackedClick | null {
 if (href.startsWith('tel:')) return {event:'phone_click',params:{placement}}
 if (review) return {event:'review_source_click',params:{placement,review_source:review}}
 if (href !== SHOP && !href.startsWith(SHOP+'/') && !href.startsWith(SHOP+'?')) return null
 const path = href.slice(SHOP.length).split('?')[0].replace(/^\//,'')
 const slug = path.startsWith('items/') ? path.slice(6) : ''
 const params: Record<string,string> = {
  placement, provider_id:'1079',
  destination_type: slug ? (packages.some(p=>p.slug===slug) ? 'package' : 'item') : path ? 'category' : 'shop',
 }
 if (slug || path) params.destination_id = (slug || path).slice(0,100)
 params.event_label = [placement,params.destination_id].filter(Boolean).join('_').slice(0,100)
 return {event:'booking_click',params}
}

// One listener for the whole page, so a new link can never be left untracked or counted twice.
export function startClickTracking() {
 const onClick = (e: MouseEvent) => {
  if (e.type === 'auxclick' && e.button !== 1) return
  const link = (e.target as Element | null)?.closest?.('a[href]')
  if (!link) return
  const place = link.closest('[data-place]')?.getAttribute('data-place') ?? 'content'
  const hit = classifyClick(link.getAttribute('href')!, place, link.getAttribute('data-review') ?? undefined)
  if (hit) window.gtag?.('event', hit.event, {...hit.params, page_path: location.pathname, transport_type:'beacon'})
 }
 document.addEventListener('click', onClick)
 document.addEventListener('auxclick', onClick)
}
