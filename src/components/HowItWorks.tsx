import { howItWorks } from '@/data/content';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-forest sm:text-4xl">How it works</h2>
          <p className="mt-4 text-forest/70">
            Getting a sparkling home takes just three simple steps.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {howItWorks.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-sage/15"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage font-serif text-xl text-white">
                {item.step}
              </span>
              <h3 className="mt-5 text-xl text-forest">{item.title}</h3>
              <p className="mt-2 text-sm text-forest/70">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
