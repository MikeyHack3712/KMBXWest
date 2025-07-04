import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bed, Bath, Square, ArrowRight } from 'lucide-react';
import { homes, type HomeData } from '@/data/homes';
import HomeDetailModal from '@/components/home-detail-modal';

const Gallery = () => {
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      {/* Header Section */}
      <section className="py-20 pt-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Our Modular Homes
            </h1>
            <p className="text-xl text-gray-800 max-w-3xl mx-auto">
              Explore our complete collection of beautifully designed modular homes, each crafted with precision and attention to detail
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {filters.map((filter) => (
              <Button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg ${
                  activeFilter === filter.id
                    ? 'bg-earth-primary text-white'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredHomes.map((home, index) => (
              <motion.div
                key={home.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group bg-white">
                  <div className="relative overflow-hidden">
                    <img 
                      src={home.image} 
                      alt={home.name}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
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
                      {home.name}
                    </h3>
                    <p className="text-gray-800 mb-4">{home.description}</p>
                    <div className="flex justify-between items-center text-sm text-gray-700 mb-4">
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
                    
                    {/* Features */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-800 mb-2">Key Features:</h4>
                      <div className="flex flex-wrap gap-1">
                        {home.features.slice(0, 2).map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {home.features.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{home.features.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-gradient-to-r from-earth-primary to-earth-secondary text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 group"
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

          {filteredHomes.length === 0 && (
            <motion.div 
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xl text-gray-700">No homes found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      <HomeDetailModal 
        home={selectedHome}
        isOpen={!!selectedHome}
        onClose={() => setSelectedHome(null)}
      />
    </div>
  );
};

export default Gallery;
