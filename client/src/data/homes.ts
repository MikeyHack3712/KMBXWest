export interface HomeData {
  id: string;
  name: string;
  description: string;
  type: 'modular' | 'container';
  category: 'studio' | 'family' | 'luxury' | 'commercial';
  architecturalStyle: 'suburban' | 'craftsman' | 'farmhouse' | 'contemporary' | 'traditional' | 'ranch' | 'colonial' | 'modern';
  size: 'small' | 'medium' | 'large' | 'xl';
  price: number; // Keep for backend use, but don't display on frontend
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  image: string;
  features: string[];
  deliveryTime: string;
  energyRating: string;
  customizable: boolean;
}

export const homes: HomeData[] = [
  // SUBURBAN TRADITIONAL HOMES
  {
    id: 'm1',
    name: 'Colonial Revival',
    description: 'Classic American colonial design with symmetrical facade and traditional charm that feels like home.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'colonial',
    size: 'medium',
    price: 185000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1450,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Formal Dining Room', 'Covered Front Porch', 'Traditional Crown Molding', 'Hardwood Floors'],
    deliveryTime: '10-14 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm2',
    name: 'Suburban Ranch',
    description: 'Single-story ranch home with open floor plan and easy living that blends seamlessly into any neighborhood.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'ranch',
    size: 'medium',
    price: 165000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1350,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Attached Garage', 'Spacious Living Room', 'Private Master Suite', 'Landscaped Yard'],
    deliveryTime: '8-12 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm3',
    name: 'Traditional Two-Story',
    description: 'Timeless two-story design with classic proportions and elegant details that neighbors will admire.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'traditional',
    size: 'large',
    price: 215000,
    bedrooms: 4,
    bathrooms: 2.5,
    squareFeet: 1850,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Two-Story Entry', 'Family Room with Fireplace', 'Upstairs Laundry', 'Formal Living Room'],
    deliveryTime: '12-16 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm4',
    name: 'Contemporary Split-Level',
    description: 'Modern interpretation of the split-level design with clean lines and functional spaces.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'contemporary',
    size: 'medium',
    price: 155000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1250,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Multi-Level Living', 'Open Kitchen Design', 'Private Bedrooms', 'Finished Lower Level'],
    deliveryTime: '10-14 weeks',
    energyRating: 'A+',
    customizable: true
  },

  // CRAFTSMAN STYLE HOMES
  {
    id: 'm5',
    name: 'Craftsman Bungalow',
    description: 'Arts and Crafts inspired home with rich wood details and cozy front porch perfect for evening relaxation.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'craftsman',
    size: 'medium',
    price: 175000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1400,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Exposed Wood Beams', 'Built-in Cabinetry', 'Stone Fireplace', 'Covered Porch'],
    deliveryTime: '12-16 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm6',
    name: 'Prairie Style',
    description: 'Inspired by Frank Lloyd Wright with horizontal lines and natural materials that complement the landscape.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'craftsman',
    size: 'large',
    price: 195000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1650,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Overhanging Eaves', 'Natural Stone Accents', 'Open Floor Plan', 'Large Windows'],
    deliveryTime: '14-18 weeks',
    energyRating: 'A+',
    customizable: true
  },

  // FARMHOUSE MODERN HOMES
  {
    id: 'm7',
    name: 'Modern Farmhouse',
    description: 'Contemporary take on farmhouse living with board and batten siding and a welcoming front porch.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'farmhouse',
    size: 'large',
    price: 205000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 1950,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Shiplap Walls', 'Farmhouse Sink', 'Wide Plank Flooring', 'Barn Door Details'],
    deliveryTime: '12-16 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm8',
    name: 'Rustic Contemporary',
    description: 'Blend of rustic charm and modern convenience with natural materials and clean design.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'farmhouse',
    size: 'medium',
    price: 185000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1500,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Exposed Beams', 'Stone Accent Wall', 'Vaulted Ceilings', 'Mudroom Entry'],
    deliveryTime: '10-14 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm9',
    name: 'Country Cottage',
    description: 'Charming cottage design with picket fence appeal and thoughtful details throughout.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'farmhouse',
    size: 'small',
    price: 145000,
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1100,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Cozy Breakfast Nook', 'Garden Window', 'Wrap-Around Porch', 'Cottage Garden'],
    deliveryTime: '8-12 weeks',
    energyRating: 'A+',
    customizable: true
  },

  // LUXURY SHOWCASE HOMES
  {
    id: 'm10',
    name: 'Executive Colonial',
    description: 'Luxury colonial estate with grand foyer and sophisticated appointments that command respect.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'colonial',
    size: 'xl',
    price: 385000,
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 3200,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Grand Foyer', 'Gourmet Kitchen', 'Master Wing', 'Home Office', 'Three-Car Garage'],
    deliveryTime: '16-20 weeks',
    energyRating: 'A++',
    customizable: true
  },
  {
    id: 'm11',
    name: 'Luxury Contemporary',
    description: 'Stunning contemporary design with floor-to-ceiling windows and premium finishes throughout.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'contemporary',
    size: 'xl',
    price: 425000,
    bedrooms: 4,
    bathrooms: 4,
    squareFeet: 2850,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Floor-to-Ceiling Windows', 'Wine Cellar', 'Spa Master Bath', 'Home Theater', 'Infinity Pool Ready'],
    deliveryTime: '18-22 weeks',
    energyRating: 'A++',
    customizable: true
  },
  {
    id: 'm12',
    name: 'Estate Farmhouse',
    description: 'Luxury farmhouse with all the charm of country living and the amenities of modern luxury.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'farmhouse',
    size: 'xl',
    price: 395000,
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 3100,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Chef\'s Kitchen', 'Barn Door Features', 'Master Retreat', 'Guest Suite', 'Outdoor Kitchen'],
    deliveryTime: '16-20 weeks',
    energyRating: 'A++',
    customizable: true
  },

  // STARTER HOMES
  {
    id: 'm13',
    name: 'Starter Ranch',
    description: 'Perfect first home with traditional ranch styling and modern efficiency.',
    type: 'modular',
    category: 'studio',
    architecturalStyle: 'ranch',
    size: 'small',
    price: 125000,
    bedrooms: 2,
    bathrooms: 1,
    squareFeet: 950,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Open Living Space', 'Single-Level Living', 'Covered Patio', 'Energy Efficient'],
    deliveryTime: '6-10 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm14',
    name: 'Compact Colonial',
    description: 'Traditional colonial styling in a compact footprint perfect for small lots or starter families.',
    type: 'modular',
    category: 'studio',
    architecturalStyle: 'colonial',
    size: 'small',
    price: 135000,
    bedrooms: 2,
    bathrooms: 1.5,
    squareFeet: 1050,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Traditional Styling', 'Formal Entry', 'Dining Area', 'Upstairs Bedrooms'],
    deliveryTime: '8-12 weeks',
    energyRating: 'A+',
    customizable: true
  },

  // MODERN CONTAINER HOMES (Updated for visual appeal)
  {
    id: 'c1',
    name: 'Contemporary Container',
    description: 'Sleek container design that looks nothing like shipping containers - modern architecture at its finest.',
    type: 'container',
    category: 'studio',
    architecturalStyle: 'modern',
    size: 'small',
    price: 95000,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 650,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Floor-to-Ceiling Glass', 'Rooftop Deck', 'Modern Kitchen', 'Smart Home Technology'],
    deliveryTime: '6-8 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'c2',
    name: 'Modern Multi-Container',
    description: 'Innovative multi-container design that resembles a luxury modern home with clean architectural lines.',
    type: 'container',
    category: 'family',
    architecturalStyle: 'modern',
    size: 'medium',
    price: 165000,
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1200,
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Integrated Design', 'Private Courtyards', 'Modern Finishes', 'Sustainable Materials'],
    deliveryTime: '8-12 weeks',
    energyRating: 'A+',
    customizable: true
  }
];