import { Quote } from 'lucide-react';
import { reviews } from '@/data/content';

export default function Reviews() {
  return (
    <section id="reviews" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-forest sm:text-4xl">What our clients say</h2>
          <p className="mt-4 text-forest/70">
            Real words from homeowners across our service area.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={`${review.firstName}-${review.suburb}`}
              className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-sage/15"
            >
              <Quote className="h-8 w-8 text-sage" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-forest/80">
                "{review.quote}"
              </blockquote>
              <figcaption className="mt-6 font-medium text-forest">
                {review.firstName} {review.lastInitial}
                <span className="block text-sm font-normal text-forest/60">
                  {review.suburb}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
