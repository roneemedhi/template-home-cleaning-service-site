import { serviceGroups, quoteNote } from '@/data/content';

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-forest sm:text-4xl">Our services</h2>
          <p className="mt-4 text-forest/70">
            A full menu of cleaning options, tailored to how you live. Mix and
            match whatever fits your home and your schedule.
          </p>
        </div>

        {/* Menu-style list grouped by category — no pricing cards. */}
        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {serviceGroups.map((group) => (
            <div key={group.heading}>
              <h3 className="border-b-2 border-sage pb-2 text-xl text-forest">
                {group.heading}
              </h3>
              <ul className="mt-5 space-y-5">
                {group.services.map((service) => (
                  <li key={service.name}>
                    <p className="font-medium text-forest">{service.name}</p>
                    <p className="mt-1 text-sm text-forest/70">
                      {service.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Highlighted "contact us for a quote" note directly beneath the menu. */}
        <div className="mt-14 rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-sage/20">
          <h3 className="text-2xl text-forest">{quoteNote.title}</h3>
          <p className="mx-auto mt-3 max-w-2xl text-forest/70">{quoteNote.body}</p>
          <a
            href="#contact"
            className="mt-6 inline-block rounded-full bg-sage px-6 py-3 font-medium text-white transition-colors hover:bg-sage-dark"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  );
}
