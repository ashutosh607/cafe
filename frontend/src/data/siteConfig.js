/**
 * Centralized editable configuration for Slowhour Café.
 * Update branding, contact details, hours, map destination, and social links here.
 */
export const siteConfig = {
  name: 'Slowhour Café',
  tagline: 'Good coffee. Comforting bites. Good company.',
  description:
    'A cosy neighbourhood café serving freshly brewed coffee, soothing teas, comforting sandwiches, burgers, and warm bakery treats.',

  hero: {
    eyebrow: 'SLOWHOUR CAFÉ',
    headingLine1: 'Your Everyday',
    headingLine2: 'Coffee Escape',
    subtitle: 'Good coffee, comforting bites, and moments worth slowing down for.',
    ctaLabel: 'Explore Our Menu',
    ctaTo: '/menu',
  },

  storyPreview: {
    eyebrow: 'OUR STORY',
    heading: 'More Than Just Coffee',
    body: 'A cosy little corner for your morning coffee, afternoon cravings, and everything in between. Come for the coffee, stay for the comfort.',
    ctaLabel: 'Discover Our Story',
    ctaTo: '/about',
  },

  atmosphere: {
    eyebrow: 'THE CAFÉ ATMOSPHERE',
    heading: 'Your Favourite Little Corner',
    body: "Whether you're catching up with friends, taking a coffee break, or simply enjoying some time to yourself, there's always a place for you here.",
    ctaLabel: 'Visit Our Café',
    ctaTo: '/contact',
  },

  contact: {
    eyebrow: 'VISIT US',
    heading: 'Come Say Hello',
    intro:
      "We'd love to welcome you at Slowhour Café. Drop by for a cup of coffee, a quick bite, or a relaxed catch-up.",
    // Placeholder neighbourhood address — edit before publishing
    addressLines: [
      'Shop No. 4, Maple Square,',
      'Riverside Road, Neighbourhood District',
      'Pin — 400058 (Placeholder Address)',
    ],
    hours: [
      'Mon – Fri : 8:00 AM – 10:00 PM',
      'Sat – Sun : 9:00 AM – 11:00 PM',
    ],
    phone: '+91 98765 43210',
    email: 'hello@slowhourcafe.in',
    // Configure your verified Google Maps URL or search query here
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Slowhour+Cafe',
    mapLabel: 'Slowhour Café — Neighbourhood Map Placeholder',
  },

  socialLinks: [
    { label: 'Instagram', href: 'https://instagram.com', key: 'instagram' },
    { label: 'Facebook', href: 'https://facebook.com', key: 'facebook' },
    { label: 'YouTube', href: 'https://youtube.com', key: 'youtube' },
  ],

  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Our Menu', to: '/menu' },
    { label: 'Our Story', to: '/about' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Contact', to: '/contact' },
  ],
}
