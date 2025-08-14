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
  // FEATURED PROJECT - HERO HOME
  {
    id: 'm0',
    name: 'Contemporary Design',
    description: 'Modern two-story modular home featuring expansive glass walls, warm wood accents, and contemporary architectural design with outdoor living spaces.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'contemporary',
    size: 'large',
    price: 285000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2200,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Floor-to-Ceiling Windows', 'Outdoor Decking', 'Modern Open Plan', 'Integrated Landscaping', 'Energy-Efficient Design'],
    deliveryTime: '16-20 weeks',
    energyRating: 'A+',
    customizable: true
  },
  // SUBURBAN TRADITIONAL HOMES
  {
    id: 'm1',
    name: 'Colonial Style',
    description: 'Two-story colonial home with symmetrical facade, covered front porch, and traditional shutters.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'colonial',
    size: 'medium',
    price: 185000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1450,
    image: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Formal Dining Room', 'Covered Front Porch', 'Traditional Crown Molding', 'Hardwood Floors'],
    deliveryTime: '10-14 weeks',
    energyRating: 'A+',
    customizable: true
  },

  {
    id: 'm3',
    name: 'Indoor-Outdoor Design',
    description: 'Modular home featuring seamless indoor-outdoor design with floor-to-ceiling windows, contemporary furnishings, and integrated outdoor spaces.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'traditional',
    size: 'large',
    price: 215000,
    bedrooms: 4,
    bathrooms: 2.5,
    squareFeet: 1850,
    image: 'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Two-Story Entry', 'Family Room with Fireplace', 'Upstairs Laundry', 'Formal Living Room'],
    deliveryTime: '12-16 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm4',
    name: 'Modern Kitchen Design',
    description: 'Modular home showcasing contemporary kitchen design with crisp white cabinetry, stainless steel appliances, and statement pendant lighting.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'contemporary',
    size: 'medium',
    price: 155000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1250,
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Multi-Level Living', 'Open Kitchen Design', 'Private Bedrooms', 'Finished Lower Level'],
    deliveryTime: '10-14 weeks',
    energyRating: 'A+',
    customizable: true
  },

  // CRAFTSMAN STYLE HOMES

  {
    id: 'm6',
    name: 'Craftsman Style',
    description: 'Prairie-style home with horizontal lines, overhanging eaves, and natural stone accents.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'craftsman',
    size: 'large',
    price: 195000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1650,
    image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Overhanging Eaves', 'Natural Stone Accents', 'Open Floor Plan', 'Large Windows'],
    deliveryTime: '14-18 weeks',
    energyRating: 'A+',
    customizable: true
  },

  // FARMHOUSE MODERN HOMES


  // LUXURY SHOWCASE HOMES
  {
    id: 'm10',
    name: 'Contemporary Luxury',
    description: 'Contemporary luxury home with floor-to-ceiling windows, flat roof, and modern geometric design.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'contemporary',
    size: 'xl',
    price: 285000,
    bedrooms: 4,
    bathrooms: 4,
    squareFeet: 2850,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Floor-to-Ceiling Windows', 'Wine Cellar', 'Spa Master Bath', 'Home Theater', 'Infinity Pool Ready'],
    deliveryTime: '18-22 weeks',
    energyRating: 'A++',
    customizable: true
  },

  // COMPACT STUDIO HOMES



  // MODERN ARCHITECTURAL HOMES
  {
    id: 'phoebe',
    name: 'Modern Multi-Level',
    description: 'Contemporary two-story home with clean lines, extensive windows, and multiple outdoor decks.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'contemporary',
    size: 'large',
    price: 325000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2400,
    image: '/images/phoebe.webp',
    features: ['Multiple Decks', 'Floor-to-Ceiling Windows', 'Open Concept', 'Modern Design'],
    deliveryTime: '16-20 weeks',
    energyRating: 'A++',
    customizable: true
  },
  {
    id: 'adudio',
    name: 'Contemporary Single-Story',
    description: 'Modern single-story home with wood accents, covered patio, and contemporary design.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'contemporary',
    size: 'medium',
    price: 245000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1650,
    image: '/images/adudio.webp',
    features: ['Wood Accents', 'Covered Patio', 'Open Layout', 'Modern Styling'],
    deliveryTime: '12-16 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'luna',
    name: 'Modern Farmhouse',
    description: 'Modern farmhouse with metal roof, covered porch, and stone pathway entrance.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'farmhouse',
    size: 'large',
    price: 285000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2100,
    image: '/images/luna.webp',
    features: ['Metal Roof', 'Covered Porch', 'Stone Walkway', 'Modern Farmhouse Style'],
    deliveryTime: '14-18 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'haumea',
    name: 'Spanish Colonial',
    description: 'Spanish colonial style home with clay tile roof, stucco exterior, and attached garage.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'traditional',
    size: 'large',
    price: 315000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2300,
    image: '/images/haumea.webp',
    features: ['Clay Tile Roof', 'Stucco Exterior', 'Attached Garage', 'Spanish Colonial Style'],
    deliveryTime: '16-20 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'summer',
    name: 'Estate Design',
    description: 'Large contemporary estate with multiple dormers, extensive windows, and dual garage.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'contemporary',
    size: 'xl',
    price: 385000,
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 3100,
    image: '/images/summer.webp',
    features: ['Multiple Dormers', 'Dual Garage', 'Estate Design', 'Premium Finishes'],
    deliveryTime: '18-24 weeks',
    energyRating: 'A++',
    customizable: true
  },
  {
    id: 'spicebush',
    name: 'Contemporary Ranch',
    description: 'Modern single-story home with dark vertical siding, large windows, and clean lines.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'contemporary',
    size: 'large',
    price: 295000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2000,
    image: '/images/spicebush.webp',
    features: ['Vertical Siding', 'Large Windows', 'Single-Story Living', 'Contemporary Design'],
    deliveryTime: '14-18 weeks',
    energyRating: 'A++',
    customizable: true
  },
  {
    id: 'sierra',
    name: 'Modern Ranch',
    description: 'Contemporary single-story home with mixed materials, central entry, and attached garage.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'contemporary',
    size: 'large',
    price: 275000,
    bedrooms: 3,
    bathrooms: 2.5,
    squareFeet: 1900,
    image: '/images/sierra.webp',
    features: ['Mixed Materials', 'Central Entry', 'Attached Garage', 'Modern Design'],
    deliveryTime: '12-16 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm15',
    name: 'Studio Loft',
    description: 'Modern loft with high ceilings, industrial finishes, and urban design.',
    type: 'modular',
    category: 'studio',
    architecturalStyle: 'modern',
    size: 'small',
    price: 145000,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 850,
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['High Ceilings', 'Industrial Finishes', 'Open Layout', 'Urban Design'],
    deliveryTime: '8-12 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'adudio624',
    name: 'Contemporary Tropical',
    description: 'Modern two-story home with wood siding, stone accents, and large windows surrounded by tropical landscaping.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'contemporary',
    size: 'large',
    price: 320000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2400,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Wood Siding', 'Stone Accents', 'Large Windows', 'Tropical Design', 'Modern Architecture'],
    deliveryTime: '16-20 weeks',
    energyRating: 'A+',
    customizable: true
  }
];