import { NEIGHBORHOODS } from '../data/neighborhoods';

import { BOOKING_URL } from '../data/content';
import { trackBookingClick } from '../utils/analytics';

export default function AustinGuide() {
  return (
    <>
      <section className="bg-sage-light py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-text mb-3">Austin Family Travel Guide</h1>
          <p className="text-text-light max-w-xl mx-auto">
            Everything you need to know about visiting Austin with babies and toddlers.
          </p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <article className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-text mb-4">
              What to arrange before you arrive
            </h2>
            <p className="text-text-light leading-relaxed mb-6">
              Start with the first drive, the first meal and the first night. Ask your host what is available, then arrange any gear you need before check-in.
              {' '}<a href="/blog/crib-rental-austin-hotels-airbnbs" className="under">Compare hotel and Airbnb crib options</a>.
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-text-light">
              <li><a className="under" href="/gear#carseats">Car seats</a> need to be available before your first ride. Arrange the handoff ahead of time and install the seat yourself.</li>
              <li><a className="under" href="/gear#cribs-sleep">Cribs and playards</a> come in different sizes. Check your room layout and the model details before you book.</li>
              <li><a className="under" href="/packages">Weekend packages</a> can cover meals, playtime and sleep for visiting grandchildren.</li>
            </ul>
            <h3 className="text-xl font-bold text-text mb-3">Explore delivery by neighborhood</h3>
            <div className="jump mb-8">{NEIGHBORHOODS.map(n=><a href={'/'+n.slug} key={n.slug}>{n.name}</a>)}</div>
            <h3 className="text-xl font-bold text-text mb-3">Austin Events: What to Know as a Parent</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-warm-gray rounded-lg p-4">
                <h4 className="font-semibold text-text">SXSW (March)</h4>
                <p className="text-text-light text-sm mt-1">
                  The city fills up. Book gear early -- we see a surge in crib and car seat rentals
                  during SXSW. Hotels charge premium rates, so Airbnbs are a smart move for families.
                </p>
              </div>
              <div className="bg-warm-gray rounded-lg p-4">
                <h4 className="font-semibold text-text">ACL Festival (October)</h4>
                <p className="text-text-light text-sm mt-1">
                  Two weekends in Zilker Park. If you are bringing the family, gear up with strollers
                  and sun protection. ACL has a kids area too.
                </p>
              </div>
              <div className="bg-warm-gray rounded-lg p-4">
                <h4 className="font-semibold text-text">Formula 1 / COTA (October)</h4>
                <p className="text-text-light text-sm mt-1">
                  The race is far south near the Circuit of the Americas. If you are staying
                  near COTA or in South Austin, we are right in the neighborhood.
                </p>
              </div>
              <div className="bg-warm-gray rounded-lg p-4">
                <h4 className="font-semibold text-text">UT Football (September - November)</h4>
                <p className="text-text-light text-sm mt-1">
                  Game weekends bring grandparents visiting grandkids. We rent a lot of cribs
                  and high chairs for these visits.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-text mb-3">Tips from a Local Mom</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-text-light">
              <li>Austin is HOT in summer (May through September). Pack light clothes and plan outdoor activities for mornings.</li>
              <li>Barton Springs Pool is amazing but the water is cold (68 degrees year-round). Great for toddlers to splash, but bring a warm towel.</li>
              <li>Most Austin restaurants are kid-friendly, especially places with patios. High chairs are hit or miss though -- rent one to be safe.</li>
              <li>The Thinkery (children's museum) is perfect for rainy days or when it is too hot outside.</li>
              <li>Check hours for the Zilker Botanical Garden before planning your visit.</li>
            </ul>
          </article>

          {/* CTA */}
          <div className="mt-10 bg-sage-light rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold mb-2">Planning Your Austin Trip?</h3>
            <p className="text-text-light mb-4">
              Check availability and delivery costs for your Austin address with Teresa A.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener"
              onClick={() => trackBookingClick('austin_guide_cta')}
              className="inline-block bg-coral hover:bg-coral-dark text-white font-semibold px-6 py-3 rounded-full no-underline transition-colors"
            >
              Book on BabyQuip
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
