export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: number;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Smart Home Integration in Modular Construction',
    excerpt: 'Discover how modern modular homes are leading the way in smart home technology integration...',
    content: 'Full article content would go here...',
    author: 'KMBX West Homes',
    date: 'Dec 15, 2023',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    readTime: 5
  },
  {
    id: '2',
    title: 'Sustainable Materials Revolutionizing Modular Home Construction',
    excerpt: 'Learn about the eco-friendly materials and practices that make modular homes the greenest choice...',
    content: 'Full article content would go here...',
    author: 'KMBX West Homes',
    date: 'Dec 10, 2023',
    category: 'Sustainability',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    readTime: 7
  },
  {
    id: '3',
    title: 'Breaking Down the Real Costs: Modular vs Traditional Homes',
    excerpt: 'A comprehensive analysis of upfront costs, long-term savings, and financing options...',
    content: 'Full article content would go here...',
    author: 'Guest Expert',
    date: 'Dec 5, 2023',
    category: 'Finance',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    readTime: 6
  }
];
