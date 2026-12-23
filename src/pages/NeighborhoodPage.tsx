import { useParams, Link } from 'react-router-dom';
import { MapPin, CheckCircle } from 'lucide-react';
import { BOOKING_URL } from '../data/content';
import { getNeighborhoodBySlug } from '../data/neighborhoods';

import { trackBookingClick } from '../utils/analytics';

export default function NeighborhoodPage() {
  const { slug } = useParams<{ slug: string }>();
  const neighborhood = slug ? getNeighborhoodBySlug(slug) : undefined;

  if (!neighborhood) {
    return (
      <section className="py-20 px-4 text-center">
        <h1 className="text-3xl font-bold text-text mb-4">Page Not Found</h1>
        <p className="text-text-light mb-6">
          We couldn't find that neighborhood page.
        </p>
        <Link reloadDocument
          to="/austin-guide"
          className="text-coral font-semibold hover:text-coral-dark no-underline"
        >
          View our Austin Family Guide
        </Link>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-sage-light py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 text-sage-dark mb-3">
            <MapPin size={18} />
            <span className="text-sm font-medium">{neighborhood.name}, Austin TX</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-text mb-3">
            {neighborhood.heroHeading}
          </h1>
          <p className="text-text-light max-w-xl mx-auto">
            {neighborhood.heroSubheading}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <article className="prose prose-lg max-w-none">
            {neighborhood.content.map((paragraph, i) => (
              <p key={i} className="text-text-light leading-relaxed mb-6">
                {paragraph}
              </p>
            ))}
          </article>

          <a className="under" href="/gear">Compare gear and daily rates</a>
          <span> · </span><a className="under" href="/packages">See rental packages</a>
          {/* Highlights */}
          <div className="bg-warm-gray rounded-xl p-6 mt-8 mb-8">
            <h2 className="text-xl font-bold text-text mb-4">
              Why Families Love {neighborhood.name}
            </h2>
            <ul className="space-y-3">
              {neighborhood.highlights.map((highlight, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="text-sage-dark flex-shrink-0 mt-0.5"
                  />
                  <span className="text-text-light">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nearby Attractions */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-text mb-4">
              Nearby Attractions
            </h2>
            <div className="flex flex-wrap gap-2">
              {neighborhood.nearbyAttractions.map((attraction, i) => (
                <span
                  key={i}
                  className="bg-sage-light text-sage-dark text-sm px-3 py-1.5 rounded-full"
                >
                  {attraction}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-sage-light rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold mb-2">
              Need Baby Gear in {neighborhood.name}?
            </h3>
            <p className="text-text-light mb-4">
              We deliver cribs, car seats, strollers and more right to your door
              in {neighborhood.name}. Check your address and dates on BabyQuip.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener"
              onClick={() => trackBookingClick(`neighborhood_${neighborhood.slug}`)}
              className="inline-block bg-coral hover:bg-coral-dark text-white font-semibold px-6 py-3 rounded-full no-underline transition-colors"
            >
              Book on BabyQuip
            </a>
          </div>

          {/* Internal links */}
          <div className="mt-10 text-center">
            <Link reloadDocument
              to="/austin-guide"
              className="text-coral font-semibold hover:text-coral-dark no-underline"
            >
              Back to Austin Family Guide
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
