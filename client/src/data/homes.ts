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
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1505916349660-8d91a99c3e23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Traditional Styling', 'Formal Entry', 'Dining Area', 'Upstairs Bedrooms'],
    deliveryTime: '8-12 weeks',
    energyRating: 'A+',
    customizable: true
  }
];