export interface HomeData {
  id: string;
  name: string;
  description: string;
  type: 'modular' | 'container';
  category: 'studio' | 'family' | 'luxury' | 'commercial';
  size: 'small' | 'medium' | 'large' | 'xl';
  price: number;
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
  // MODULAR HOMES
  {
    id: 'm1',
    name: 'Studio Essential',
    description: 'Perfect starter home with modern efficiency and smart design.',
    type: 'modular',
    category: 'studio',
    size: 'small',
    price: 89000,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 650,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Open Floor Plan', 'Energy Efficient Appliances', 'Modern Kitchen', 'Smart Home Ready'],
    deliveryTime: '8-12 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm2',
    name: 'Family Comfort',
    description: 'Spacious design built for growing families with premium comfort.',
    type: 'modular',
    category: 'family',
    size: 'medium',
    price: 155000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1400,
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Master Suite', 'Large Living Areas', 'Two-Car Garage', 'Outdoor Deck'],
    deliveryTime: '10-14 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'm3',
    name: 'Luxury Estate',
    description: 'Premium finishes and sophisticated design for discerning homeowners.',
    type: 'modular',
    category: 'luxury',
    size: 'large',
    price: 285000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2200,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Gourmet Kitchen', 'Spa-Like Master Bath', 'Walk-in Closets', 'Premium Finishes'],
    deliveryTime: '12-16 weeks',
    energyRating: 'A++',
    customizable: true
  },
  {
    id: 'm4',
    name: 'Executive Manor',
    description: 'The ultimate in modular luxury with expansive spaces and premium amenities.',
    type: 'modular',
    category: 'luxury',
    size: 'xl',
    price: 425000,
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 3200,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Home Office', 'Wine Cellar', 'Home Theater', 'Triple-Car Garage', 'Pool Ready'],
    deliveryTime: '14-18 weeks',
    energyRating: 'A++',
    customizable: true
  },

  // CONTAINER HOMES
  {
    id: 'c1',
    name: 'Urban Pod',
    description: 'Minimalist container home perfect for city living and sustainability.',
    type: 'container',
    category: 'studio',
    size: 'small',
    price: 65000,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 480,
    image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Industrial Design', 'Rooftop Deck', 'Solar Ready', 'Compact Living'],
    deliveryTime: '4-6 weeks',
    energyRating: 'A',
    customizable: false
  },
  {
    id: 'c2',
    name: 'Container Duo',
    description: 'Two-container design offering more space while maintaining eco-friendly appeal.',
    type: 'container',
    category: 'family',
    size: 'medium',
    price: 95000,
    bedrooms: 2,
    bathrooms: 1.5,
    squareFeet: 960,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Double Container', 'Open Concept', 'Steel Frame', 'Modern Finishes'],
    deliveryTime: '6-8 weeks',
    energyRating: 'A',
    customizable: false
  },
  {
    id: 'c3',
    name: 'Container Compound',
    description: 'Multi-container luxury home with innovative design and premium features.',
    type: 'container',
    category: 'luxury',
    size: 'large',
    price: 185000,
    bedrooms: 3,
    bathrooms: 2.5,
    squareFeet: 1680,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Multi-Level Design', 'Glass Walls', 'Shipping Container Aesthetic', 'Green Roof'],
    deliveryTime: '8-10 weeks',
    energyRating: 'A+',
    customizable: true
  },
  {
    id: 'c4',
    name: 'Commercial Container',
    description: 'Large-scale container solution for commercial or multi-family use.',
    type: 'container',
    category: 'commercial',
    size: 'xl',
    price: 275000,
    bedrooms: 0,
    bathrooms: 4,
    squareFeet: 2400,
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Commercial Space', 'Multiple Units', 'Heavy Duty Construction', 'Flexible Layout'],
    deliveryTime: '10-12 weeks',
    energyRating: 'A',
    customizable: true
  }
];