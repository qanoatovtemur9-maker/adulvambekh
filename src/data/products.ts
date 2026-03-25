export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Aura Pro Headphones',
    image: '/placeholder.png',
    description:
      'Experience audio like never before with the Aura Pro Headphones. Featuring active noise cancellation, 40-hour battery life, and studio-quality sound drivers, these headphones are perfect for music lovers and professionals alike. The premium leather ear cups ensure all-day comfort.',
    shortDescription:
      'Studio-quality wireless headphones with 40hr battery and active noise cancellation.',
    price: 349,
  },
  {
    id: 2,
    name: 'Nomad Backpack',
    image: '/placeholder.png',
    description:
      'The Nomad Backpack is built for the modern traveler. With a hidden anti-theft pocket, USB charging port, and dedicated laptop sleeve for up to 17", it keeps your tech safe and accessible. Water-resistant 600D polyester exterior handles everything from daily commutes to weekend adventures.',
    shortDescription:
      'Anti-theft travel backpack with USB charging and 17" laptop sleeve.',
    price: 129,
  },
  {
    id: 3,
    name: 'Luminary Desk Lamp',
    image: '/placeholder.png',
    description:
      'The Luminary Desk Lamp combines intelligent lighting with minimalist design. Featuring tunable white light from 2700K warm to 6500K cool, touch-sensitive dimming, and a wireless charging pad built into the base, it is the last lamp you will ever need for your workspace.',
    shortDescription:
      'Smart desk lamp with tunable color temperature and built-in wireless charging.',
    price: 89,
  },
  {
    id: 4,
    name: 'Velo Mechanical Keyboard',
    image: '/placeholder.png',
    description:
      'Built for speed and precision, the Velo Mechanical Keyboard uses premium tactile switches rated for 100 million keystrokes. Its compact tenkeyless layout saves desk space while hot-swappable switch sockets let you customize the feel without soldering. Full per-key RGB and a CNC-machined aluminum frame complete the package.',
    shortDescription:
      'Compact TKL mechanical keyboard with hot-swap switches and per-key RGB.',
    price: 179,
  },
]

export default products
