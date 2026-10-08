/**
 * SITE CONTENT
 * ------------
 * This is the single place to rebrand the whole site.
 * Change the company name, copy, services, trust points, reviews, and
 * contact details here — no need to touch any component code.
 */

export const company = {
  name: 'Clearwater Home Cleaning',
  tagline: 'Calm, reliable home cleaning for busy households.',
  phone: '(312) 555-0147',
  email: 'hello@clearwaterclean.com',
  // Business hours, shown in the contact section.
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 2:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  serviceAreaLabel: 'Greater Chicago & surrounding suburbs',
};

export const hero = {
  headline: 'Come home to clean.',
  subhead:
    'Thoughtful, eco-friendly cleaning that gives you back your weekends — and a home that feels brand new.',
  // Bright, tidy home interior from Unsplash. Swap the URL to change the hero.
  image:
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Bright, tidy living room with natural light and plants',
};

/**
 * SERVICES
 * Grouped into three categories. No prices anywhere — every home is quoted
 * individually. The `name` values here are reused in the contact form's
 * "Service Wanted" dropdown.
 */
export const serviceGroups = [
  {
    heading: 'Standard Cleaning',
    services: [
      { name: 'Recurring Clean', description: 'Weekly, bi-weekly, or monthly upkeep to keep every room fresh.' },
      { name: 'One-Time Refresh', description: 'A thorough top-to-bottom clean whenever you need a reset.' },
      { name: 'Kitchen & Bath Focus', description: 'Extra attention on the hardest-working rooms in the house.' },
    ],
  },
  {
    heading: 'Deep Cleaning',
    services: [
      { name: 'Whole-Home Deep Clean', description: 'Detailed scrubbing of baseboards, fixtures, and forgotten corners.' },
      { name: 'Spring / Seasonal Clean', description: 'A reset for the change of seasons, inside and out.' },
      { name: 'Post-Renovation Clean', description: 'Dust and debris removed after any home project.' },
    ],
  },
  {
    heading: 'Move-In / Move-Out',
    services: [
      { name: 'Move-Out Clean', description: 'Leave your old place spotless and ready for handover.' },
      { name: 'Move-In Clean', description: 'Start fresh in a home that has been cleaned corner to corner.' },
      { name: 'Rental Turnover', description: 'Fast, reliable turnovers between tenants and guests.' },
    ],
  },
];

export const quoteNote = {
  title: 'Contact us for a quote',
  body:
    'Every home is different, so every quote is tailored to your space, your schedule, and exactly what you need. Reach out and we will put together a price just for you.',
};

export const howItWorks = [
  { step: 1, title: 'Request a quote', description: 'Tell us about your home and what you need cleaned.' },
  { step: 2, title: 'We confirm a time', description: 'We send a tailored quote and schedule a time that works for you.' },
  { step: 3, title: 'Enjoy your clean home', description: 'Relax while our trusted team takes care of the rest.' },
];

export const trustPoints = [
  { title: 'Background-checked cleaners', description: 'Every team member is vetted and insured for your peace of mind.' },
  { title: 'Eco-friendly products', description: 'Safe for your family, your pets, and the planet.' },
  { title: 'Satisfaction guarantee', description: 'Not happy with a spot? We will come back and make it right.' },
  { title: 'Flexible scheduling', description: 'Weekly, monthly, or one-time — on the days that suit you.' },
];

export const reviews = [
  { quote: 'My home has never felt so fresh. The team is friendly, thorough, and always on time.', firstName: 'Maya', lastInitial: 'R.', suburb: 'Evanston' },
  { quote: 'Booking was easy and the deep clean exceeded every expectation. Highly recommend.', firstName: 'Daniel', lastInitial: 'K.', suburb: 'Oak Park' },
  { quote: 'They handled our move-out clean perfectly and we got our full deposit back.', firstName: 'Priya', lastInitial: 'S.', suburb: 'Naperville' },
];

/**
 * CONTACT FORM OPTIONS
 * Home size choices for the contact form dropdown.
 */
export const homeSizes = ['Apartment', '1–2 bedrooms', '3–4 bedrooms', '5+ bedrooms'];
