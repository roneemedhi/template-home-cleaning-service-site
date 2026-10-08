# Clearwater Home Cleaning — Website Template

A clean, fully static website template for a residential house cleaning
company, built with **Vite + React + TypeScript + Tailwind CSS**. No database,
no backend, no accounts — just a fast single-page site you can rebrand in
minutes.

## Getting started

```bash
npm install
npm run dev      # start the local dev server
npm run build    # production build
```

## How to customize

Almost everything you'll want to change lives in two files.

### Text & content
Edit **`src/data/content.ts`**. From this one file you can change:
- Company name, tagline, phone, email, and hours
- Hero headline, subhead, and image
- The services menu (grouped under three headings)
- "Why choose us" trust points
- Customer reviews
- Contact form dropdown options

### Coverage area & map
Edit **`src/data/coverage.ts`**. Greater Chicago is only an example — replace:
- `mapCenter` / `mapZoom` — where the map opens
- `serviceAreaPolygon` — the shaded region (list of `[lat, lng]` points)
- `suburbs` — the map markers and the checklist beside the map

Tip: right-click any spot on [openstreetmap.org](https://www.openstreetmap.org)
to copy its coordinates.

### Colors
Edit the `colors` block in **`tailwind.config.js`**. Change the five brand
values (`cream`, `sage`, `sage-dark`, `forest`) in one place and the whole site
updates.

### Fonts
Fonts are loaded from Google Fonts in **`index.html`** and mapped in the
`fontFamily` block of **`tailwind.config.js`**. Swap the `<link>` tag and the
font names together to change typography.

### Images
Image URLs point to Unsplash. The hero image is set in `src/data/content.ts`
(`hero.image`). Replace any URL with your own.

## Connecting the contact form

The form is **front-end only** — it validates and shows a success message but
does not send anything anywhere. To receive real submissions, open
**`src/components/Contact.tsx`** and look for the `handleSubmit` function. A
`TODO` comment there shows how to POST the form to a service like
[Formspree](https://formspree.io) or [Netlify Forms](https://docs.netlify.com/forms/setup/).

## Tech notes

- The coverage map uses `react-leaflet` with free OpenStreetMap tiles — no API
  key or account required.
- Leaflet's CSS is imported at the top of `src/index.css`.
