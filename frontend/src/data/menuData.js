/**
 * Centralized editable menu data for Slowhour Café.
 * All categories, items, descriptions, prices, and showcase imagery live here.
 */
export const menuCategories = [
  {
    id: 'coffee',
    number: '01',
    label: 'Coffee',
    eyebrow: 'OUR COFFEE SELECTION',
    subtitle: 'Rich, aromatic and brewed to perfection.',
    showcaseTitle: 'Crafted Espresso & Smooth Milk',
    showcaseDescription:
      'Freshly ground medium-roast beans pulled slow for balanced sweetness, velvety microfoam, and comforting warmth in every cup.',
    image: '/images/cappuccino.webp',
    secondaryImage: '/images/iced-coffee.webp',
    items: [
      {
        name: 'Espresso',
        price: '₹110',
        description: 'A bold and intense single-origin coffee shot.',
      },
      {
        name: 'Americano',
        price: '₹130',
        description: 'Smooth double espresso lengthened with hot water.',
      },
      {
        name: 'Cappuccino',
        price: '₹160',
        description: 'Espresso with steamed milk and a thick, creamy froth.',
      },
      {
        name: 'Cafe Latte',
        price: '₹170',
        description: 'A smooth and milky everyday coffee classic.',
      },
      {
        name: 'Mocha',
        price: '₹190',
        description: 'Rich dark chocolate blended with espresso and steamed milk.',
      },
      {
        name: 'Iced Coffee',
        price: '₹170',
        description: 'Chilled espresso poured over ice, smooth and refreshing.',
      },
      {
        name: 'Cold Coffee',
        price: '₹190',
        description: 'A creamy, blended café-style cold coffee delight.',
      },
      {
        name: 'Caramel Latte',
        price: '₹200',
        description: 'Silky cafe latte finished with warm salted caramel.',
      },
    ],
  },
  {
    id: 'tea-beverages',
    number: '02',
    label: 'Tea & Other Beverages',
    eyebrow: 'REFRESHING SIPS',
    subtitle: 'Comforting teas and refreshing favourites, for any time of the day.',
    showcaseTitle: 'Spiced Chai & Cool Refreshers',
    showcaseDescription:
      'From aromatic cardamom-infused masala chai brewed fresh in small batches to crisp iced teas and thick milkshakes.',
    image: '/images/masala-chai.webp',
    secondaryImage: '/images/iced-coffee.webp',
    items: [
      {
        name: 'Masala Chai',
        price: '₹90',
        description: 'Aromatic Indian spiced tea brewed with cardamom and ginger.',
      },
      {
        name: 'Green Tea',
        price: '₹110',
        description: 'A light, clean and soothing whole-leaf classic.',
      },
      {
        name: 'Hot Chocolate',
        price: '₹170',
        description: 'Rich, warm and velvety melted dark chocolate.',
      },
      {
        name: 'Iced Tea',
        price: '₹150',
        description: 'Chilled brewed tea with lemon, light and refreshing.',
      },
      {
        name: 'Lemonade',
        price: '₹140',
        description: 'Zesty fresh-pressed lemon cooler with a hint of mint.',
      },
      {
        name: 'Milkshakes',
        price: '₹200',
        description: 'Creamy and indulgent. (Chocolate / Vanilla / Strawberry)',
      },
    ],
  },
  {
    id: 'quick-bites',
    number: '03',
    label: 'Quick Bites',
    eyebrow: 'ALL-DAY FAVOURITES',
    subtitle: 'Simple, satisfying and always a good idea.',
    showcaseTitle: 'Toasted Sandwiches & Café Classics',
    showcaseDescription:
      'Golden-pressed grilled sandwiches, crispy golden fries, garlic bread, and hearty café burgers made fresh to order.',
    image: '/images/burger-fries.webp',
    secondaryImage: '/images/grilled-sandwich.webp',
    items: [
      {
        name: 'Veg Sandwich',
        price: '₹190',
        description: 'A classic fresh vegetable sandwich with herb butter.',
      },
      {
        name: 'Grilled Cheese Sandwich',
        price: '₹210',
        description: 'Golden toasted sourdough with melted cheddar and mozzarella.',
      },
      {
        name: 'Veg Club Sandwich',
        price: '₹230',
        description: 'A hearty, multi-layered toasted veg club sandwich.',
      },
      {
        name: 'Chicken Sandwich',
        price: '₹250',
        description: 'Wholesome roasted chicken filling with crisp greens.',
      },
      {
        name: 'French Fries',
        price: '₹150',
        description: 'Crispy, golden skin-on fries. A timeless café classic.',
      },
      {
        name: 'Garlic Bread',
        price: '₹140',
        description: 'Warm toasted bread brushed with roasted garlic and herbs.',
      },
      {
        name: 'Cheese Garlic Bread',
        price: '₹180',
        description: 'Toasted garlic bread topped with bubbling melted cheese.',
      },
      {
        name: 'Veg Burger',
        price: '₹190',
        description: 'Crispy herbed patty with fresh fixings on a toasted bun.',
      },
      {
        name: 'Chicken Burger',
        price: '₹230',
        description: 'Juicy grilled chicken burger with house sauce, simply delicious.',
      },
    ],
  },
  {
    id: 'desserts-bakery',
    number: '04',
    label: 'Desserts & Bakery',
    eyebrow: 'SWEET INDULGENCES',
    subtitle: 'Baked fresh and made to satisfy your sweet cravings.',
    showcaseTitle: 'Fudgy Brownies & Flaky Pastries',
    showcaseDescription:
      'Warm dark chocolate brownies, buttery laminated croissants, rich cheesecake slices, and soft bakery muffins.',
    image: '/images/croissant.webp',
    secondaryImage: '/images/chocolate-brownie.webp',
    items: [
      {
        name: 'Chocolate Brownie',
        price: '₹180',
        description: 'A rich and fudgy dark chocolate treat with crisp edges.',
      },
      {
        name: 'Chocolate Cake',
        price: '₹200',
        description: 'A classic, indulgent layered chocolate ganache cake.',
      },
      {
        name: 'Cheesecake',
        price: '₹240',
        description: 'Smooth and creamy baked cheesecake on a biscuit crust.',
      },
      {
        name: 'Croissant',
        price: '₹150',
        description: 'Flaky, golden, all-butter pastry baked fresh every morning.',
      },
      {
        name: 'Muffins',
        price: '₹150',
        description: 'Soft and moist bakery muffins. (Chocolate / Blueberry)',
      },
      {
        name: 'Cookies',
        price: '₹120',
        description: 'Freshly baked warm cookies. (Choco Chip / Oatmeal)',
      },
    ],
  },
]

export const signatureFavourites = [
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    caption: 'Rich, creamy and always a favourite.',
    price: '₹160',
    image: '/images/cappuccino.webp',
    category: 'coffee',
  },
  {
    id: 'grilled-sandwich',
    name: 'Grilled Sandwich',
    caption: 'Crispy, cheesy and perfectly satisfying.',
    price: '₹210',
    image: '/images/grilled-sandwich.webp',
    category: 'quick-bites',
  },
  {
    id: 'chocolate-brownie',
    name: 'Chocolate Brownie',
    caption: 'A warm, chocolatey treat that never disappoints.',
    price: '₹180',
    image: '/images/chocolate-brownie.webp',
    category: 'desserts-bakery',
  },
]
