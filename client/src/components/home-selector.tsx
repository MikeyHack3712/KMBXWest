import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Clock, Star, Settings, Eye } from 'lucide-react';
import { homes, type HomeData } from '@/data/homes';
import HomeDetailModal from './home-detail-modal';

const HomeSelector = () => {
  const [selectedType, setSelectedType] = useState<'all' | 'modular' | 'container'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'studio' | 'family' | 'luxury' | 'commercial'>('all');
  const [selectedSize, setSelectedSize] = useState<'all' | 'small' | 'medium' | 'large' | 'xl'>('all');
  const [selectedHome, setSelectedHome] = useState<HomeData | null>(null);

  const filteredHomes = homes.filter(home => {
    const typeMatch = selectedType === 'all' || home.type === selectedType;
    const categoryMatch = selectedCategory === 'all' || home.category === selectedCategory;
    const sizeMatch = selectedSize === 'all' || home.size === selectedSize;
    return typeMatch && categoryMatch && sizeMatch;
  });

  const typeOptions = [
    { value: 'all', label: 'All Homes' },
    { value: 'modular', label: 'Modular Homes' },
    { value: 'container', label: 'Container Homes' }
  ] as const;

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'studio', label: 'Studio' },
    { value: 'family', label: 'Family' },
    { value: 'luxury', label: 'Luxury' },
    { value: 'commercial', label: 'Commercial' }
  ] as const;

  const sizeOptions = [
    { value: 'all', label: 'All Sizes' },
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
    { value: 'xl', label: 'Extra Large' }
  ] as const;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Choose Your Perfect Home
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select from our range of modular and container homes, each designed for different lifestyles and needs
          </p>
        </motion.div>

        {/* Size Examples Section */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-dark-primary mb-8 text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Size Comparison Guide
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Small */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center">
              <div className="w-full h-32 bg-blue-200 rounded-lg mb-4 relative overflow-hidden">
                <div className="absolute inset-2 bg-blue-300 rounded opacity-50"></div>
                <div className="absolute bottom-2 left-2 right-2 h-6 bg-blue-400 rounded"></div>
              </div>
              <h4 className="font-bold text-dark-primary mb-2">Small</h4>
              <p className="text-sm text-gray-600 mb-2">480-650 sq ft</p>
              <p className="text-xs text-gray-500">Perfect for singles or couples</p>
            </div>

            {/* Medium */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center">
              <div className="w-full h-32 bg-green-200 rounded-lg mb-4 relative overflow-hidden">
                <div className="absolute inset-1 bg-green-300 rounded opacity-50"></div>
                <div className="absolute bottom-1 left-1 right-1 h-8 bg-green-400 rounded"></div>
                <div className="absolute top-1 left-1 right-12 h-6 bg-green-400 rounded"></div>
              </div>
              <h4 className="font-bold text-dark-primary mb-2">Medium</h4>
              <p className="text-sm text-gray-600 mb-2">960-1,400 sq ft</p>
              <p className="text-xs text-gray-500">Ideal for small families</p>
            </div>

            {/* Large */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 text-center">
              <div className="w-full h-32 bg-purple-200 rounded-lg mb-4 relative overflow-hidden">
                <div className="absolute inset-1 bg-purple-300 rounded opacity-50"></div>
                <div className="absolute bottom-1 left-1 right-1 h-10 bg-purple-400 rounded"></div>
                <div className="absolute top-1 left-1 right-8 h-8 bg-purple-400 rounded"></div>
                <div className="absolute top-1 right-1 w-6 h-12 bg-purple-400 rounded"></div>
              </div>
              <h4 className="font-bold text-dark-primary mb-2">Large</h4>
              <p className="text-sm text-gray-600 mb-2">1,680-2,200 sq ft</p>
              <p className="text-xs text-gray-500">Spacious for growing families</p>
            </div>

            {/* Extra Large */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 text-center">
              <div className="w-full h-32 bg-orange-200 rounded-lg mb-4 relative overflow-hidden">
                <div className="absolute inset-0.5 bg-orange-300 rounded opacity-50"></div>
                <div className="absolute bottom-0.5 left-0.5 right-0.5 h-12 bg-orange-400 rounded"></div>
                <div className="absolute top-0.5 left-0.5 right-6 h-10 bg-orange-400 rounded"></div>
                <div className="absolute top-0.5 right-0.5 w-5 h-16 bg-orange-400 rounded"></div>
                <div className="absolute top-12 right-6 w-8 h-8 bg-orange-400 rounded"></div>
              </div>
              <h4 className="font-bold text-dark-primary mb-2">Extra Large</h4>
              <p className="text-sm text-gray-600 mb-2">2,400-3,200 sq ft</p>
              <p className="text-xs text-gray-500">Luxury estates & commercial</p>
            </div>
          </div>
        </motion.div>

        {/* Filter Controls */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-gray-50 rounded-2xl p-6 space-y-6">
            {/* Type Filter */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-dark-primary">Home Type</h3>
              <div className="flex flex-wrap gap-3">
                {typeOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={selectedType === option.value ? "default" : "outline"}
                    onClick={() => setSelectedType(option.value)}
                    className={selectedType === option.value 
                      ? "bg-gradient-to-r from-gray-800 to-gray-900 text-white border-2 border-gray-700" 
                      : "border-2 border-gray-300 hover:border-gray-600"
                    }
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-dark-primary">Category</h3>
              <div className="flex flex-wrap gap-3">
                {categoryOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={selectedCategory === option.value ? "default" : "outline"}
                    onClick={() => setSelectedCategory(option.value)}
                    className={selectedCategory === option.value 
                      ? "bg-gradient-to-r from-gray-800 to-gray-900 text-white border-2 border-gray-700" 
                      : "border-2 border-gray-300 hover:border-gray-600"
                    }
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-dark-primary">Size</h3>
              <div className="flex flex-wrap gap-3">
                {sizeOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={selectedSize === option.value ? "default" : "outline"}
                    onClick={() => setSelectedSize(option.value)}
                    className={selectedSize === option.value 
                      ? "bg-gradient-to-r from-gray-800 to-gray-900 text-white border-2 border-gray-700" 
                      : "border-2 border-gray-300 hover:border-gray-600"
                    }
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 text-lg">
            Showing {filteredHomes.length} home{filteredHomes.length !== 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Homes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHomes.map((home, index) => (
            <motion.div
              key={home.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group overflow-hidden">
                <div className="relative">
                  <img 
                    src={home.image} 
                    alt={home.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="secondary" className={`${
                      home.type === 'modular' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {home.type === 'modular' ? 'Modular' : 'Container'}
                    </Badge>
                    <Badge variant="outline" className="bg-white/90">
                      {home.size.charAt(0).toUpperCase() + home.size.slice(1)}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 text-dark-primary">
                      {home.energyRating}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-dark-primary" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {home.name}
                    </h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-dark-primary">
                        {formatPrice(home.price)}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {home.description}
                  </p>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                    <div className="text-center">
                      <div className="font-semibold text-dark-primary">{home.bedrooms}</div>
                      <div className="text-gray-500">Bedrooms</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-dark-primary">{home.bathrooms}</div>
                      <div className="text-gray-500">Bathrooms</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-dark-primary">{home.squareFeet.toLocaleString()}</div>
                      <div className="text-gray-500">Sq Ft</div>
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="flex items-center gap-4 mb-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{home.deliveryTime}</span>
                    </div>
                    {home.customizable && (
                      <div className="flex items-center gap-1">
                        <Settings className="w-4 h-4" />
                        <span>Customizable</span>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <Button 
                    onClick={() => setSelectedHome(home)}
                    className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white hover:from-gray-900 hover:to-black transition-all duration-300 border-2 border-gray-700"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredHomes.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-gray-400 mb-4">
              <Zap className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No homes match your criteria</h3>
            <p className="text-gray-500">Try adjusting your filters to see more options</p>
          </motion.div>
        )}
      </div>

      {/* Home Detail Modal */}
      <HomeDetailModal 
        home={selectedHome}
        isOpen={!!selectedHome}
        onClose={() => setSelectedHome(null)}
      />
    </section>
  );
};

export default HomeSelector;