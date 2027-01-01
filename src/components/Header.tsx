import { useState } from 'react';
import { Menu, X, Leaf } from 'lucide-react';
import { company } from '@/data/content';
import { ThemeToggle } from './ThemeToggle';

// Anchor links shown in the header and footer. Each `href` points at a section id.
const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-sage/95 backdrop-blur shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2 text-white">
          <Leaf className="h-6 w-6" aria-hidden="true" />
          <span className="font-serif text-lg sm:text-xl">{company.name}</span>
        </a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/90 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-cream"
            >
              Request a Quote
            </a>
          </li>
        </ul>

        <ThemeToggle />

        {/* Mobile hamburger toggle */}
        <button
          type="button"
          className="text-white md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <ul className="space-y-1 bg-sage px-4 pb-4 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-lg px-3 py-2 text-white/90 transition-colors hover:bg-sage-dark hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="block rounded-full bg-white px-3 py-2 text-center font-medium text-forest"
              onClick={() => setMenuOpen(false)}
            >
              Request a Quote
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
