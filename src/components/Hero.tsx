import { hero } from '@/data/content';

export default function Hero() {
  return (
    <section id="top" className="relative bg-cream">
      <div className="relative h-[70vh] min-h-[460px] w-full overflow-hidden">
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="h-full w-full object-cover"
        />
        {/* Soft cream gradient so the text stays readable over the photo. */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/70 to-cream/10" />

        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="max-w-xl">
              <h1 className="text-4xl text-forest sm:text-5xl md:text-6xl">
                {hero.headline}
              </h1>
              <p className="mt-4 text-lg text-forest/80 sm:text-xl">
                {hero.subhead}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-sage px-6 py-3 font-medium text-white shadow-sm transition-colors hover:bg-sage-dark"
                >
                  Request a Quote
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-forest/30 bg-white px-6 py-3 font-medium text-forest transition-colors hover:border-forest/60"
                >
                  See Our Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
