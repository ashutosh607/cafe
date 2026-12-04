/**
 * Centralized business & SEO metadata for Slowhour Café.
 * Used by JSON-LD CafeOrCoffeeShop structured data and SeoHead.
 */
export const business = {
  name: 'Slowhour Café',
  tagline: 'Good coffee. Comforting bites. Good company.',
  description:
    'A cosy neighbourhood café serving freshly brewed coffee, soothing teas, comforting sandwiches, burgers, and warm bakery treats.',
  url: 'https://slowhourcafe.in',
  ogImage: '/images/cafe-atmosphere.webp',
  menuUrl: '/menu',
  address: {
    streetAddress: 'Shop No. 4, Maple Square, Riverside Road',
    addressLocality: 'Neighbourhood District',
    postalCode: '400058',
    addressCountry: 'IN',
  },
  phone: '+91 98765 43210',
  email: 'hello@slowhourcafe.in',
  hours: [
    'Mon – Fri : 8:00 AM – 10:00 PM',
    'Sat – Sun : 9:00 AM – 11:00 PM',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '22:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '09:00',
      closes: '23:00',
    },
  ],
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Slowhour+Cafe',
  socialLinks: [
    'https://instagram.com',
    'https://facebook.com',
    'https://youtube.com',
  ],
}
