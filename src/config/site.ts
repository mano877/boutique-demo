/**
 * Brand settings for the MAISONÉ demo. MAISONÉ is fictional, and every contact
 * detail below is a placeholder. Replace them all before any real use.
 */
export const site = {
  name: 'MAISONÉ',
  email: 'care@maisone.example',
  phone: '+1 555 010 0142',
  hours: 'Monday to Friday, 9 am – 6 pm',
  address: ['MAISONÉ Studio', '00 Example Street', 'Your City'],
  freeShippingFrom: 150,
  shippingFee: 12,
  returnDays: 30,
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/' },
  ],
} as const;

export const navLinks = [
  { to: '/new', label: 'New Arrivals' },
  { to: '/women', label: 'Women' },
  { to: '/men', label: 'Men' },
  { to: '/kids', label: 'Kids' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
] as const;

export const careLinks = [
  { to: '/care#shipping', label: 'Shipping' },
  { to: '/care#returns', label: 'Returns and exchanges' },
  { to: '/care#sizing', label: 'Size guide' },
  { to: '/care#garment-care', label: 'Garment care' },
  { to: '/care#contact', label: 'Contact us' },
] as const;
