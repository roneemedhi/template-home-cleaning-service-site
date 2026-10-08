import { ShieldCheck, Leaf, BadgeCheck, CalendarClock } from 'lucide-react';
import { trustPoints } from '@/data/content';

// Icons map 1:1 to the trust points in content.ts (in order).
const icons = [ShieldCheck, Leaf, BadgeCheck, CalendarClock];

export default function WhyChooseUs() {
  return (
    <section className="bg-sage/10 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-forest sm:text-4xl">Why choose us</h2>
          <p className="mt-4 text-forest/70">
            Thoughtful service you can count on, every single visit.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point, index) => {
            const Icon = icons[index] ?? ShieldCheck;
            return (
              <div key={point.title} className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg text-forest">{point.title}</h3>
                <p className="mt-2 text-sm text-forest/70">{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
