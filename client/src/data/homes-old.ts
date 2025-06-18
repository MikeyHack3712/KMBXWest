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
  {
    id: '1',
    name: 'The Minimalist',
    description: 'Compact luxury living with smart space utilization',
    category: 'studio',
    price: 189000,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 720,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Smart home integration', 'Energy efficient appliances', 'Open concept design']
  },
  {
    id: '2',
    name: 'The Contemporary',
    description: 'Perfect for growing families with open concept living',
    category: 'family',
    price: 289000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1450,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Spacious kitchen', 'Master suite', 'Two-car garage', 'Large windows']
  },
  {
    id: '3',
    name: 'The Executive',
    description: 'Spacious luxury with premium finishes and smart home tech',
    category: 'luxury',
    price: 425000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2200,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Premium finishes', 'Smart home automation', 'Luxury bathrooms', 'Gourmet kitchen']
  },
  {
    id: '4',
    name: 'The Farmhouse',
    description: 'Classic charm meets modern efficiency',
    category: 'family',
    price: 315000,
    bedrooms: 3,
    bathrooms: 2.5,
    squareFeet: 1680,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Farmhouse styling', 'Wrap-around porch', 'Modern amenities', 'Energy efficient']
  },
  {
    id: '5',
    name: 'The Eco-Pod',
    description: 'Sustainable living with net-zero energy design',
    category: 'studio',
    price: 165000,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 650,
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Solar panels', 'Rainwater collection', 'Eco-friendly materials', 'Net-zero energy']
  },
  {
    id: '6',
    name: 'The Estate',
    description: 'Grand living spaces with executive amenities',
    category: 'luxury',
    price: 580000,
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 3200,
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Multiple living areas', 'Home office', 'Wine cellar', 'Three-car garage']
  }
];
