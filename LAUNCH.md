# Austin Baby Rentals launch checklist

Review this change against the checkout used by the existing Netlify project. Preserve existing routes and any newer work. The redesign checkout is a local clone whose origin points to another local repository. Deploy from the canonical repository after importing the change.

## Confirm the release target

- Confirm the existing Netlify project serves austinbabyrentals.com, identify its Git provider, production branch and deploy behavior, and record the last known good deploy ID. Avoid creating a second site or changing DNS.
- Review the full diff from the original base 06428e91550abc41c555957f705c08c9f777487d. Use a clean feature branch or worktree in the canonical checkout. Never push to the local clone’s origin, force-push, discard edits or overwrite unrelated changes.
- Run npm ci, npm run build, npm run lint and npm test under Node 22. The test is an offline check of the built site. The static host must publish dist, with no blanket rewrite to index.html. Production analytics only loads on the apex domain and www.
- Generate a Netlify draft deploy from the tested dist directory. Record the preview URL. Run the browser checks below. Fix issues and repeat checks before releasing through the normal production workflow.

## User experience and design

- Inspect actual screenshots at 320, 375, 390, 768, 1024 and 1440 pixels. Check Safari on iPhone if available. Check sticky Book Now while scrolling and while the menu is open on every page. Confirm keyboard focus, Escape, 200 percent zoom, direct reload, reduced motion and anchor offsets. Watch for React hydration warnings, overflow, clipped hero imagery, text over faces, awkward wraps and layout shifts. Fix issues in the working branch.
- Confirm the shop opens to Teresa A. at https://www.babyquip.com/p/1079 on mobile and desktop. Manually check featured package links, dates and provider attribution. Do not place an order. If BabyQuip requires provider-specific referral links, use the authorized format. Do not add an inventory scraper.
- Test the /gear filters using Pack and Play, Nuna, Stokke and a no-match query. Test clear, /gear#carseats and the package estimate selector. Sleep Tight at $32/day should display $96 for three days before fees. Check four purchase-only items for missing daily units.
- The inventory snapshot is in src/data/catalog.ts. Update the checked date, package rates, counts in tests and any price examples in the FAQ and articles together. /packages includes the 26 listings in the shop’s Packages section. Some other sets are listed with toys or outdoor gear. Individual gear links lead to categories. The two generated photos illustrate categories and are not exact-model promises. Prefer permissioned photos from Teresa if available. Keep imagery lightweight.
- Recheck the phone shown on Teresa’s public Maps listing before launch. Validate https://share.google/ijzpheMxNTn68j52e in a signed-out browser. Keep Google feedback separate from the dated BabyQuip rating and never count a visit to Google as a submitted review. Muse already handles follow-up.
- Keep car seat installation with the renter. Remove any remaining unsupported claims about delivery timing, pricing, coverage, gear or availability. Check for outdated local attractions or festival policies in legacy articles. Preserve the existing Airbnb article URL. Link guides to specific useful gear pages and prices.

## Search and measurement

- Confirm all sitemap URLs serve route-specific HTML without JavaScript and there is one canonical per page. Check the final slash convention against Netlify redirects and align metadata and sitemap to the final URLs. A made-up path must return HTTP 404. Check social images, structured data, robots.txt and sitemap.xml. Test Lighthouse on mobile. Prioritize layout stability, image loading and button responsiveness. Avoid autoplay video and scroll effects that hurt usability.
- Confirm one GA4 page_view per actual page load and one booking_click per qualifying outbound click. Use a test spy on preview and check live DebugView or Realtime after release. Check header, hero, article CTA, catalog, package, neighborhood and footer. GA4 uses placement and destination_type. phone_click and review_source_click are separate. Keep booking_click as a lead, not a purchase. No guest information should be sent to Analytics.
- Review GA4's event-scoped custom definitions for placement, destination_type and review_source. Recommend missing configuration separately. Determine whether BabyQuip offers reservation attribution via approved referral links or reports. Do not claim completed order tracking without evidence. Keep Google profile, account settings and Muse unchanged during deployment.
- After publishing, verify the production domain, homepage, gear, packages, reviews, main article, sitemap and 404. Confirm the production commit and deploy ID and provide the preview, production and rollback references. Report gaps and any fixes made.
