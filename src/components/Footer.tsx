import { Leaf } from 'lucide-react';
import { company } from '@/data/content';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <Leaf className="h-6 w-6" aria-hidden="true" />
              <span className="font-serif text-xl">{company.name}</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-cream/70">{company.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-serif text-lg">Explore</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-cream/70 transition-colors hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-serif text-lg">Service area</h2>
            <p className="mt-3 text-sm text-cream/70">{company.serviceAreaLabel}</p>
            <p className="mt-4 text-sm text-cream/70">{company.phone}</p>
            <p className="text-sm text-cream/70">{company.email}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/15 pt-6 text-center text-sm text-cream/60">
          &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
