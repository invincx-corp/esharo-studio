export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  size: string;
  photos?: string[];
  helpful: number;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: 'hoodies' | 'cargos' | 'baggy-pants' | 'dungarees' | 'medieval-khadi';
  price: number;
  discount?: number;
  description: string;
  shortDescription: string;
  images: string[];
  fabric: 'cotton' | 'khadi';
  colors: string[];
  sizes: string[];
  seasons: string[];
  new?: boolean;
  bestSeller?: boolean;
  customizable: boolean;
  reviews: {
    rating: number;
    count: number;
  };
  inStock?: boolean;
  availableColors?: {
    name: string;
    hex: string;
  }[];
  styleType?: string;
  featured?: boolean;
}

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
  product: string;
};

// Testimonials data
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sophia Chen',
    role: 'Lifestyle Blogger',
    content: 'The versatility of my Velin hoodie is unmatched. I wear it through all seasons, from chilly summer nights to layered winter looks. The fabric quality is exceptional!',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 5,
    product: 'Essential Hoodie'
  },
  {
    id: 't2',
    name: 'Marcus Johnson',
    role: 'Photographer',
    content: 'As someone constantly on the move between climate zones for shoots, my Velin cargos have become an essential part of my wardrobe. They adapt to every environment.',
    avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 5,
    product: 'Adaptive Cargo Pants'
  },
  {
    id: 't3',
    name: 'Aisha Patel',
    role: 'Architect',
    content: 'The customization options let me create pieces that truly reflect my style. I appreciate the attention to detail and the premium quality of the khadi fabric.',
    avatar: 'https://images.pexels.com/photos/3760809/pexels-photo-3760809.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4,
    product: 'Khadi Signature Hoodie'
  }
];

// Product data
export const products: Product[] = [
  {
    id: 'essential-hoodie',
    name: 'Essential Hoodie',
    category: 'hoodies',
    price: 9999,
    description: 'Our flagship Essential Hoodie embodies the Velin philosophy of "One Fit for All Seasons." Crafted from premium breathable cotton, this piece transitions effortlessly from crisp spring mornings to cool summer evenings, while providing comfortable warmth during fall and layering perfectly in winter. The timeless design features clean lines and a relaxed yet tailored silhouette, making it the foundation of any wardrobe. Each hoodie is pre-washed for ultimate softness and designed to improve with age.',
    shortDescription: 'Our signature hoodie designed for year-round comfort and timeless style.',
    images: [
      'https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#ECDBBA', '#D8D9CF', '#000000'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    bestSeller: true,
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 128
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Sand', hex: '#ECDBBA' },
      { name: 'Light Gray', hex: '#D8D9CF' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Classic'
  },
  {
    id: 'cargos-1',
    name: 'Khadi Essential Cargos',
    category: 'cargos',
    price: 3999,
    description: 'Handcrafted khadi cargo pants with natural temperature regulation. Features traditional craftsmanship and modern comfort.',
    shortDescription: 'Handcrafted khadi cargos with natural comfort.',
    images: [
      '/images/cargos/cargo 1.jpeg',
      '/images/cargos/cargo 1.jpeg',
      '/images/cargos/cargo 1.jpeg',
      '/images/cargos/cargo 1.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 92
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Traditional'
  },
  {
    id: 'cargos-2',
    name: 'Utility Cargos',
    category: 'cargos',
    price: 3499,
    description: 'Versatile utility cargo pants with multiple pockets and durable construction. Perfect for everyday wear.',
    shortDescription: 'Versatile cargos with practical storage.',
    images: [
      '/images/cargos/cargo 2.jpeg',
      '/images/cargos/cargo 2.jpeg',
      '/images/cargos/cargo 2.jpeg',
      '/images/cargos/cargo 2.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.6,
      count: 85
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Utility'
  },
  {
    id: 'cargos-3',
    name: 'Urban Cargos',
    category: 'cargos',
    price: 4499,
    description: 'Modern urban cargo pants with sleek design and comfortable fit. Features contemporary styling for city life.',
    shortDescription: 'Modern cargos for urban lifestyle.',
    images: [
      '/images/cargos/cargo 3.jpeg',
      '/images/cargos/cargo 3.jpeg',
      '/images/cargos/cargo 3.jpeg',
      '/images/cargos/cargo 3.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    new: true,
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 78
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban'
  },
  {
    id: 'cargos-4',
    name: 'Outdoor Cargos',
    category: 'cargos',
    price: 4999,
    description: 'Durable outdoor cargo pants designed for adventure. Features weather-resistant fabric and strategic storage.',
    shortDescription: 'Adventure-ready cargos for outdoor pursuits.',
    images: [
      '/images/cargos/cargo 4.jpeg',
      '/images/cargos/cargo 4.jpeg',
      '/images/cargos/cargo 4.jpeg',
      '/images/cargos/cargo 4.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    bestSeller: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 95
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Outdoor'
  },
  {
    id: 'cargos-5',
    name: 'Slim Fit Cargos',
    category: 'cargos',
    price: 3999,
    description: 'Modern slim fit cargo pants with streamlined design. Features tapered leg and contemporary styling.',
    shortDescription: 'Slim fit cargos with modern styling.',
    images: [
      '/images/cargos/cargo 5.jpeg',
      '/images/cargos/cargo 5.jpeg',
      '/images/cargos/cargo 5.jpeg',
      '/images/cargos/cargo 5.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 82
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Modern'
  },
  {
    id: 'cargos-6',
    name: 'Tactical Cargos',
    category: 'cargos',
    price: 3999,
    description: 'Professional-grade tactical cargo pants with reinforced construction. Features durable fabric and strategic pocket placement.',
    shortDescription: 'Professional-grade cargos with reinforced construction.',
    images: [
      '/images/cargos/cargo 6.jpeg',
      '/images/cargos/cargo 6.jpeg',
      '/images/cargos/cargo 6.jpeg',
      '/images/cargos/cargo 6.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 88
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Tactical'
  },
  {
    id: 'cargos-7',
    name: 'Athletic Cargos',
    category: 'cargos',
    price: 5499,
    description: 'Performance-focused cargo pants with stretch fabric. Features moisture-wicking technology and comfortable fit for active lifestyles.',
    shortDescription: 'Performance cargos with stretch comfort.',
    images: [
      '/images/cargos/cargo 7.jpeg',
      '/images/cargos/cargo 7.jpeg',
      '/images/cargos/cargo 7.jpeg',
      '/images/cargos/cargo 7.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 92
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Athletic'
  },
  {
    id: 'cargos-8',
    name: 'Khadi Cargos',
    category: 'cargos',
    price: 7999,
    description: 'Handcrafted khadi cargo pants with traditional craftsmanship. Features natural temperature regulation and premium comfort.',
    shortDescription: 'Handcrafted khadi cargos with traditional details.',
    images: [
      '/images/cargos/cargo 8.jpeg',
      '/images/cargos/cargo 8.jpeg',
      '/images/cargos/cargo 8.jpeg',
      '/images/cargos/cargo 8.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 95
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Traditional'
  },
  {
    id: 'cargos-9',
    name: 'Urban Utility Cargos',
    category: 'cargos',
    price: 5999,
    description: 'Modern urban cargo pants with multiple utility pockets. Features contemporary design and comfortable fit for city life.',
    shortDescription: 'Urban utility cargos with modern design.',
    images: [
      '/images/cargos/cargo 9.jpeg',
      '/images/cargos/cargo 9.jpeg',
      '/images/cargos/cargo 9.jpeg',
      '/images/cargos/cargo 9.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 85
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban'
  },
  {
    id: 'cargos-10',
    name: 'Vintage Cargos',
    category: 'cargos',
    price: 4999,
    description: 'Classic vintage-style cargo pants with retro details. Features authentic design elements and comfortable fit.',
    shortDescription: 'Vintage-inspired cargos with retro details.',
    images: [
      '/images/cargos/cargo 10.jpeg',
      '/images/cargos/cargo 10.jpeg',
      '/images/cargos/cargo 10.jpeg',
      '/images/cargos/cargo 10.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.6,
      count: 78
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Vintage'
  },
  {
    id: 'cargos-11',
    name: 'Military Cargos',
    category: 'cargos',
    price: 6499,
    description: 'Authentic military-style cargo pants with tactical features. Features durable construction and functional design.',
    shortDescription: 'Military-style cargos with tactical features.',
    images: [
      '/images/cargos/cargo 11.jpeg',
      '/images/cargos/cargo 11.jpeg',
      '/images/cargos/cargo 11.jpeg',
      '/images/cargos/cargo 11.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 90
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Military'
  },
  {
    id: 'cargos-12',
    name: 'Premium Khadi Cargos',
    category: 'cargos',
    price: 8499,
    description: 'Luxury khadi cargo pants with premium craftsmanship. Features handwoven fabric and superior comfort.',
    shortDescription: 'Premium khadi cargos with luxury details.',
    images: [
      '/images/cargos/cargo 12.jpeg',
      '/images/cargos/cargo 12.jpeg',
      '/images/cargos/cargo 12.jpeg',
      '/images/cargos/cargo 12.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 92
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Premium'
  },
  {
    id: 'cargos-13',
    name: 'Urban Sport Cargos',
    category: 'cargos',
    price: 4999,
    description: 'Urban sport cargo pants with athletic styling. Features modern design and comfortable fit.',
    shortDescription: 'Urban sport cargos with athletic style.',
    images: [
      '/images/cargos/cargo 13.jpeg',
      '/images/cargos/cargo 13.jpeg',
      '/images/cargos/cargo 13.jpeg',
      '/images/cargos/cargo 13.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.6,
      count: 80
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban Sport'
  },
  {
    id: 'cargos-14',
    name: 'Classic Utility Cargos',
    category: 'cargos',
    price: 5999,
    description: 'Classic utility cargo pants with traditional styling. Features practical design and comfortable fit.',
    shortDescription: 'Classic utility cargos with traditional style.',
    images: [
      '/images/cargos/cargo 14.jpeg',
      '/images/cargos/cargo 14.jpeg',
      '/images/cargos/cargo 14.jpeg',
      '/images/cargos/cargo 14.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 85
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Classic Utility'
  },
  {
    id: 'cargos-15',
    name: 'Modern Tactical Cargos',
    category: 'cargos',
    price: 6999,
    description: 'Modern tactical cargo pants with contemporary design. Features innovative styling and functional features.',
    shortDescription: 'Modern tactical cargos with innovative design.',
    images: [
      '/images/cargos/cargo 15.jpeg',
      '/images/cargos/cargo 15.jpeg',
      '/images/cargos/cargo 15.jpeg',
      '/images/cargos/cargo 15.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 88
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Modern Tactical'
  },
  {
    id: 'cargos-16',
    name: 'Adventure Cargos',
    category: 'cargos',
    price: 5499,
    description: 'Adventure-ready cargo pants with rugged construction. Features durable fabric and practical storage solutions.',
    shortDescription: 'Adventure cargos with rugged design.',
    images: [
      '/images/cargos/cargo 16.jpeg',
      '/images/cargos/cargo 16.jpeg',
      '/images/cargos/cargo 16.jpeg',
      '/images/cargos/cargo 16.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 82
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Adventure'
  },
  {
    id: 'cargos-17',
    name: 'Street Style Cargos',
    category: 'cargos',
    price: 4499,
    description: 'Urban street-style cargo pants with contemporary design. Features modern styling and comfortable fit.',
    shortDescription: 'Street style cargos with urban design.',
    images: [
      '/images/cargos/cargo 17.jpeg',
      '/images/cargos/cargo 17.jpeg',
      '/images/cargos/cargo 17.jpeg',
      '/images/cargos/cargo 17.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.6,
      count: 78
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Street Style'
  },
  {
    id: 'cargos-18',
    name: 'Premium Utility Cargos',
    category: 'cargos',
    price: 7499,
    description: 'High-end utility cargo pants with premium features. Features superior craftsmanship and practical design.',
    shortDescription: 'Premium utility cargos with luxury details.',
    images: [
      '/images/cargos/cargo 18.jpeg',
      '/images/cargos/cargo 18.jpeg',
      '/images/cargos/cargo 18.jpeg',
      '/images/cargos/cargo 18.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 90
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Premium Utility'
  },
  {
    id: 'cargos-19',
    name: 'Field Cargos',
    category: 'cargos',
    price: 4999,
    description: 'Durable field cargo pants with practical design. Features rugged construction and functional storage.',
    shortDescription: 'Field cargos with practical design.',
    images: [
      '/images/cargos/cargo 19.jpeg',
      '/images/cargos/cargo 19.jpeg',
      '/images/cargos/cargo 19.jpeg',
      '/images/cargos/cargo 19.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 82
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Field'
  },
  {
    id: 'cargos-20',
    name: 'Scout Cargos',
    category: 'cargos',
    price: 5499,
    description: 'Versatile scout cargo pants with tactical features. Features durable fabric and practical design.',
    shortDescription: 'Scout cargos with tactical features.',
    images: [
      '/images/cargos/cargo 20.jpeg',
      '/images/cargos/cargo 20.jpeg',
      '/images/cargos/cargo 20.jpeg',
      '/images/cargos/cargo 20.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 85
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Scout'
  },
  {
    id: 'cargos-21',
    name: 'Rugged Cargos',
    category: 'cargos',
    price: 5999,
    description: 'Heavy-duty rugged cargo pants with reinforced construction. Features durable materials and practical design.',
    shortDescription: 'Rugged cargos with reinforced design.',
    images: [
      '/images/cargos/cargo 21.jpeg',
      '/images/cargos/cargo 21.jpeg',
      '/images/cargos/cargo 21.jpeg',
      '/images/cargos/cargo 21.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 88
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Rugged'
  },
  {
    id: 'cargos-22',
    name: 'Multi-Pocket Cargos',
    category: 'cargos',
    price: 4499,
    description: 'Functional multi-pocket cargo pants with practical storage. Features organized compartments and comfortable fit.',
    shortDescription: 'Multi-pocket cargos with practical storage.',
    images: [
      '/images/cargos/cargo 22.jpeg',
      '/images/cargos/cargo 22.jpeg',
      '/images/cargos/cargo 22.jpeg',
      '/images/cargos/cargo 22.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.6,
      count: 80
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Multi-Pocket'
  },
  {
    id: 'cargos-23',
    name: 'Urban Explorer Cargos',
    category: 'cargos',
    price: 5999,
    description: 'Urban explorer cargo pants with versatile design. Features practical storage and comfortable fit for city adventures.',
    shortDescription: 'Urban explorer cargos with versatile design.',
    images: [
      '/images/cargos/cargo 23.jpeg',
      '/images/cargos/cargo 23.jpeg',
      '/images/cargos/cargo 23.jpeg',
      '/images/cargos/cargo 23.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 85
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban Explorer'
  },
  {
    id: 'cargos-24',
    name: 'Workwear Cargos',
    category: 'cargos',
    price: 4999,
    description: 'Professional workwear cargo pants with durable construction. Features practical design and comfortable fit.',
    shortDescription: 'Workwear cargos with professional design.',
    images: [
      '/images/cargos/cargo 24.jpeg',
      '/images/cargos/cargo 24.jpeg',
      '/images/cargos/cargo 24.jpeg',
      '/images/cargos/cargo 24.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.6,
      count: 82
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Workwear'
  },
  {
    id: 'cargos-25',
    name: 'Khadi Workwear Cargos',
    category: 'cargos',
    price: 6999,
    description: 'Handcrafted khadi workwear cargo pants with traditional craftsmanship. Features natural comfort and professional design.',
    shortDescription: 'Khadi workwear cargos with traditional details.',
    images: [
      '/images/cargos/cargo 25.jpeg',
      '/images/cargos/cargo 25.jpeg',
      '/images/cargos/cargo 25.jpeg',
      '/images/cargos/cargo 25.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 88
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Khadi Workwear'
  },
  {
    id: 'cargos-26',
    name: 'Urban Workwear Cargos',
    category: 'cargos',
    price: 5499,
    description: 'Modern urban workwear cargo pants with contemporary design. Features practical styling and comfortable fit.',
    shortDescription: 'Urban workwear cargos with modern design.',
    images: [
      '/images/cargos/cargo 26.jpeg',
      '/images/cargos/cargo 26.jpeg',
      '/images/cargos/cargo 26.jpeg',
      '/images/cargos/cargo 26.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 84
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban Workwear'
  },
  {
    id: 'cargos-27',
    name: 'Premium Workwear Cargos',
    category: 'cargos',
    price: 7999,
    description: 'High-end workwear cargo pants with premium features. Features superior craftsmanship and professional design.',
    shortDescription: 'Premium workwear cargos with luxury details.',
    images: [
      '/images/cargos/cargo 27.jpeg',
      '/images/cargos/cargo 27.jpeg',
      '/images/cargos/cargo 27.jpeg',
      '/images/cargos/cargo 27.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 90
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Premium Workwear'
  },
  {
    id: 'cargos-28',
    name: 'Urban Khadi Cargos',
    category: 'cargos',
    price: 6499,
    description: 'Modern urban khadi cargo pants with contemporary design. Features handcrafted fabric and city-ready styling.',
    shortDescription: 'Urban khadi cargos with modern design.',
    images: [
      '/images/cargos/cargo 28.jpeg',
      '/images/cargos/cargo 28.jpeg',
      '/images/cargos/cargo 28.jpeg',
      '/images/cargos/cargo 28.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 86
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban Khadi'
  },
  {
    id: 'cargos-29',
    name: 'Khadi Explorer Cargos',
    category: 'cargos',
    price: 6999,
    description: 'Handcrafted khadi explorer cargo pants with traditional details. Features natural comfort and adventure-ready design.',
    shortDescription: 'Khadi explorer cargos with traditional style.',
    images: [
      '/images/cargos/cargo 29.jpeg',
      '/images/cargos/cargo 29.jpeg',
      '/images/cargos/cargo 29.jpeg',
      '/images/cargos/cargo 29.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 89
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Khadi Explorer'
  },
  {
    id: 'cargos-30',
    name: 'Urban Adventure Cargos',
    category: 'cargos',
    price: 5499,
    description: 'Urban adventure cargo pants with versatile design. Features practical storage and city-ready styling.',
    shortDescription: 'Urban adventure cargos with versatile design.',
    images: [
      '/images/cargos/cargo 30.jpeg',
      '/images/cargos/cargo 30.jpeg',
      '/images/cargos/cargo 30.jpeg',
      '/images/cargos/cargo 30.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.7,
      count: 83
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban Adventure'
  },
  {
    id: 'cargos-31',
    name: 'Khadi Adventure Cargos',
    category: 'cargos',
    price: 6499,
    description: 'Handcrafted khadi adventure cargo pants with traditional craftsmanship. Features natural comfort and practical design.',
    shortDescription: 'Khadi adventure cargos with traditional details.',
    images: [
      '/images/cargos/cargo 31.jpeg',
      '/images/cargos/cargo 31.jpeg',
      '/images/cargos/cargo 31.jpeg',
      '/images/cargos/cargo 31.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 87
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Khadi Adventure'
  },
  {
    id: 'cargos-32',
    name: 'Premium Adventure Cargos',
    category: 'cargos',
    price: 7499,
    description: 'High-end adventure cargo pants with premium features. Features superior craftsmanship and practical design.',
    shortDescription: 'Premium adventure cargos with luxury details.',
    images: [
      '/images/cargos/cargo 32.jpeg',
      '/images/cargos/cargo 32.jpeg',
      '/images/cargos/cargo 32.jpeg',
      '/images/cargos/cargo 32.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 91
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Premium Adventure'
  },
  {
    id: 'cargos-33',
    name: 'Urban Khadi Adventure Cargos',
    category: 'cargos',
    price: 6999,
    description: 'Modern urban khadi adventure cargo pants with contemporary design. Features handcrafted fabric and practical storage.',
    shortDescription: 'Urban khadi adventure cargos with modern design.',
    images: [
      '/images/cargos/cargo 33.jpeg',
      '/images/cargos/cargo 33.jpeg',
      '/images/cargos/cargo 33.jpeg',
      '/images/cargos/cargo 33.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 88
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban Khadi Adventure'
  },
  {
    id: 'cargos-34',
    name: 'Khadi Urban Cargos',
    category: 'cargos',
    price: 6499,
    description: 'Handcrafted khadi urban cargo pants with traditional details. Features natural comfort and city-ready design.',
    shortDescription: 'Khadi urban cargos with traditional style.',
    images: [
      '/images/cargos/cargo 34.jpeg',
      '/images/cargos/cargo 34.jpeg',
      '/images/cargos/cargo 34.jpeg',
      '/images/cargos/cargo 34.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 90
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Khadi Urban'
  },
  {
    id: 'cargos-35',
    name: 'Urban Premium Cargos',
    category: 'cargos',
    price: 7999,
    description: 'High-end urban cargo pants with premium features. Features superior craftsmanship and city-ready design.',
    shortDescription: 'Urban premium cargos with luxury details.',
    images: [
      '/images/cargos/cargo 35.jpeg',
      '/images/cargos/cargo 35.jpeg',
      '/images/cargos/cargo 35.jpeg',
      '/images/cargos/cargo 35.jpeg'
    ],
    fabric: 'cotton',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: {
      rating: 4.8,
      count: 89
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban Premium'
  },
  {
    id: 'cargos-36',
    name: 'Khadi Premium Cargos',
    category: 'cargos',
    price: 8499,
    description: 'Luxury khadi cargo pants with premium craftsmanship. Features handwoven fabric and superior comfort.',
    shortDescription: 'Khadi premium cargos with luxury details.',
    images: [
      '/images/cargos/cargo 36.jpeg',
      '/images/cargos/cargo 36.jpeg',
      '/images/cargos/cargo 36.jpeg',
      '/images/cargos/cargo 36.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 92
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Khadi Premium'
  },
  {
    id: 'cargos-37',
    name: 'Premium Khadi Urban Cargos',
    category: 'cargos',
    price: 8999,
    description: 'High-end khadi urban cargo pants with premium features. Features superior craftsmanship and city-ready design.',
    shortDescription: 'Premium khadi urban cargos with luxury details.',
    images: [
      '/images/cargos/cargo 37.jpeg',
      '/images/cargos/cargo 37.jpeg',
      '/images/cargos/cargo 37.jpeg',
      '/images/cargos/cargo 37.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 93
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Premium Khadi Urban'
  },
  {
    id: 'cargos-38',
    name: 'Urban Khadi Premium Cargos',
    category: 'cargos',
    price: 8499,
    description: 'High-end urban khadi cargo pants with premium features. Features superior craftsmanship and city-ready design.',
    shortDescription: 'Urban khadi premium cargos with luxury details.',
    images: [
      '/images/cargos/cargo 38.jpeg',
      '/images/cargos/cargo 38.jpeg',
      '/images/cargos/cargo 38.jpeg',
      '/images/cargos/cargo 38.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 91
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Urban Khadi Premium'
  },
  {
    id: 'cargos-39',
    name: 'Khadi Urban Premium Cargos',
    category: 'cargos',
    price: 8999,
    description: 'Luxury khadi urban cargo pants with premium craftsmanship. Features handwoven fabric and superior comfort.',
    shortDescription: 'Khadi urban premium cargos with luxury details.',
    images: [
      '/images/cargos/cargo 39.jpeg',
      '/images/cargos/cargo 39.jpeg',
      '/images/cargos/cargo 39.jpeg',
      '/images/cargos/cargo 39.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 92
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Khadi Urban Premium'
  },
  {
    id: 'cargos-40',
    name: 'Premium Urban Khadi Cargos',
    category: 'cargos',
    price: 9499,
    description: 'High-end premium urban khadi cargo pants with luxury features. Features superior craftsmanship and city-ready design.',
    shortDescription: 'Premium urban khadi cargos with luxury details.',
    images: [
      '/images/cargos/cargo 40.jpeg',
      '/images/cargos/cargo 40.jpeg',
      '/images/cargos/cargo 40.jpeg',
      '/images/cargos/cargo 40.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 93
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Premium Urban Khadi'
  },
  {
    id: 'cargos-41',
    name: 'Khadi Premium Urban Cargos',
    category: 'cargos',
    price: 9999,
    description: 'Luxury khadi premium urban cargo pants with superior craftsmanship. Features handwoven fabric and premium comfort.',
    shortDescription: 'Khadi premium urban cargos with luxury details.',
    images: [
      '/images/cargos/cargo 41.jpeg',
      '/images/cargos/cargo 41.jpeg',
      '/images/cargos/cargo 41.jpeg',
      '/images/cargos/cargo 41.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 94
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Khadi Premium Urban'
  },
  {
    id: 'cargos-42',
    name: 'Premium Khadi Premium Cargos',
    category: 'cargos',
    price: 10499,
    description: 'Ultimate luxury khadi cargo pants with premium craftsmanship. Features superior handwoven fabric and exclusive design.',
    shortDescription: 'Premium khadi premium cargos with luxury details.',
    images: [
      '/images/cargos/cargo 42.jpeg',
      '/images/cargos/cargo 42.jpeg',
      '/images/cargos/cargo 42.jpeg',
      '/images/cargos/cargo 42.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 95
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Premium Khadi Premium'
  },
  {
    id: 'cargos-43',
    name: 'Ultimate Khadi Cargos',
    category: 'cargos',
    price: 10999,
    description: 'Ultimate luxury khadi cargo pants with exclusive craftsmanship. Features superior handwoven fabric and premium design.',
    shortDescription: 'Ultimate khadi cargos with luxury details.',
    images: [
      '/images/cargos/cargo 43.jpeg',
      '/images/cargos/cargo 43.jpeg',
      '/images/cargos/cargo 43.jpeg',
      '/images/cargos/cargo 43.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 96
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Ultimate Khadi'
  },
  {
    id: 'cargos-44',
    name: 'Khadi Ultimate Cargos',
    category: 'cargos',
    price: 11499,
    description: 'Exclusive khadi ultimate cargo pants with premium craftsmanship. Features superior handwoven fabric and luxury design.',
    shortDescription: 'Khadi ultimate cargos with premium details.',
    images: [
      '/images/cargos/cargo 44.jpeg',
      '/images/cargos/cargo 44.jpeg',
      '/images/cargos/cargo 44.jpeg',
      '/images/cargos/cargo 44.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 97
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Khadi Ultimate'
  },
  {
    id: 'cargos-45',
    name: 'Ultimate Premium Khadi Cargos',
    category: 'cargos',
    price: 11999,
    description: 'The ultimate luxury khadi cargo pants with exclusive craftsmanship. Features superior handwoven fabric and premium design.',
    shortDescription: 'Ultimate premium khadi cargos with luxury details.',
    images: [
      '/images/cargos/cargo 45.jpeg',
      '/images/cargos/cargo 45.jpeg',
      '/images/cargos/cargo 45.jpeg',
      '/images/cargos/cargo 45.jpeg'
    ],
    fabric: 'khadi',
    colors: ['#2C3E50', '#414535', '#7D7463', '#000000'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    featured: true,
    customizable: true,
    reviews: {
      rating: 4.9,
      count: 98
    },
    inStock: true,
    availableColors: [
      { name: 'Navy', hex: '#2C3E50' },
      { name: 'Dark Gray', hex: '#414535' },
      { name: 'Beige', hex: '#7D7463' },
      { name: 'Black', hex: '#000000' }
    ],
    styleType: 'Ultimate Premium Khadi'
  },
  // Baggy Pants
  {
    id: 'baggy-1',
    name: 'Urban Baggy Pants',
    category: 'baggy-pants',
    price: 2999,
    description: 'Relaxed-fit baggy pants with a modern urban silhouette. Perfect for street style and all-day comfort.',
    shortDescription: 'Modern baggy pants for street style.',
    images: [
      '/images/baggy pants/baggy1.jpg',
      '/images/baggy pants/baggy1-2.jpg'
    ],
    fabric: 'cotton',
    colors: ['#222222', '#B0BEC5', '#F5F5F5'],
    sizes: ['S', 'M', 'L', 'XL'],
    seasons: ['spring', 'summer', 'fall'],
    customizable: true,
    reviews: { rating: 4.7, count: 54 },
    inStock: true,
    availableColors: [
      { name: 'Black', hex: '#222222' },
      { name: 'Gray', hex: '#B0BEC5' },
      { name: 'White', hex: '#F5F5F5' }
    ],
    styleType: 'Urban',
    featured: true
  },
  {
    id: 'baggy-2',
    name: 'Classic Baggy Pants',
    category: 'baggy-pants',
    price: 2799,
    description: 'Classic baggy pants with a relaxed fit and timeless design. Great for casual and lounge wear.',
    shortDescription: 'Classic baggy pants for comfort.',
    images: [
      '/images/baggy pants/baggy2.jpg',
      '/images/baggy pants/baggy2-2.jpg'
    ],
    fabric: 'cotton',
    colors: ['#795548', '#A1887F', '#FFFFFF'],
    sizes: ['S', 'M', 'L', 'XL'],
    seasons: ['spring', 'summer', 'fall'],
    customizable: false,
    reviews: { rating: 4.5, count: 38 },
    inStock: true,
    availableColors: [
      { name: 'Brown', hex: '#795548' },
      { name: 'Taupe', hex: '#A1887F' },
      { name: 'White', hex: '#FFFFFF' }
    ],
    styleType: 'Classic',
    featured: false
  },
  // Dungarees
  {
    id: 'dungarees-1',
    name: 'Denim Dungarees',
    category: 'dungarees',
    price: 3499,
    description: 'Classic blue denim dungarees with adjustable straps and a relaxed fit. Durable and stylish for any season.',
    shortDescription: 'Classic blue denim dungarees.',
    images: [
      '/images/dungarees/dungarees1.jpg',
      '/images/dungarees/dungarees1-2.jpg'
    ],
    fabric: 'cotton',
    colors: ['#1565C0', '#90CAF9'],
    sizes: ['S', 'M', 'L', 'XL'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: true,
    reviews: { rating: 4.6, count: 41 },
    inStock: true,
    availableColors: [
      { name: 'Blue', hex: '#1565C0' },
      { name: 'Light Blue', hex: '#90CAF9' }
    ],
    styleType: 'Denim',
    featured: true
  },
  {
    id: 'dungarees-2',
    name: 'Khaki Dungarees',
    category: 'dungarees',
    price: 3299,
    description: 'Khaki-colored dungarees with a modern fit and utility pockets. Perfect for work or play.',
    shortDescription: 'Modern khaki dungarees.',
    images: [
      '/images/dungarees/dungarees2.jpg',
      '/images/dungarees/dungarees2-2.jpg'
    ],
    fabric: 'cotton',
    colors: ['#A1887F', '#D7CCC8'],
    sizes: ['S', 'M', 'L', 'XL'],
    seasons: ['spring', 'summer', 'fall'],
    customizable: false,
    reviews: { rating: 4.4, count: 29 },
    inStock: true,
    availableColors: [
      { name: 'Khaki', hex: '#A1887F' },
      { name: 'Beige', hex: '#D7CCC8' }
    ],
    styleType: 'Utility',
    featured: false
  },
  // Medieval Khadi
  {
    id: 'medieval-khadi-1',
    name: 'Medieval Khadi Tunic',
    category: 'medieval-khadi',
    price: 3999,
    description: 'Handwoven khadi tunic inspired by medieval designs. Features natural dyes and artisanal craftsmanship.',
    shortDescription: 'Handwoven khadi tunic.',
    images: [
      '/images/medieval khadi/khadi1.jpg',
      '/images/medieval khadi/khadi1-2.jpg'
    ],
    fabric: 'khadi',
    colors: ['#8D6E63', '#FFF8E1'],
    sizes: ['M', 'L', 'XL'],
    seasons: ['spring', 'summer', 'fall'],
    customizable: true,
    reviews: { rating: 4.9, count: 17 },
    inStock: true,
    availableColors: [
      { name: 'Earth', hex: '#8D6E63' },
      { name: 'Ivory', hex: '#FFF8E1' }
    ],
    styleType: 'Medieval',
    featured: true
  },
  {
    id: 'medieval-khadi-2',
    name: 'Khadi Heritage Robe',
    category: 'medieval-khadi',
    price: 4299,
    description: 'A heritage robe made from pure khadi, featuring a flowing silhouette and traditional hand-embroidery.',
    shortDescription: 'Heritage khadi robe.',
    images: [
      '/images/medieval khadi/khadi2.jpg',
      '/images/medieval khadi/khadi2-2.jpg'
    ],
    fabric: 'khadi',
    colors: ['#4E342E', '#FFFDE7'],
    sizes: ['M', 'L', 'XL'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    customizable: false,
    reviews: { rating: 4.8, count: 12 },
    inStock: true,
    availableColors: [
      { name: 'Brown', hex: '#4E342E' },
      { name: 'Cream', hex: '#FFFDE7' }
    ],
    styleType: 'Heritage',
    featured: false
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getProductsByCategory = (category: 'hoodies' | 'cargos'): Product[] => {
  return products.filter(product => product.category === category);
};