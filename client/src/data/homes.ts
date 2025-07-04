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
    image: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Exposed Beams', 'Stone Accent Wall', 'Vaulted Ceilings', 'Mudroom Entry'],
    deliveryTime: '10-14 weeks',
    energyRating: 'A+',
    customizable: true
  },

  // LUXURY SHOWCASE HOMES
  {
    id: 'm9',
    name: 'Executive Estate',
    description: 'Impressive luxury home with grand architectural details perfect for entertaining and family living.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'traditional',
    size: 'xl',
    price: 295000,
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 3200,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Grand Foyer', 'Gourmet Kitchen', 'Master Wing', 'Home Office', 'Three-Car Garage'],
    deliveryTime: '16-20 weeks',
    energyRating: 'A++',
    customizable: true
  },
  {
    id: 'm10',
    name: 'Luxury Contemporary',
    description: 'Modern luxury living with sophisticated design elements and premium finishes throughout.',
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
  {
    id: 'm11',
    name: 'Studio Cottage',
    description: 'Cozy single-level living with thoughtful design that maximizes every square foot.',
    type: 'modular',
    category: 'studio',
    architecturalStyle: 'traditional',
    size: 'small',
    price: 125000,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 950,
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Open Living Space', 'Single-Level Living', 'Covered Patio', 'Energy Efficient'],
    deliveryTime: '6-10 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm12',
    name: 'Traditional Starter',
    description: 'Perfect first home with classic styling and practical layout for modern living.',
    type: 'modular',
    category: 'studio',
    architecturalStyle: 'traditional',
    size: 'small',
    price: 135000,
    bedrooms: 2,
    bathrooms: 1.5,
    squareFeet: 1050,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Traditional Styling', 'Formal Entry', 'Dining Area', 'Upstairs Bedrooms'],
    deliveryTime: '8-12 weeks',
    energyRating: 'A+',
    customizable: true
  },

  // MODERN ARCHITECTURAL HOMES
  {
    id: 'm13',
    name: 'Sleek Modern',
    description: 'Clean lines and minimalist design with floor-to-ceiling windows and open concept living.',
    type: 'modular',
    category: 'family',
    architecturalStyle: 'traditional',
    size: 'medium',
    price: 195000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1400,
    image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Floor-to-Ceiling Windows', 'Open Concept', 'Minimalist Design', 'Smart Home Ready'],
    deliveryTime: '10-14 weeks',
    energyRating: 'A++',
    customizable: true
  },
  {
    id: 'm14',
    name: 'Contemporary Cube',
    description: 'Bold geometric design with industrial materials and cutting-edge architecture.',
    type: 'modular',
    category: 'luxury',
    architecturalStyle: 'modern',
    size: 'large',
    price: 275000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2100,
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Geometric Design', 'Industrial Materials', 'Rooftop Deck', 'Energy Efficient Systems'],
    deliveryTime: '14-18 weeks',
    energyRating: 'A++',
    customizable: true
  },
  {
    id: 'm15',
    name: 'Modern Studio Loft',
    description: 'Urban-inspired loft design with high ceilings and industrial-chic finishes.',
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
  }
];