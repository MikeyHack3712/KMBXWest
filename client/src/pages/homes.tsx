import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bed, Bath, Square, ArrowRight, Zap, Clock, Star, Eye, Heart, Home as HomeIcon } from 'lucide-react';
import { homes, type HomeData } from '@/data/homes';
import HomeDetailModal from '@/components/home-detail-modal';
import { ImageModal } from '@/components/image-modal';

const Homes = () => {
  const [selectedType, setSelectedType] = useState<'all' | 'modular'>('modular');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'studio' | 'family' | 'luxury' | 'commercial'>('all');
  const [selectedStyle, setSelectedStyle] = useState<'all' | 'colonial' | 'ranch' | 'farmhouse' | 'craftsman' | 'contemporary' | 'traditional' | 'modern'>('all');
  const [selectedHome, setSelectedHome] = useState<HomeData | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'comparison'>('grid');
  const [imageModal, setImageModal] = useState<{ isOpen: boolean; src: string; alt: string; title: string }>({
    isOpen: false,
    src: '',
    alt: '',
    title: ''
  });

  const filteredHomes = homes.filter(home => {
    const typeMatch = selectedType === 'all' || home.type === selectedType;
    const categoryMatch = selectedCategory === 'all' || home.category === selectedCategory;
    const styleMatch = selectedStyle === 'all' || home.architecturalStyle === selectedStyle;
    return typeMatch && categoryMatch && styleMatch;
  });

  const typeOptions = [
    { value: 'modular', label: 'Modular Homes' }
  ] as const;

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'studio', label: 'Studio' },
    { value: 'family', label: 'Family' },
    { value: 'luxury', label: 'Luxury' },
    { value: 'commercial', label: 'Commercial' }
  ] as const;

  const styleOptions = [
    { value: 'all', label: 'All Styles' },
    { value: 'colonial', label: 'Colonial' },
    { value: 'ranch', label: 'Ranch' },
    { value: 'farmhouse', label: 'Farmhouse' },
    { value: 'craftsman', label: 'Craftsman' },
    { value: 'contemporary', label: 'Contemporary' },
    { value: 'traditional', label: 'Traditional' },
    { value: 'modern', label: 'Modern' }
  ] as const;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'studio':
        return 'bg-earth-primary';
      case 'family':
        return 'bg-earth-primary';
      case 'luxury':
        return 'bg-purple-500';
      case 'commercial':
        return 'bg-green-500';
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
      case 'commercial':
        return 'Commercial';
      default:
        return 'Home';
    }
  };

  const getArchitecturalStyleLabel = (style: string) => {
    switch (style) {
      case 'suburban':
        return 'Suburban Traditional';
      case 'craftsman':
        return 'Craftsman Style';
      case 'farmhouse':
        return 'Modern Farmhouse';
      case 'contemporary':
        return 'Contemporary';
      case 'traditional':
        return 'Traditional';
      case 'ranch':
        return 'Ranch Style';
      case 'colonial':
        return 'Colonial';
      case 'modern':
        return 'Modern Design';
      default:
        return 'Custom Style';
    }
  };

  const openImageModal = (src: string, alt: string, title: string) => {
    setImageModal({
      isOpen: true,
      src,
      alt,
      title
    });
  };

  const closeImageModal = () => {
    setImageModal({
      isOpen: false,
      src: '',
      alt: '',
      title: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      {/* Header Section */}
      <section className="py-2 pt-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-amber-800 to-yellow-900 bg-clip-text text-transparent mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Beautiful Homes, Beautifully Built
            </h1>
            <p className="text-xl text-gray-800 max-w-3xl mx-auto">
              Explore our collection of modular homes that look and feel like traditional homes - from charming cottages to luxury estates
            </p>
          </motion.div>

          {/* Size Comparison Visual */}
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-gray-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Size Comparison Guide
              </h3>
              
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="flex items-end justify-center gap-6 h-32 mb-6">
                  {/* Small */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-16 bg-gradient-to-t from-amber-800 to-amber-700 rounded-t shadow-md mb-2 relative">
                      <div className="absolute inset-1 bg-earth-primary/40 rounded opacity-60"></div>
                    </div>
                    <div className="text-xs font-semibold text-earth-primary">Small</div>
                    <div className="text-xs text-gray-500">480-650 sq ft</div>
                  </div>
                  
                  {/* Medium */}
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-20 bg-gradient-to-t from-yellow-800 to-yellow-700 rounded-t shadow-md mb-2 relative">
                      <div className="absolute inset-1 bg-green-300 rounded opacity-60"></div>
                    </div>
                    <div className="text-xs font-semibold text-yellow-800">Medium</div>
                    <div className="text-xs text-gray-500">800-1200 sq ft</div>
                  </div>
                  
                  {/* Large */}
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-24 bg-gradient-to-t from-orange-900 to-orange-800 rounded-t shadow-md mb-2 relative">
                      <div className="absolute inset-1 bg-purple-300 rounded opacity-60"></div>
                    </div>
                    <div className="text-xs font-semibold text-orange-900">Large</div>
                    <div className="text-xs text-gray-500">1400-1800 sq ft</div>
                  </div>
                  
                  {/* XL */}
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-28 bg-gradient-to-t from-amber-900 to-amber-800 rounded-t shadow-md mb-2 relative">
                      <div className="absolute inset-1 bg-orange-300 rounded opacity-60"></div>
                    </div>
                    <div className="text-xs font-semibold text-amber-900">Extra Large</div>
                    <div className="text-xs text-gray-500">2000+ sq ft</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Filter Controls */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Type Filter */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Home Type</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {typeOptions.map((option) => (
                  <Button
                    key={option.value}
                    onClick={() => setSelectedType(option.value)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      selectedType === option.value
                        ? 'bg-earth-primary text-white shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Category</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {categoryOptions.map((option) => (
                  <Button
                    key={option.value}
                    onClick={() => setSelectedCategory(option.value)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      selectedCategory === option.value
                        ? 'bg-earth-primary text-white shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Architectural Style Filter */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Architectural Style</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {styleOptions.map((option) => (
                  <Button
                    key={option.value}
                    onClick={() => setSelectedStyle(option.value)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      selectedStyle === option.value
                        ? 'bg-earth-primary text-white shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Results Section */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {filteredHomes.length} Home{filteredHomes.length !== 1 ? 's' : ''} Found
            </h2>
          </div>

          {/* Home Grid */}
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
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110 cursor-pointer"
                      onClick={() => openImageModal(home.image, home.name, home.name)}
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className={`${getCategoryColor(home.category)} text-white`}>
                        {getCategoryLabel(home.category)}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-white/90 text-gray-900 font-semibold">
                        {getArchitecturalStyleLabel(home.architecturalStyle)}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <Badge variant="outline" className="bg-white/90 text-gray-900 border-gray-300">
                        {home.type === 'modular' ? 'Modular' : 'Container'}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {home.name}
                    </h3>
                    <p className="text-gray-800 mb-4 line-clamp-2">{home.description}</p>
                    
                    {/* Home Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-gray-700">
                      <div className="flex items-center">
                        <Bed className="w-4 h-4 mr-1 text-earth-primary" />
                        <span>{home.bedrooms} BR</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="w-4 h-4 mr-1 text-earth-primary" />
                        <span>{home.bathrooms} BA</span>
                      </div>
                      <div className="flex items-center">
                        <Square className="w-4 h-4 mr-1 text-earth-primary" />
                        <span>{home.squareFeet.toLocaleString()} sq ft</span>
                      </div>
                    </div>
                    
                    {/* Key Features */}
                    <div className="mb-4">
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

                    {/* Delivery & Energy Info */}
                    <div className="flex justify-between items-center text-xs text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        <span>{home.deliveryTime}</span>
                      </div>
                      <div className="flex items-center">
                        <Zap className="w-3 h-3 mr-1" />
                        <span>{home.energyRating}</span>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-gradient-to-r from-earth-primary to-earth-secondary text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 group"
                      onClick={() => setSelectedHome(home)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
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
              <div className="text-6xl mb-4">🏠</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                No homes match your filters
              </h3>
              <p className="text-xl text-gray-600 mb-6">Try adjusting your selection to see more options</p>
              <Button 
                onClick={() => {
                  setSelectedType('modular');
                  setSelectedCategory('all');
                  setSelectedStyle('all');
                }}
                className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300"
              >
                Clear All Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      <HomeDetailModal 
        home={selectedHome}
        isOpen={!!selectedHome}
        onClose={() => setSelectedHome(null)}
      />

      <ImageModal
        isOpen={imageModal.isOpen}
        onClose={closeImageModal}
        src={imageModal.src}
        alt={imageModal.alt}
        title={imageModal.title}
      />
    </div>
  );
};

export default Homes;