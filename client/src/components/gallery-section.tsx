import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bed, Bath, Square, ArrowRight } from 'lucide-react';
import { homes, type HomeData } from '@/data/homes';
import { Link } from 'wouter';
import HomeDetailModal from './home-detail-modal';

const GallerySection = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedHome, setSelectedHome] = useState<HomeData | null>(null);

  const filters = [
    { id: 'all', label: 'All Homes' },
    { id: 'studio', label: 'Studio (1 BR)' },
    { id: 'family', label: 'Family (2-3 BR)' },
    { id: 'luxury', label: 'Luxury (4+ BR)' }
  ];

  const filteredHomes = activeFilter === 'all' 
    ? homes 
    : homes.filter(home => home.category === activeFilter);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'studio':
        return 'bg-earth-primary';
      case 'family':
        return 'bg-earth-primary';
      case 'luxury':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'studio':
        return 'Studio';
      case 'family':
        return 'Family';
      case 'luxury':
        return 'Luxury';
      default:
        return 'Home';
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Our Modular Homes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of beautifully designed modular homes, each crafted with precision and attention to detail
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <Button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium ${
                activeFilter === filter.id
                  ? 'bg-earth-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </Button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHomes.map((home, index) => (
            <motion.div
              key={home.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  {/* Glossy shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 transform -translate-x-full group-hover:translate-x-full skew-x-12 z-10"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-60 pointer-events-none"></div>
                  <img 
                    src={home.image} 
                    alt={`${home.architecturalStyle} Style Home`}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={`${getCategoryColor(home.category)} text-white`}>
                      {getCategoryLabel(home.category)}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-gray-900">
                      ${home.price.toLocaleString()}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {home.architecturalStyle.charAt(0).toUpperCase() + home.architecturalStyle.slice(1)} Style Home
                  </h3>
                  <p className="text-gray-600 mb-4">{home.description}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      <Bed className="w-4 h-4 mr-1" />
                      {home.bedrooms} Bedroom{home.bedrooms !== 1 ? 's' : ''}
                    </span>
                    <span className="flex items-center">
                      <Bath className="w-4 h-4 mr-1" />
                      {home.bathrooms} Bath{home.bathrooms !== 1 ? 's' : ''}
                    </span>
                    <span className="flex items-center">
                      <Square className="w-4 h-4 mr-1" />
                      {home.squareFeet.toLocaleString()} sq ft
                    </span>
                  </div>
                  <Button 
                    className="w-full bg-gradient-to-r from-earth-primary to-earth-secondary text-white py-3 rounded-xl font-medium group"
                    onClick={() => setSelectedHome(home)}
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Link href="/gallery">
            <Button 
              variant="outline" 
              className="border-2 border-earth-primary text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-earth-primary hover:text-white transition-all duration-300"
            >
              View All Homes
            </Button>
          </Link>
        </motion.div>
      </div>

      <HomeDetailModal 
        home={selectedHome}
        isOpen={!!selectedHome}
        onClose={() => setSelectedHome(null)}
      />
    </section>
  );
};

export default GallerySection;
