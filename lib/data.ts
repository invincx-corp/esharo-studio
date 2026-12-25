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
  category: string;
  subCategory?: string;
  price: number;
  discount?: number;
  description: string;
  shortDescription: string;
  images: string[];
  fabric: 'cotton' | 'khadi' | 'denim';
  gender: 'unisex';
  pattern?: string;
  colors: string[];
  sizes: string[];
  genderSizes?: {
    men: string[];
    women: string[];
  };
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
    content: 'The versatility of my Esharo hoodie is unmatched. I wear it through all seasons, from chilly summer nights to layered winter looks. The fabric quality is exceptional!',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 5,
    product: 'Long-Sleeved Summer Casual Hoodie'
  },
  {
    id: 't2',
    name: 'Marcus Johnson',
    role: 'Photographer',
    content: 'As someone constantly on the move between climate zones for shoots, my Esharo cargos have become an essential part of my wardrobe. They adapt to every environment.',
    avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 5,
    product: 'Daywear Khadi Utility Cargo'
  },
  {
    id: 't3',
    name: 'Aisha Patel',
    role: 'Architect',
    content: 'The customization options let me create pieces that truly reflect my style. I appreciate the attention to detail and the premium quality of the khadi fabric.',
    avatar: 'https://images.pexels.com/photos/3760809/pexels-photo-3760809.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4,
    product: 'Side-Buttoned Medieval Shirt'
  }
];

// Product data
export const products: Product[] = 
[
  {
    "id": "cargo-daywear-pattern-1-khadi",
    "name": "Daywear Khadi Utility Cargo - Pattern 1",
    "category": "cargos",
    "subCategory": "daywear-cargos",
    "price": 3499,
    "description": "Engineered for all-day comfort and medieval urban boldness. This Pattern 1 - Multi-Pocket Pleated Daywear is tailored from authentic khadi for breathability and durability.",
    "shortDescription": "Unisex day wear cargo pant in authentic khadi.",
    "images": [
      "/images/cargos/cargo 1.jpeg",
      "/images/cargos/cargo 4.jpeg",
      "/images/cargos/cargo 7.jpeg",
      "/images/cargos/cargo 10.jpg",
      "/images/cargos/cargo 13.jpeg",
      "/images/cargos/cargo 16.jpeg"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Pattern 1 - Multi-Pocket Pleated Daywear",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#222222"
    ],
    "availableColors": [
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      },
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 24
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": true,
    "discount": 10
  },
  {
    "id": "cargo-daywear-pattern-2-denim",
    "name": "Daywear Denim Carpenter Cargo - Pattern 2",
    "category": "cargos",
    "subCategory": "daywear-cargos",
    "price": 3799,
    "description": "Engineered for all-day comfort and medieval urban boldness. This Pattern 2 - Reinforced Knee Panel Daywear is tailored from authentic denim for breathability and durability.",
    "shortDescription": "Unisex day wear cargo pant in authentic denim.",
    "images": [
      "/images/cargos/cargo 2.jpeg",
      "/images/cargos/cargo 5.jpeg",
      "/images/cargos/cargo 8.jpeg",
      "/images/cargos/cargo 11.jpeg",
      "/images/cargos/cargo 14.jpeg",
      "/images/cargos/cargo 17.jpeg"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Pattern 2 - Reinforced Knee Panel Daywear",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#222222"
    ],
    "availableColors": [
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      },
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 27
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": true,
    "discount": 15
  },
  {
    "id": "cargo-daywear-pattern-3-cotton",
    "name": "Daywear Breathable Cotton Cargo - Pattern 3",
    "category": "cargos",
    "subCategory": "daywear-cargos",
    "price": 2999,
    "description": "Engineered for all-day comfort and medieval urban boldness. This Pattern 3 - Streamlined Minimalist Daywear is tailored from authentic cotton for breathability and durability.",
    "shortDescription": "Unisex day wear cargo pant in authentic cotton.",
    "images": [
      "/images/cargos/cargo 3.jpeg",
      "/images/cargos/cargo 6.jpeg",
      "/images/cargos/cargo 9.jpeg",
      "/images/cargos/cargo 12.jpeg",
      "/images/cargos/cargo 15.jpg",
      "/images/cargos/cargo 18.jpeg"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Pattern 3 - Streamlined Minimalist Daywear",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#222222"
    ],
    "availableColors": [
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      },
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 30
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false
  },
  {
    "id": "cargo-daywear-pattern-4-khadi",
    "name": "Daywear Artisanal Khadi Cargo - Pattern 4",
    "category": "cargos",
    "subCategory": "daywear-cargos",
    "price": 3699,
    "description": "Engineered for all-day comfort and medieval urban boldness. This Pattern 4 - Wide-Leg Ankle-Cuff Daywear is tailored from authentic khadi for breathability and durability.",
    "shortDescription": "Unisex day wear cargo pant in authentic khadi.",
    "images": [
      "/images/cargos/cargo 4.jpeg",
      "/images/cargos/cargo 7.jpeg",
      "/images/cargos/cargo 10.jpg",
      "/images/cargos/cargo 13.jpeg",
      "/images/cargos/cargo 16.jpeg",
      "/images/cargos/cargo 19.jpeg"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Pattern 4 - Wide-Leg Ankle-Cuff Daywear",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#222222"
    ],
    "availableColors": [
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      },
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 33
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 12
  },
  {
    "id": "cargo-daywear-pattern-5-denim",
    "name": "Daywear Raw Denim Street Cargo - Pattern 5",
    "category": "cargos",
    "subCategory": "daywear-cargos",
    "price": 3999,
    "description": "Engineered for all-day comfort and medieval urban boldness. This Pattern 5 - Modular Strapped Daywear is tailored from authentic denim for breathability and durability.",
    "shortDescription": "Unisex day wear cargo pant in authentic denim.",
    "images": [
      "/images/cargos/cargo 5.jpeg",
      "/images/cargos/cargo 8.jpeg",
      "/images/cargos/cargo 11.jpeg",
      "/images/cargos/cargo 14.jpeg",
      "/images/cargos/cargo 17.jpeg",
      "/images/cargos/cargo 20.jpeg"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Pattern 5 - Modular Strapped Daywear",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#222222"
    ],
    "availableColors": [
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      },
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 36
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 20
  },
  {
    "id": "cargo-daywear-pattern-6-cotton",
    "name": "Daywear Pure Cotton Twill Cargo - Pattern 6",
    "category": "cargos",
    "subCategory": "daywear-cargos",
    "price": 3199,
    "description": "Engineered for all-day comfort and medieval urban boldness. This Pattern 6 - Relaxed Tapered Daywear is tailored from authentic cotton for breathability and durability.",
    "shortDescription": "Unisex day wear cargo pant in authentic cotton.",
    "images": [
      "/images/cargos/cargo 6.jpeg",
      "/images/cargos/cargo 9.jpeg",
      "/images/cargos/cargo 12.jpeg",
      "/images/cargos/cargo 15.jpg",
      "/images/cargos/cargo 18.jpeg",
      "/images/cargos/cargo 21.jpeg"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Pattern 6 - Relaxed Tapered Daywear",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#222222"
    ],
    "availableColors": [
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      },
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 39
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 10
  },
  {
    "id": "baggy-khadi-pants-charcoal",
    "name": "Casual Baggy Khadi Pants - Earth Charcoal",
    "category": "baggy-pants",
    "subCategory": "baggy-khadi-pants",
    "price": 3299,
    "description": "Flowing, ultra-breathable casual baggy pants handwoven from premium Indian khadi. Tailored with a relaxed medieval silhouette for modern daily ease.",
    "shortDescription": "Unisex casual baggy handspun khadi pants.",
    "images": [
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Solid Slub Khadi Weave",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 18
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": true,
    "discount": 15
  },
  {
    "id": "baggy-khadi-pants-sand",
    "name": "Casual Baggy Khadi Pants - Natural Sand",
    "category": "baggy-pants",
    "subCategory": "baggy-khadi-pants",
    "price": 3199,
    "description": "Flowing, ultra-breathable casual baggy pants handwoven from premium Indian khadi. Tailored with a relaxed medieval silhouette for modern daily ease.",
    "shortDescription": "Unisex casual baggy handspun khadi pants.",
    "images": [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "/images/cargos/cargo 1.jpeg"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Solid Slub Khadi Weave",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 20
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "baggy-khadi-pants-ecru",
    "name": "Casual Baggy Khadi Pants - Desert Ecru",
    "category": "baggy-pants",
    "subCategory": "baggy-khadi-pants",
    "price": 3299,
    "description": "Flowing, ultra-breathable casual baggy pants handwoven from premium Indian khadi. Tailored with a relaxed medieval silhouette for modern daily ease.",
    "shortDescription": "Unisex casual baggy handspun khadi pants.",
    "images": [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "/images/cargos/cargo 1.jpeg",
      "/images/cargos/cargo 2.jpeg"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Solid Slub Khadi Weave",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 22
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "baggy-khadi-pants-terracotta",
    "name": "Casual Baggy Khadi Pants - Terracotta Rust",
    "category": "baggy-pants",
    "subCategory": "baggy-khadi-pants",
    "price": 3399,
    "description": "Flowing, ultra-breathable casual baggy pants handwoven from premium Indian khadi. Tailored with a relaxed medieval silhouette for modern daily ease.",
    "shortDescription": "Unisex casual baggy handspun khadi pants.",
    "images": [
      "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "/images/cargos/cargo 1.jpeg",
      "/images/cargos/cargo 2.jpeg",
      "/images/cargos/cargo 3.jpeg"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Solid Slub Khadi Weave",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 24
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 20
  },
  {
    "id": "baggy-khadi-pants-cream",
    "name": "Casual Baggy Khadi Pants - Pure Linen Cream",
    "category": "baggy-pants",
    "subCategory": "baggy-khadi-pants",
    "price": 3499,
    "description": "Flowing, ultra-breathable casual baggy pants handwoven from premium Indian khadi. Tailored with a relaxed medieval silhouette for modern daily ease.",
    "shortDescription": "Unisex casual baggy handspun khadi pants.",
    "images": [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "/images/cargos/cargo 1.jpeg",
      "/images/cargos/cargo 2.jpeg",
      "/images/cargos/cargo 3.jpeg",
      "/images/cargos/cargo 4.jpeg"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Solid Slub Khadi Weave",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 26
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "baggy-khadi-pants-olive",
    "name": "Casual Baggy Khadi Pants - Vintage Olive",
    "category": "baggy-pants",
    "subCategory": "baggy-khadi-pants",
    "price": 3499,
    "description": "Flowing, ultra-breathable casual baggy pants handwoven from premium Indian khadi. Tailored with a relaxed medieval silhouette for modern daily ease.",
    "shortDescription": "Unisex casual baggy handspun khadi pants.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "/images/cargos/cargo 1.jpeg",
      "/images/cargos/cargo 2.jpeg",
      "/images/cargos/cargo 3.jpeg",
      "/images/cargos/cargo 4.jpeg",
      "/images/cargos/cargo 5.jpeg"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Solid Slub Khadi Weave",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 28
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-long-sleeve-sky",
    "name": "Long-Sleeved Summer Casual Hoodie - Sky Heather",
    "category": "hoodies",
    "subCategory": "long-sleeve-summer-hoodies",
    "price": 2999,
    "description": "Ultra-lightweight breathable summer cotton hoodie with full-length sleeves. Designed to protect from sun and breeze while keeping you cool.",
    "shortDescription": "Unisex lightweight long-sleeved summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Solid Lightweight Knit",
    "colors": [
      "#FFD93D",
      "#FFFFFF",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      },
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 32
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-long-sleeve-shadow",
    "name": "Long-Sleeved Summer Casual Hoodie - Shadow Stone",
    "category": "hoodies",
    "subCategory": "long-sleeve-summer-hoodies",
    "price": 3199,
    "description": "Ultra-lightweight breathable summer cotton hoodie with full-length sleeves. Designed to protect from sun and breeze while keeping you cool.",
    "shortDescription": "Unisex lightweight long-sleeved summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Solid Lightweight Knit",
    "colors": [
      "#FFD93D",
      "#FFFFFF",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      },
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 36
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 15
  },
  {
    "id": "hoodie-long-sleeve-coral",
    "name": "Long-Sleeved Summer Casual Hoodie - Blush Coral",
    "category": "hoodies",
    "subCategory": "long-sleeve-summer-hoodies",
    "price": 2999,
    "description": "Ultra-lightweight breathable summer cotton hoodie with full-length sleeves. Designed to protect from sun and breeze while keeping you cool.",
    "shortDescription": "Unisex lightweight long-sleeved summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Solid Lightweight Knit",
    "colors": [
      "#FFD93D",
      "#FFFFFF",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      },
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 40
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-long-sleeve-vanilla",
    "name": "Long-Sleeved Summer Casual Hoodie - Vanilla Ecru",
    "category": "hoodies",
    "subCategory": "long-sleeve-summer-hoodies",
    "price": 3199,
    "description": "Ultra-lightweight breathable summer cotton hoodie with full-length sleeves. Designed to protect from sun and breeze while keeping you cool.",
    "shortDescription": "Unisex lightweight long-sleeved summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Solid Lightweight Knit",
    "colors": [
      "#FFD93D",
      "#FFFFFF",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      },
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 44
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 20
  },
  {
    "id": "hoodie-long-sleeve-sunshine",
    "name": "Long-Sleeved Summer Casual Hoodie - Sunshine Yellow",
    "category": "hoodies",
    "subCategory": "long-sleeve-summer-hoodies",
    "price": 3299,
    "description": "Ultra-lightweight breathable summer cotton hoodie with full-length sleeves. Designed to protect from sun and breeze while keeping you cool.",
    "shortDescription": "Unisex lightweight long-sleeved summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Solid Lightweight Knit",
    "colors": [
      "#FFD93D",
      "#FFFFFF",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      },
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 48
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": true,
    "discount": 15
  },
  {
    "id": "hoodie-long-sleeve-chalk",
    "name": "Long-Sleeved Summer Casual Hoodie - Pure Chalk",
    "category": "hoodies",
    "subCategory": "long-sleeve-summer-hoodies",
    "price": 3299,
    "description": "Ultra-lightweight breathable summer cotton hoodie with full-length sleeves. Designed to protect from sun and breeze while keeping you cool.",
    "shortDescription": "Unisex lightweight long-sleeved summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Solid Lightweight Knit",
    "colors": [
      "#FFD93D",
      "#FFFFFF",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      },
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 52
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-short-sleeve-black",
    "name": "Short-Sleeved Summer Hoodie - Pitch Black",
    "category": "hoodies",
    "subCategory": "short-sleeve-summer-hoodies",
    "price": 2699,
    "description": "The quintessential summer streetwear staple. Cut-off short sleeves with an oversized structured hood for maximum airflow and contemporary swagger.",
    "shortDescription": "Unisex short-sleeved breathable summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Short-Sleeve Cut",
    "colors": [
      "#EAC61B",
      "#222222",
      "#4ECDC4"
    ],
    "availableColors": [
      {
        "name": "Marigold Yellow",
        "hex": "#EAC61B"
      },
      {
        "name": "Charcoal",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.7,
      "count": 21
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-short-sleeve-olive",
    "name": "Short-Sleeved Summer Hoodie - Olive Moss",
    "category": "hoodies",
    "subCategory": "short-sleeve-summer-hoodies",
    "price": 2799,
    "description": "The quintessential summer streetwear staple. Cut-off short sleeves with an oversized structured hood for maximum airflow and contemporary swagger.",
    "shortDescription": "Unisex short-sleeved breathable summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Short-Sleeve Cut",
    "colors": [
      "#EAC61B",
      "#222222",
      "#4ECDC4"
    ],
    "availableColors": [
      {
        "name": "Marigold Yellow",
        "hex": "#EAC61B"
      },
      {
        "name": "Charcoal",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.7,
      "count": 24
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 15
  },
  {
    "id": "hoodie-short-sleeve-peach",
    "name": "Short-Sleeved Summer Hoodie - Peach Sunrise",
    "category": "hoodies",
    "subCategory": "short-sleeve-summer-hoodies",
    "price": 2699,
    "description": "The quintessential summer streetwear staple. Cut-off short sleeves with an oversized structured hood for maximum airflow and contemporary swagger.",
    "shortDescription": "Unisex short-sleeved breathable summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Short-Sleeve Cut",
    "colors": [
      "#EAC61B",
      "#222222",
      "#4ECDC4"
    ],
    "availableColors": [
      {
        "name": "Marigold Yellow",
        "hex": "#EAC61B"
      },
      {
        "name": "Charcoal",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.7,
      "count": 27
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-short-sleeve-mint",
    "name": "Short-Sleeved Summer Hoodie - Mint Breeze",
    "category": "hoodies",
    "subCategory": "short-sleeve-summer-hoodies",
    "price": 2799,
    "description": "The quintessential summer streetwear staple. Cut-off short sleeves with an oversized structured hood for maximum airflow and contemporary swagger.",
    "shortDescription": "Unisex short-sleeved breathable summer hoodie.",
    "images": [
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Short-Sleeve Cut",
    "colors": [
      "#EAC61B",
      "#222222",
      "#4ECDC4"
    ],
    "availableColors": [
      {
        "name": "Marigold Yellow",
        "hex": "#EAC61B"
      },
      {
        "name": "Charcoal",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.7,
      "count": 30
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 20
  },
  {
    "id": "hoodie-short-sleeve-marigold",
    "name": "Short-Sleeved Summer Hoodie - Marigold Gold",
    "category": "hoodies",
    "subCategory": "short-sleeve-summer-hoodies",
    "price": 2899,
    "description": "The quintessential summer streetwear staple. Cut-off short sleeves with an oversized structured hood for maximum airflow and contemporary swagger.",
    "shortDescription": "Unisex short-sleeved breathable summer hoodie.",
    "images": [
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Short-Sleeve Cut",
    "colors": [
      "#EAC61B",
      "#222222",
      "#4ECDC4"
    ],
    "availableColors": [
      {
        "name": "Marigold Yellow",
        "hex": "#EAC61B"
      },
      {
        "name": "Charcoal",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.7,
      "count": 33
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-short-sleeve-white",
    "name": "Short-Sleeved Summer Hoodie - Cloud White",
    "category": "hoodies",
    "subCategory": "short-sleeve-summer-hoodies",
    "price": 2899,
    "description": "The quintessential summer streetwear staple. Cut-off short sleeves with an oversized structured hood for maximum airflow and contemporary swagger.",
    "shortDescription": "Unisex short-sleeved breathable summer hoodie.",
    "images": [
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Short-Sleeve Cut",
    "colors": [
      "#EAC61B",
      "#222222",
      "#4ECDC4"
    ],
    "availableColors": [
      {
        "name": "Marigold Yellow",
        "hex": "#EAC61B"
      },
      {
        "name": "Charcoal",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.7,
      "count": 36
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 15
  },
  {
    "id": "hoodie-medieval-print-fort",
    "name": "Medieval Print Summer Hoodie - Fort Inscriptions",
    "category": "hoodies",
    "subCategory": "medieval-print-summer-hoodies",
    "price": 3499,
    "description": "Emblazoned with archival medieval Indian architectural motifs, fortress engravings, and calligraphy on lightweight summer French terry cotton.",
    "shortDescription": "Unisex summer hoodie with authentic medieval prints.",
    "images": [
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Archival Print",
    "colors": [
      "#000000",
      "#FFD93D",
      "#8E44AD"
    ],
    "availableColors": [
      {
        "name": "Monolith Black",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 45
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "hoodie-medieval-print-crest",
    "name": "Medieval Print Summer Hoodie - Royal Fortress Crest",
    "category": "hoodies",
    "subCategory": "medieval-print-summer-hoodies",
    "price": 3699,
    "description": "Emblazoned with archival medieval Indian architectural motifs, fortress engravings, and calligraphy on lightweight summer French terry cotton.",
    "shortDescription": "Unisex summer hoodie with authentic medieval prints.",
    "images": [
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Archival Print",
    "colors": [
      "#000000",
      "#FFD93D",
      "#8E44AD"
    ],
    "availableColors": [
      {
        "name": "Monolith Black",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 50
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 20
  },
  {
    "id": "hoodie-medieval-print-lattice",
    "name": "Medieval Print Summer Hoodie - Ancient Lattice",
    "category": "hoodies",
    "subCategory": "medieval-print-summer-hoodies",
    "price": 3499,
    "description": "Emblazoned with archival medieval Indian architectural motifs, fortress engravings, and calligraphy on lightweight summer French terry cotton.",
    "shortDescription": "Unisex summer hoodie with authentic medieval prints.",
    "images": [
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Archival Print",
    "colors": [
      "#000000",
      "#FFD93D",
      "#8E44AD"
    ],
    "availableColors": [
      {
        "name": "Monolith Black",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 55
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "hoodie-medieval-print-mandala",
    "name": "Medieval Print Summer Hoodie - Medieval Mandala",
    "category": "hoodies",
    "subCategory": "medieval-print-summer-hoodies",
    "price": 3699,
    "description": "Emblazoned with archival medieval Indian architectural motifs, fortress engravings, and calligraphy on lightweight summer French terry cotton.",
    "shortDescription": "Unisex summer hoodie with authentic medieval prints.",
    "images": [
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Archival Print",
    "colors": [
      "#000000",
      "#FFD93D",
      "#8E44AD"
    ],
    "availableColors": [
      {
        "name": "Monolith Black",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 60
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-medieval-print-manuscript",
    "name": "Medieval Print Summer Hoodie - Historic Manuscript",
    "category": "hoodies",
    "subCategory": "medieval-print-summer-hoodies",
    "price": 3799,
    "description": "Emblazoned with archival medieval Indian architectural motifs, fortress engravings, and calligraphy on lightweight summer French terry cotton.",
    "shortDescription": "Unisex summer hoodie with authentic medieval prints.",
    "images": [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Archival Print",
    "colors": [
      "#000000",
      "#FFD93D",
      "#8E44AD"
    ],
    "availableColors": [
      {
        "name": "Monolith Black",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 65
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": true,
    "discount": 15
  },
  {
    "id": "hoodie-medieval-print-seal",
    "name": "Medieval Print Summer Hoodie - Dynasty Sun Seal",
    "category": "hoodies",
    "subCategory": "medieval-print-summer-hoodies",
    "price": 3799,
    "description": "Emblazoned with archival medieval Indian architectural motifs, fortress engravings, and calligraphy on lightweight summer French terry cotton.",
    "shortDescription": "Unisex summer hoodie with authentic medieval prints.",
    "images": [
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Archival Print",
    "colors": [
      "#000000",
      "#FFD93D",
      "#8E44AD"
    ],
    "availableColors": [
      {
        "name": "Monolith Black",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 70
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-denim-summer-indigo",
    "name": "Denim Summer Hoodie - Washed Vintage Indigo",
    "category": "hoodies",
    "subCategory": "denim-summer-hoodies",
    "price": 3899,
    "description": "Crafted from featherlight summer-weight 6oz cotton denim, enzyme-softened to drape like a cloud with a structured hood and metal eyelets.",
    "shortDescription": "Unisex lightweight breathable denim summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Washed Denim",
    "colors": [
      "#1565C0",
      "#222222",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 29
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": true,
    "discount": 15
  },
  {
    "id": "hoodie-denim-summer-acid",
    "name": "Denim Summer Hoodie - Acid Mineral Wash",
    "category": "hoodies",
    "subCategory": "denim-summer-hoodies",
    "price": 3999,
    "description": "Crafted from featherlight summer-weight 6oz cotton denim, enzyme-softened to drape like a cloud with a structured hood and metal eyelets.",
    "shortDescription": "Unisex lightweight breathable denim summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Washed Denim",
    "colors": [
      "#1565C0",
      "#222222",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 33
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": false,
    "discount": 20
  },
  {
    "id": "hoodie-denim-summer-sky",
    "name": "Denim Summer Hoodie - Light Sky Chambray",
    "category": "hoodies",
    "subCategory": "denim-summer-hoodies",
    "price": 3899,
    "description": "Crafted from featherlight summer-weight 6oz cotton denim, enzyme-softened to drape like a cloud with a structured hood and metal eyelets.",
    "shortDescription": "Unisex lightweight breathable denim summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Washed Denim",
    "colors": [
      "#1565C0",
      "#222222",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 37
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": false,
    "discount": 10
  },
  {
    "id": "hoodie-denim-summer-midnight",
    "name": "Denim Summer Hoodie - Raw Midnight Denim",
    "category": "hoodies",
    "subCategory": "denim-summer-hoodies",
    "price": 3999,
    "description": "Crafted from featherlight summer-weight 6oz cotton denim, enzyme-softened to drape like a cloud with a structured hood and metal eyelets.",
    "shortDescription": "Unisex lightweight breathable denim summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Washed Denim",
    "colors": [
      "#1565C0",
      "#222222",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 41
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": false,
    "discount": 15
  },
  {
    "id": "hoodie-denim-summer-slub",
    "name": "Denim Summer Hoodie - Classic Indigo Slub",
    "category": "hoodies",
    "subCategory": "denim-summer-hoodies",
    "price": 4199,
    "description": "Crafted from featherlight summer-weight 6oz cotton denim, enzyme-softened to drape like a cloud with a structured hood and metal eyelets.",
    "shortDescription": "Unisex lightweight breathable denim summer hoodie.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Washed Denim",
    "colors": [
      "#1565C0",
      "#222222",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 45
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": false,
    "discount": 15
  },
  {
    "id": "hoodie-denim-summer-smoked",
    "name": "Denim Summer Hoodie - Smoked Black Denim",
    "category": "hoodies",
    "subCategory": "denim-summer-hoodies",
    "price": 4199,
    "description": "Crafted from featherlight summer-weight 6oz cotton denim, enzyme-softened to drape like a cloud with a structured hood and metal eyelets.",
    "shortDescription": "Unisex lightweight breathable denim summer hoodie.",
    "images": [
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Washed Denim",
    "colors": [
      "#1565C0",
      "#222222",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 49
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": false,
    "discount": 10
  },
  {
    "id": "dungaree-heritage-khadi-1",
    "name": "Heritage Khadi Workwear Dungaree",
    "category": "dungarees",
    "subCategory": "dungarees",
    "price": 4299,
    "description": "Rugged medieval utility meets modern street comfort. Made from authentic khadi featuring brass hardware and deep reinforced cargo pockets.",
    "shortDescription": "Unisex authentic khadi dungaree.",
    "images": [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "/images/cargos/cargo 14-1.jpeg",
      "/images/cargos/cargo 14-2.jpeg"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Utility Overalls",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#1565C0"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 38
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 15
  },
  {
    "id": "dungaree-carpenter-denim-2",
    "name": "Carpenter Denim Utility Dungaree",
    "category": "dungarees",
    "subCategory": "dungarees",
    "price": 4499,
    "description": "Rugged medieval utility meets modern street comfort. Made from authentic denim featuring brass hardware and deep reinforced cargo pockets.",
    "shortDescription": "Unisex authentic denim dungaree.",
    "images": [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "/images/cargos/cargo 14-1.jpeg",
      "/images/cargos/cargo 14-2.jpeg",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Utility Overalls",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#1565C0"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 44
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": true,
    "discount": 20
  },
  {
    "id": "dungaree-relaxed-cotton-1",
    "name": "Relaxed Breathable Cotton Dungaree",
    "category": "dungarees",
    "subCategory": "dungarees",
    "price": 3999,
    "description": "Rugged medieval utility meets modern street comfort. Made from authentic cotton featuring brass hardware and deep reinforced cargo pockets.",
    "shortDescription": "Unisex authentic cotton dungaree.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "/images/cargos/cargo 14-1.jpeg",
      "/images/cargos/cargo 14-2.jpeg",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Utility Overalls",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#1565C0"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 50
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 10
  },
  {
    "id": "dungaree-artisanal-khadi-2",
    "name": "Artisanal Handloom Khadi Dungaree",
    "category": "dungarees",
    "subCategory": "dungarees",
    "price": 4299,
    "description": "Rugged medieval utility meets modern street comfort. Made from authentic khadi featuring brass hardware and deep reinforced cargo pockets.",
    "shortDescription": "Unisex authentic khadi dungaree.",
    "images": [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "/images/cargos/cargo 14-1.jpeg",
      "/images/cargos/cargo 14-2.jpeg",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Utility Overalls",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#1565C0"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 56
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-side-button-obsidian",
    "name": "Side-Buttoned Medieval Shirt - Obsidian Linen",
    "category": "medieval-shirts",
    "subCategory": "side-buttoned-shirts",
    "price": 3299,
    "description": "Features an asymmetric diagonal chest placket with handcrafted side buttons inspired by 14th-century royal court robes, redesigned for modern urban life.",
    "shortDescription": "Unisex modern side-buttoned shirt with medieval design.",
    "images": [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Side-Buttoned Asymmetric Placket",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#EAC61B"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 27
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": true,
    "discount": 10
  },
  {
    "id": "shirt-side-button-sand",
    "name": "Side-Buttoned Medieval Shirt - Raw Sand",
    "category": "medieval-shirts",
    "subCategory": "side-buttoned-shirts",
    "price": 3499,
    "description": "Features an asymmetric diagonal chest placket with handcrafted side buttons inspired by 14th-century royal court robes, redesigned for modern urban life.",
    "shortDescription": "Unisex modern side-buttoned shirt with medieval design.",
    "images": [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Side-Buttoned Asymmetric Placket",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#EAC61B"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 31
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-side-button-ivory",
    "name": "Side-Buttoned Medieval Shirt - Ivory Pearl",
    "category": "medieval-shirts",
    "subCategory": "side-buttoned-shirts",
    "price": 3299,
    "description": "Features an asymmetric diagonal chest placket with handcrafted side buttons inspired by 14th-century royal court robes, redesigned for modern urban life.",
    "shortDescription": "Unisex modern side-buttoned shirt with medieval design.",
    "images": [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Side-Buttoned Asymmetric Placket",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#EAC61B"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 35
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-side-button-terracotta",
    "name": "Side-Buttoned Medieval Shirt - Terracotta Clay",
    "category": "medieval-shirts",
    "subCategory": "side-buttoned-shirts",
    "price": 3499,
    "description": "Features an asymmetric diagonal chest placket with handcrafted side buttons inspired by 14th-century royal court robes, redesigned for modern urban life.",
    "shortDescription": "Unisex modern side-buttoned shirt with medieval design.",
    "images": [
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Side-Buttoned Asymmetric Placket",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#EAC61B"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 39
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 20
  },
  {
    "id": "shirt-side-button-marigold",
    "name": "Side-Buttoned Medieval Shirt - Marigold Gold",
    "category": "medieval-shirts",
    "subCategory": "side-buttoned-shirts",
    "price": 3599,
    "description": "Features an asymmetric diagonal chest placket with handcrafted side buttons inspired by 14th-century royal court robes, redesigned for modern urban life.",
    "shortDescription": "Unisex modern side-buttoned shirt with medieval design.",
    "images": [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Side-Buttoned Asymmetric Placket",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#EAC61B"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 43
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-side-button-slate",
    "name": "Side-Buttoned Medieval Shirt - Slate Weathered",
    "category": "medieval-shirts",
    "subCategory": "side-buttoned-shirts",
    "price": 3599,
    "description": "Features an asymmetric diagonal chest placket with handcrafted side buttons inspired by 14th-century royal court robes, redesigned for modern urban life.",
    "shortDescription": "Unisex modern side-buttoned shirt with medieval design.",
    "images": [
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Side-Buttoned Asymmetric Placket",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#EAC61B"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sand",
        "hex": "#ECDBBA"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 47
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "cargo-denim-raw-indigo",
    "name": "Heavyweight Raw Denim Multi-Pocket Cargo",
    "category": "cargos",
    "subCategory": "denim-cargos",
    "price": 3999,
    "description": "Built from premium 12oz denim with tactical 3D bellows pockets, reinforced gussets, and adjustable hem drawstrings for customized stacking.",
    "shortDescription": "Unisex heavy-duty streetwear denim cargo pants.",
    "images": [
      "/images/cargos/cargo 11.jpeg",
      "/images/cargos/cargo 14.jpeg",
      "/images/cargos/cargo 17.jpeg",
      "/images/cargos/cargo 20.jpeg",
      "/images/cargos/cargo 23.jpeg",
      "/images/cargos/cargo 26.jpeg"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Multi-Pocket Denim Cargo",
    "colors": [
      "#1565C0",
      "#000000",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "all-season",
      "summer",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 42
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 15
  },
  {
    "id": "cargo-denim-acid-black",
    "name": "Acid Washed Tactical Denim Cargo",
    "category": "cargos",
    "subCategory": "denim-cargos",
    "price": 4199,
    "description": "Built from premium 12oz denim with tactical 3D bellows pockets, reinforced gussets, and adjustable hem drawstrings for customized stacking.",
    "shortDescription": "Unisex heavy-duty streetwear denim cargo pants.",
    "images": [
      "/images/cargos/cargo 12.jpeg",
      "/images/cargos/cargo 15.jpg",
      "/images/cargos/cargo 18.jpeg",
      "/images/cargos/cargo 21.jpeg",
      "/images/cargos/cargo 24.jpeg",
      "/images/cargos/cargo 27.jpeg"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Multi-Pocket Denim Cargo",
    "colors": [
      "#1565C0",
      "#000000",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "all-season",
      "summer",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 47
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 20
  },
  {
    "id": "cargo-denim-high-rise",
    "name": "High-Rise Wide-Leg Denim Cargo",
    "category": "cargos",
    "subCategory": "denim-cargos",
    "price": 3999,
    "description": "Built from premium 12oz denim with tactical 3D bellows pockets, reinforced gussets, and adjustable hem drawstrings for customized stacking.",
    "shortDescription": "Unisex heavy-duty streetwear denim cargo pants.",
    "images": [
      "/images/cargos/cargo 13.jpeg",
      "/images/cargos/cargo 16.jpeg",
      "/images/cargos/cargo 19.jpeg",
      "/images/cargos/cargo 22.jpeg",
      "/images/cargos/cargo 25.jpeg",
      "/images/cargos/cargo 28.jpeg"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Multi-Pocket Denim Cargo",
    "colors": [
      "#1565C0",
      "#000000",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "all-season",
      "summer",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 52
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 10
  },
  {
    "id": "cargo-denim-relaxed-ocean",
    "name": "Relaxed Fit Indigo Denim Cargo",
    "category": "cargos",
    "subCategory": "denim-cargos",
    "price": 4199,
    "description": "Built from premium 12oz denim with tactical 3D bellows pockets, reinforced gussets, and adjustable hem drawstrings for customized stacking.",
    "shortDescription": "Unisex heavy-duty streetwear denim cargo pants.",
    "images": [
      "/images/cargos/cargo 14.jpeg",
      "/images/cargos/cargo 17.jpeg",
      "/images/cargos/cargo 20.jpeg",
      "/images/cargos/cargo 23.jpeg",
      "/images/cargos/cargo 26.jpeg",
      "/images/cargos/cargo 29.jpeg"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Multi-Pocket Denim Cargo",
    "colors": [
      "#1565C0",
      "#000000",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "all-season",
      "summer",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 57
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 15
  },
  {
    "id": "cargo-denim-baggy-classic",
    "name": "Baggy Streetwear Denim Cargo - Classic Blue",
    "category": "cargos",
    "subCategory": "denim-cargos",
    "price": 4299,
    "description": "Built from premium 12oz denim with tactical 3D bellows pockets, reinforced gussets, and adjustable hem drawstrings for customized stacking.",
    "shortDescription": "Unisex heavy-duty streetwear denim cargo pants.",
    "images": [
      "/images/cargos/cargo 15.jpg",
      "/images/cargos/cargo 18.jpeg",
      "/images/cargos/cargo 21.jpeg",
      "/images/cargos/cargo 24.jpeg",
      "/images/cargos/cargo 27.jpeg",
      "/images/cargos/cargo 30.jpeg"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Multi-Pocket Denim Cargo",
    "colors": [
      "#1565C0",
      "#000000",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "all-season",
      "summer",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 62
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": true,
    "discount": 15
  },
  {
    "id": "cargo-denim-oversized-black",
    "name": "Oversized Washed Black Denim Cargo",
    "category": "cargos",
    "subCategory": "denim-cargos",
    "price": 4299,
    "description": "Built from premium 12oz denim with tactical 3D bellows pockets, reinforced gussets, and adjustable hem drawstrings for customized stacking.",
    "shortDescription": "Unisex heavy-duty streetwear denim cargo pants.",
    "images": [
      "/images/cargos/cargo 16.jpeg",
      "/images/cargos/cargo 19.jpeg",
      "/images/cargos/cargo 22.jpeg",
      "/images/cargos/cargo 25.jpeg",
      "/images/cargos/cargo 28.jpeg",
      "/images/cargos/cargo 1.jpeg"
    ],
    "fabric": "denim",
    "gender": "unisex",
    "pattern": "Multi-Pocket Denim Cargo",
    "colors": [
      "#1565C0",
      "#000000",
      "#4A90E2"
    ],
    "availableColors": [
      {
        "name": "Indigo Denim",
        "hex": "#1565C0"
      },
      {
        "name": "Charcoal Denim",
        "hex": "#222222"
      }
    ],
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "genderSizes": {
      "men": [
        "28",
        "30",
        "32",
        "34",
        "36",
        "38"
      ],
      "women": [
        "24",
        "26",
        "28",
        "30",
        "32",
        "34"
      ]
    },
    "seasons": [
      "all-season",
      "summer",
      "fall"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 67
    },
    "inStock": true,
    "styleType": "Utility",
    "featured": false,
    "discount": 10
  },
  {
    "id": "jacket-medieval-kimono-charcoal",
    "name": "Medieval Summer Kimono Jacket - Charcoal Khadi",
    "category": "jackets",
    "subCategory": "medieval-summer-jackets",
    "price": 4699,
    "description": "An open-front lightweight summer outer layer featuring medieval draped collars, hand-tied cord closures, and breathable loose-weave cotton khadi.",
    "shortDescription": "Unisex lightweight summer jacket with medieval architecture.",
    "images": [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "/images/cargos/cargo 18-1.jpeg"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Kimono / Haori Cut",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 19
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": true,
    "discount": 15
  },
  {
    "id": "jacket-medieval-tunic-flax",
    "name": "Medieval Tunic Summer Jacket - Raw Flax",
    "category": "jackets",
    "subCategory": "medieval-summer-jackets",
    "price": 4899,
    "description": "An open-front lightweight summer outer layer featuring medieval draped collars, hand-tied cord closures, and breathable loose-weave cotton khadi.",
    "shortDescription": "Unisex lightweight summer jacket with medieval architecture.",
    "images": [
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "/images/cargos/cargo 18-1.jpeg",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Kimono / Haori Cut",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 22
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 20
  },
  {
    "id": "jacket-medieval-cropped-sand",
    "name": "Medieval Cropped Summer Jacket - Sand Dunes",
    "category": "jackets",
    "subCategory": "medieval-summer-jackets",
    "price": 4699,
    "description": "An open-front lightweight summer outer layer featuring medieval draped collars, hand-tied cord closures, and breathable loose-weave cotton khadi.",
    "shortDescription": "Unisex lightweight summer jacket with medieval architecture.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "/images/cargos/cargo 18-1.jpeg",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Kimono / Haori Cut",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 25
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "jacket-medieval-draped-ochre",
    "name": "Medieval Draped Summer Jacket - Ochre Gold",
    "category": "jackets",
    "subCategory": "medieval-summer-jackets",
    "price": 4899,
    "description": "An open-front lightweight summer outer layer featuring medieval draped collars, hand-tied cord closures, and breathable loose-weave cotton khadi.",
    "shortDescription": "Unisex lightweight summer jacket with medieval architecture.",
    "images": [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "/images/cargos/cargo 18-1.jpeg",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Kimono / Haori Cut",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 28
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "jacket-medieval-haori-natural",
    "name": "Medieval Open-Front Summer Haori Jacket",
    "category": "jackets",
    "subCategory": "medieval-summer-jackets",
    "price": 4999,
    "description": "An open-front lightweight summer outer layer featuring medieval draped collars, hand-tied cord closures, and breathable loose-weave cotton khadi.",
    "shortDescription": "Unisex lightweight summer jacket with medieval architecture.",
    "images": [
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "/images/cargos/cargo 18-1.jpeg",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Kimono / Haori Cut",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 31
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "jacket-medieval-duster-indigo",
    "name": "Medieval Duster Summer Coat - Deep Indigo",
    "category": "jackets",
    "subCategory": "medieval-summer-jackets",
    "price": 5199,
    "description": "An open-front lightweight summer outer layer featuring medieval draped collars, hand-tied cord closures, and breathable loose-weave cotton khadi.",
    "shortDescription": "Unisex lightweight summer jacket with medieval architecture.",
    "images": [
      "/images/cargos/cargo 18-1.jpeg",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Kimono / Haori Cut",
    "colors": [
      "#ECDBBA",
      "#000000",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 34
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-polo-medieval-forest",
    "name": "Medieval Aesthetic Polo Shirt - Deep Forest",
    "category": "medieval-shirts",
    "subCategory": "polo-neck-medieval-shirts",
    "price": 2899,
    "description": "Reinvented polo silhouette with high standing medieval collar, hidden placket loops, and textured honeycomb breathable cotton knit.",
    "shortDescription": "Unisex polo neck aesthetic shirt with medieval collar.",
    "images": [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Stand-Polo Collar",
    "colors": [
      "#27AE60",
      "#ECDBBA",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Ivory",
        "hex": "#FFF8E1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.7,
      "count": 22
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-polo-medieval-ivory",
    "name": "Medieval Aesthetic Polo Shirt - Antique Ivory",
    "category": "medieval-shirts",
    "subCategory": "polo-neck-medieval-shirts",
    "price": 2999,
    "description": "Reinvented polo silhouette with high standing medieval collar, hidden placket loops, and textured honeycomb breathable cotton knit.",
    "shortDescription": "Unisex polo neck aesthetic shirt with medieval collar.",
    "images": [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Stand-Polo Collar",
    "colors": [
      "#27AE60",
      "#ECDBBA",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Ivory",
        "hex": "#FFF8E1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.7,
      "count": 25
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-polo-medieval-peach",
    "name": "Medieval Aesthetic Polo Shirt - Dusty Peach",
    "category": "medieval-shirts",
    "subCategory": "polo-neck-medieval-shirts",
    "price": 2899,
    "description": "Reinvented polo silhouette with high standing medieval collar, hidden placket loops, and textured honeycomb breathable cotton knit.",
    "shortDescription": "Unisex polo neck aesthetic shirt with medieval collar.",
    "images": [
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Stand-Polo Collar",
    "colors": [
      "#27AE60",
      "#ECDBBA",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Ivory",
        "hex": "#FFF8E1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.7,
      "count": 28
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-polo-medieval-sage",
    "name": "Medieval Aesthetic Polo Shirt - Sage Mist",
    "category": "medieval-shirts",
    "subCategory": "polo-neck-medieval-shirts",
    "price": 2999,
    "description": "Reinvented polo silhouette with high standing medieval collar, hidden placket loops, and textured honeycomb breathable cotton knit.",
    "shortDescription": "Unisex polo neck aesthetic shirt with medieval collar.",
    "images": [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Stand-Polo Collar",
    "colors": [
      "#27AE60",
      "#ECDBBA",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Ivory",
        "hex": "#FFF8E1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.7,
      "count": 31
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 20
  },
  {
    "id": "shirt-polo-medieval-ochre",
    "name": "Medieval Aesthetic Polo Shirt - Sunshine Ochre",
    "category": "medieval-shirts",
    "subCategory": "polo-neck-medieval-shirts",
    "price": 3199,
    "description": "Reinvented polo silhouette with high standing medieval collar, hidden placket loops, and textured honeycomb breathable cotton knit.",
    "shortDescription": "Unisex polo neck aesthetic shirt with medieval collar.",
    "images": [
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Stand-Polo Collar",
    "colors": [
      "#27AE60",
      "#ECDBBA",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Ivory",
        "hex": "#FFF8E1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.7,
      "count": 34
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-polo-medieval-black",
    "name": "Medieval Aesthetic Polo Shirt - Monolith Black",
    "category": "medieval-shirts",
    "subCategory": "polo-neck-medieval-shirts",
    "price": 3199,
    "description": "Reinvented polo silhouette with high standing medieval collar, hidden placket loops, and textured honeycomb breathable cotton knit.",
    "shortDescription": "Unisex polo neck aesthetic shirt with medieval collar.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Stand-Polo Collar",
    "colors": [
      "#27AE60",
      "#ECDBBA",
      "#000000"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Ivory",
        "hex": "#FFF8E1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.7,
      "count": 37
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "tshirt-baggy-medieval-fortress",
    "name": "Casual Baggy T-Shirt - Fortress Glyph Print",
    "category": "medieval-shirts",
    "subCategory": "medieval-print-baggy-tshirts",
    "price": 2299,
    "description": "Heavyweight 280 GSM oversized streetwear t-shirt with drop shoulders and authentic medieval screen-printed graphics with puff ink accents.",
    "shortDescription": "Unisex oversized baggy t-shirt with medieval graphic prints.",
    "images": [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Graphic Screenprint",
    "colors": [
      "#000000",
      "#FFFFFF",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 64
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 10
  },
  {
    "id": "tshirt-baggy-medieval-warrior",
    "name": "Casual Baggy T-Shirt - Medieval Warrior Script",
    "category": "medieval-shirts",
    "subCategory": "medieval-print-baggy-tshirts",
    "price": 2499,
    "description": "Heavyweight 280 GSM oversized streetwear t-shirt with drop shoulders and authentic medieval screen-printed graphics with puff ink accents.",
    "shortDescription": "Unisex oversized baggy t-shirt with medieval graphic prints.",
    "images": [
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Graphic Screenprint",
    "colors": [
      "#000000",
      "#FFFFFF",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 71
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 15
  },
  {
    "id": "tshirt-baggy-medieval-yantra",
    "name": "Casual Baggy T-Shirt - Celestial Yantra Print",
    "category": "medieval-shirts",
    "subCategory": "medieval-print-baggy-tshirts",
    "price": 2299,
    "description": "Heavyweight 280 GSM oversized streetwear t-shirt with drop shoulders and authentic medieval screen-printed graphics with puff ink accents.",
    "shortDescription": "Unisex oversized baggy t-shirt with medieval graphic prints.",
    "images": [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Graphic Screenprint",
    "colors": [
      "#000000",
      "#FFFFFF",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 78
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 10
  },
  {
    "id": "tshirt-baggy-medieval-botanical",
    "name": "Casual Baggy T-Shirt - Ancient Botanical Motif",
    "category": "medieval-shirts",
    "subCategory": "medieval-print-baggy-tshirts",
    "price": 2499,
    "description": "Heavyweight 280 GSM oversized streetwear t-shirt with drop shoulders and authentic medieval screen-printed graphics with puff ink accents.",
    "shortDescription": "Unisex oversized baggy t-shirt with medieval graphic prints.",
    "images": [
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Graphic Screenprint",
    "colors": [
      "#000000",
      "#FFFFFF",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 85
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 20
  },
  {
    "id": "tshirt-baggy-medieval-arch",
    "name": "Casual Baggy T-Shirt - Esharo Medieval Arch",
    "category": "medieval-shirts",
    "subCategory": "medieval-print-baggy-tshirts",
    "price": 2599,
    "description": "Heavyweight 280 GSM oversized streetwear t-shirt with drop shoulders and authentic medieval screen-printed graphics with puff ink accents.",
    "shortDescription": "Unisex oversized baggy t-shirt with medieval graphic prints.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Graphic Screenprint",
    "colors": [
      "#000000",
      "#FFFFFF",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 92
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": true,
    "discount": 15
  },
  {
    "id": "tshirt-baggy-medieval-calligraphy",
    "name": "Casual Baggy T-Shirt - Historic Manuscript Calligraphy",
    "category": "medieval-shirts",
    "subCategory": "medieval-print-baggy-tshirts",
    "price": 2599,
    "description": "Heavyweight 280 GSM oversized streetwear t-shirt with drop shoulders and authentic medieval screen-printed graphics with puff ink accents.",
    "shortDescription": "Unisex oversized baggy t-shirt with medieval graphic prints.",
    "images": [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Graphic Screenprint",
    "colors": [
      "#000000",
      "#FFFFFF",
      "#FFD93D"
    ],
    "availableColors": [
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Obsidian Black",
        "hex": "#000000"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.9,
      "count": 99
    },
    "inStock": true,
    "styleType": "Streetwear",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-unique-neck-cross-collar",
    "name": "Asymmetric Cross-Collar Khadi Shirt - Raw White",
    "category": "medieval-shirts",
    "subCategory": "unique-neck-khadi-shirts",
    "price": 3499,
    "description": "Showcasing bespoke architectural necklines adapted from medieval court attire. Handwoven from 100% organic khadi with natural wood buttons.",
    "shortDescription": "Unisex unique architectural neckline shirt in organic khadi.",
    "images": [
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Unique Architectural Collar",
    "colors": [
      "#ECDBBA",
      "#FFF7F0",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Linen Cream",
        "hex": "#FFF7F0"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 5.0,
      "count": 31
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": true,
    "discount": 10
  },
  {
    "id": "shirt-unique-neck-notch-mandarin",
    "name": "Mandarinate Notch-Neck Khadi Shirt - Cocoa Earth",
    "category": "medieval-shirts",
    "subCategory": "unique-neck-khadi-shirts",
    "price": 3699,
    "description": "Showcasing bespoke architectural necklines adapted from medieval court attire. Handwoven from 100% organic khadi with natural wood buttons.",
    "shortDescription": "Unisex unique architectural neckline shirt in organic khadi.",
    "images": [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Unique Architectural Collar",
    "colors": [
      "#ECDBBA",
      "#FFF7F0",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Linen Cream",
        "hex": "#FFF7F0"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 5.0,
      "count": 35
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-unique-neck-overlap-keyhole",
    "name": "Overlap Keyhole-Neck Khadi Shirt - Deep Olive",
    "category": "medieval-shirts",
    "subCategory": "unique-neck-khadi-shirts",
    "price": 3699,
    "description": "Showcasing bespoke architectural necklines adapted from medieval court attire. Handwoven from 100% organic khadi with natural wood buttons.",
    "shortDescription": "Unisex unique architectural neckline shirt in organic khadi.",
    "images": [
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Unique Architectural Collar",
    "colors": [
      "#ECDBBA",
      "#FFF7F0",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Linen Cream",
        "hex": "#FFF7F0"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 5.0,
      "count": 39
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 20
  },
  {
    "id": "shirt-unique-neck-split-mandarin",
    "name": "Split V-Mandarin Khadi Shirt - Pearl Linen",
    "category": "medieval-shirts",
    "subCategory": "unique-neck-khadi-shirts",
    "price": 3499,
    "description": "Showcasing bespoke architectural necklines adapted from medieval court attire. Handwoven from 100% organic khadi with natural wood buttons.",
    "shortDescription": "Unisex unique architectural neckline shirt in organic khadi.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Unique Architectural Collar",
    "colors": [
      "#ECDBBA",
      "#FFF7F0",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Linen Cream",
        "hex": "#FFF7F0"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 5.0,
      "count": 43
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-unique-neck-angrakha-wrap",
    "name": "Angrakha Wrap-Neck Khadi Shirt - Desert Terracotta",
    "category": "medieval-shirts",
    "subCategory": "unique-neck-khadi-shirts",
    "price": 3699,
    "description": "Showcasing bespoke architectural necklines adapted from medieval court attire. Handwoven from 100% organic khadi with natural wood buttons.",
    "shortDescription": "Unisex unique architectural neckline shirt in organic khadi.",
    "images": [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Unique Architectural Collar",
    "colors": [
      "#ECDBBA",
      "#FFF7F0",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Linen Cream",
        "hex": "#FFF7F0"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 5.0,
      "count": 47
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-unique-neck-cowl-drape",
    "name": "Cowl Drape-Neck Khadi Shirt - Sand Ecru",
    "category": "medieval-shirts",
    "subCategory": "unique-neck-khadi-shirts",
    "price": 3699,
    "description": "Showcasing bespoke architectural necklines adapted from medieval court attire. Handwoven from 100% organic khadi with natural wood buttons.",
    "shortDescription": "Unisex unique architectural neckline shirt in organic khadi.",
    "images": [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Unique Architectural Collar",
    "colors": [
      "#ECDBBA",
      "#FFF7F0",
      "#8D6E63"
    ],
    "availableColors": [
      {
        "name": "Khadi Sand",
        "hex": "#ECDBBA"
      },
      {
        "name": "Linen Cream",
        "hex": "#FFF7F0"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": true,
    "reviews": {
      "rating": 5.0,
      "count": 51
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 20
  },
  {
    "id": "shirt-henley-medieval-stone",
    "name": "Medieval Print Henley Shirt - Stone Heather",
    "category": "medieval-shirts",
    "subCategory": "henley-medieval-shirts",
    "price": 2799,
    "description": "Classic 3-button Henley neckline augmented with distressed medieval emblem block-printing across the chest and upper yoke.",
    "shortDescription": "Unisex breathable Henley shirt with medieval block prints.",
    "images": [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Henley Neck with Medieval Print",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#FF5A5F"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Parchment",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 28
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-henley-medieval-indigo",
    "name": "Medieval Print Henley Shirt - Indigo Seal",
    "category": "medieval-shirts",
    "subCategory": "henley-medieval-shirts",
    "price": 2999,
    "description": "Classic 3-button Henley neckline augmented with distressed medieval emblem block-printing across the chest and upper yoke.",
    "shortDescription": "Unisex breathable Henley shirt with medieval block prints.",
    "images": [
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Henley Neck with Medieval Print",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#FF5A5F"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Parchment",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 31
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-henley-medieval-terracotta",
    "name": "Medieval Print Henley Shirt - Terracotta Motif",
    "category": "medieval-shirts",
    "subCategory": "henley-medieval-shirts",
    "price": 2799,
    "description": "Classic 3-button Henley neckline augmented with distressed medieval emblem block-printing across the chest and upper yoke.",
    "shortDescription": "Unisex breathable Henley shirt with medieval block prints.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Henley Neck with Medieval Print",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#FF5A5F"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Parchment",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 34
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-henley-medieval-parchment",
    "name": "Medieval Print Henley Shirt - Cream Parchment",
    "category": "medieval-shirts",
    "subCategory": "henley-medieval-shirts",
    "price": 2999,
    "description": "Classic 3-button Henley neckline augmented with distressed medieval emblem block-printing across the chest and upper yoke.",
    "shortDescription": "Unisex breathable Henley shirt with medieval block prints.",
    "images": [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Henley Neck with Medieval Print",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#FF5A5F"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Parchment",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 37
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 20
  },
  {
    "id": "shirt-henley-medieval-amber",
    "name": "Medieval Print Henley Shirt - Amber Sunburst",
    "category": "medieval-shirts",
    "subCategory": "henley-medieval-shirts",
    "price": 3199,
    "description": "Classic 3-button Henley neckline augmented with distressed medieval emblem block-printing across the chest and upper yoke.",
    "shortDescription": "Unisex breathable Henley shirt with medieval block prints.",
    "images": [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Henley Neck with Medieval Print",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#FF5A5F"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Parchment",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 40
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-henley-medieval-obsidian",
    "name": "Medieval Print Henley Shirt - Obsidian Rune",
    "category": "medieval-shirts",
    "subCategory": "henley-medieval-shirts",
    "price": 3199,
    "description": "Classic 3-button Henley neckline augmented with distressed medieval emblem block-printing across the chest and upper yoke.",
    "shortDescription": "Unisex breathable Henley shirt with medieval block prints.",
    "images": [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Henley Neck with Medieval Print",
    "colors": [
      "#000000",
      "#ECDBBA",
      "#FF5A5F"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Parchment",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.8,
      "count": 43
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-kdrama-drop-shoulder",
    "name": "K-Drama Oversized Drop-Shoulder Shirt - Crisp White",
    "category": "medieval-shirts",
    "subCategory": "k-drama-shirts",
    "price": 3399,
    "description": "Effortless Seoul streetwear aesthetic with exaggerated relaxed proportions, fluid drape, and clean minimalist plackets inspired by modern K-dramas.",
    "shortDescription": "Unisex oversized flowing K-drama style streetwear shirt.",
    "images": [
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Minimalist Oversized Flowing Drape",
    "colors": [
      "#FFFFFF",
      "#D8D9CF",
      "#F9F6F1"
    ],
    "availableColors": [
      {
        "name": "Crisp White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Linen Beige",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.9,
      "count": 52
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": true,
    "discount": 10
  },
  {
    "id": "shirt-kdrama-camp-collar",
    "name": "K-Drama Flowing Camp-Collar Shirt - Pastel Sage",
    "category": "medieval-shirts",
    "subCategory": "k-drama-shirts",
    "price": 3599,
    "description": "Effortless Seoul streetwear aesthetic with exaggerated relaxed proportions, fluid drape, and clean minimalist plackets inspired by modern K-dramas.",
    "shortDescription": "Unisex oversized flowing K-drama style streetwear shirt.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Minimalist Oversized Flowing Drape",
    "colors": [
      "#FFFFFF",
      "#D8D9CF",
      "#F9F6F1"
    ],
    "availableColors": [
      {
        "name": "Crisp White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Linen Beige",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.9,
      "count": 60
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": false,
    "discount": 15
  },
  {
    "id": "shirt-kdrama-silky-cotton",
    "name": "K-Drama Boyfriend Silky Cotton Shirt - Soft Lilac",
    "category": "medieval-shirts",
    "subCategory": "k-drama-shirts",
    "price": 3399,
    "description": "Effortless Seoul streetwear aesthetic with exaggerated relaxed proportions, fluid drape, and clean minimalist plackets inspired by modern K-dramas.",
    "shortDescription": "Unisex oversized flowing K-drama style streetwear shirt.",
    "images": [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Minimalist Oversized Flowing Drape",
    "colors": [
      "#FFFFFF",
      "#D8D9CF",
      "#F9F6F1"
    ],
    "availableColors": [
      {
        "name": "Crisp White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Linen Beige",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.9,
      "count": 68
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": false,
    "discount": 10
  },
  {
    "id": "shirt-kdrama-minimalist-linen",
    "name": "K-Drama Oversized Minimalist Shirt - Linen Beige",
    "category": "medieval-shirts",
    "subCategory": "k-drama-shirts",
    "price": 3599,
    "description": "Effortless Seoul streetwear aesthetic with exaggerated relaxed proportions, fluid drape, and clean minimalist plackets inspired by modern K-dramas.",
    "shortDescription": "Unisex oversized flowing K-drama style streetwear shirt.",
    "images": [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Minimalist Oversized Flowing Drape",
    "colors": [
      "#FFFFFF",
      "#D8D9CF",
      "#F9F6F1"
    ],
    "availableColors": [
      {
        "name": "Crisp White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Linen Beige",
        "hex": "#F9F6F1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer",
      "spring",
      "all-season"
    ],
    "customizable": false,
    "reviews": {
      "rating": 4.9,
      "count": 76
    },
    "inStock": true,
    "styleType": "Contemporary",
    "featured": false,
    "discount": 20
  },
  {
    "id": "tank-hooded-shadow-black",
    "name": "Hooded Medieval Cut Tank Top - Shadow Black",
    "category": "tank-tops",
    "subCategory": "medieval-tank-tops-hooded",
    "price": 2299,
    "description": "Designed with an attached sleeveless deep cowl hood for dramatic medieval street style. Handcrafted from breathable cotton khadi jersey.",
    "shortDescription": "Unisex medieval cut hooded summer tank top.",
    "images": [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Hooded Cut",
    "colors": [
      "#000000",
      "#FFD93D",
      "#ECDBBA"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 16
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": true,
    "discount": 10
  },
  {
    "id": "tank-hooded-raw-ecru",
    "name": "Hooded Medieval Cut Tank Top - Raw Khadi Ecru",
    "category": "tank-tops",
    "subCategory": "medieval-tank-tops-hooded",
    "price": 2499,
    "description": "Designed with an attached sleeveless deep cowl hood for dramatic medieval street style. Handcrafted from breathable cotton khadi jersey.",
    "shortDescription": "Unisex medieval cut hooded summer tank top.",
    "images": [
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Hooded Cut",
    "colors": [
      "#000000",
      "#FFD93D",
      "#ECDBBA"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 18
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "tank-hooded-marigold-ochre",
    "name": "Hooded Medieval Cut Tank Top - Marigold Ochre",
    "category": "tank-tops",
    "subCategory": "medieval-tank-tops-hooded",
    "price": 2299,
    "description": "Designed with an attached sleeveless deep cowl hood for dramatic medieval street style. Handcrafted from breathable cotton khadi jersey.",
    "shortDescription": "Unisex medieval cut hooded summer tank top.",
    "images": [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Hooded Cut",
    "colors": [
      "#000000",
      "#FFD93D",
      "#ECDBBA"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 20
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "tank-hooded-coral-dust",
    "name": "Hooded Medieval Cut Tank Top - Coral Dust",
    "category": "tank-tops",
    "subCategory": "medieval-tank-tops-hooded",
    "price": 2499,
    "description": "Designed with an attached sleeveless deep cowl hood for dramatic medieval street style. Handcrafted from breathable cotton khadi jersey.",
    "shortDescription": "Unisex medieval cut hooded summer tank top.",
    "images": [
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Hooded Cut",
    "colors": [
      "#000000",
      "#FFD93D",
      "#ECDBBA"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 22
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 20
  },
  {
    "id": "tank-simple-deep-slate",
    "name": "Simple Medieval Raw-Edge Tank Top - Deep Slate",
    "category": "tank-tops",
    "subCategory": "medieval-tank-tops-simple",
    "price": 1899,
    "description": "Minimal raw-cut medieval armholes with drop hemlines for peak summer coolness. Handcrafted from breathable cotton khadi jersey.",
    "shortDescription": "Unisex medieval cut simple summer tank top.",
    "images": [
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Simple Cut",
    "colors": [
      "#000000",
      "#FFD93D",
      "#ECDBBA"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 24
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "tank-simple-sand-canvas",
    "name": "Simple Medieval Raw-Edge Tank Top - Sand Canvas",
    "category": "tank-tops",
    "subCategory": "medieval-tank-tops-simple",
    "price": 1999,
    "description": "Minimal raw-cut medieval armholes with drop hemlines for peak summer coolness. Handcrafted from breathable cotton khadi jersey.",
    "shortDescription": "Unisex medieval cut simple summer tank top.",
    "images": [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Simple Cut",
    "colors": [
      "#000000",
      "#FFD93D",
      "#ECDBBA"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 26
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  },
  {
    "id": "tank-simple-linen-cream",
    "name": "Simple Medieval Raw-Edge Tank Top - Warm Linen Cream",
    "category": "tank-tops",
    "subCategory": "medieval-tank-tops-simple",
    "price": 1899,
    "description": "Minimal raw-cut medieval armholes with drop hemlines for peak summer coolness. Handcrafted from breathable cotton khadi jersey.",
    "shortDescription": "Unisex medieval cut simple summer tank top.",
    "images": [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    "fabric": "cotton",
    "gender": "unisex",
    "pattern": "Medieval Simple Cut",
    "colors": [
      "#000000",
      "#FFD93D",
      "#ECDBBA"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 28
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 10
  },
  {
    "id": "tank-simple-muted-moss",
    "name": "Simple Medieval Raw-Edge Tank Top - Muted Moss",
    "category": "tank-tops",
    "subCategory": "medieval-tank-tops-simple",
    "price": 1999,
    "description": "Minimal raw-cut medieval armholes with drop hemlines for peak summer coolness. Handcrafted from breathable cotton khadi jersey.",
    "shortDescription": "Unisex medieval cut simple summer tank top.",
    "images": [
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6311661/pexels-photo-6311661.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
    ],
    "fabric": "khadi",
    "gender": "unisex",
    "pattern": "Medieval Simple Cut",
    "colors": [
      "#000000",
      "#FFD93D",
      "#ECDBBA"
    ],
    "availableColors": [
      {
        "name": "Obsidian",
        "hex": "#000000"
      },
      {
        "name": "Sunshine Yellow",
        "hex": "#FFD93D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "genderSizes": {
      "men": [
        "S",
        "M",
        "L",
        "XL",
        "XXL"
      ],
      "women": [
        "XS",
        "S",
        "M",
        "L",
        "XL"
      ]
    },
    "seasons": [
      "summer"
    ],
    "customizable": true,
    "reviews": {
      "rating": 4.8,
      "count": 30
    },
    "inStock": true,
    "styleType": "Medieval",
    "featured": false,
    "discount": 15
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  if (category === 'medieval-khadi' || category === 'medieval-shirts' || category === 'shirts') {
    return products.filter(p => p.category === 'medieval-shirts');
  }
  return products.filter(product => product.category === category);
};
