import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bed, Bath, Square, Users, Building, Home } from 'lucide-react';

const SizeExamples = () => {
  const sizeExamples = [
    {
      size: 'Small',
      range: '480-650 sq ft',
      description: 'Perfect for singles or couples',
      idealFor: 'First-time buyers, urban living, investment properties',
      examples: [
        {
          name: 'Urban Pod',
          type: 'Container',
          sqft: 480,
          bedrooms: 1,
          bathrooms: 1,
          price: 65000,
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        {
          name: 'Studio Essential',
          type: 'Modular',
          sqft: 650,
          bedrooms: 1,
          bathrooms: 1,
          price: 89000,
          image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        }
      ],
      floorPlan: (
        <div className="w-full h-24 bg-earth-primary/20 rounded-lg relative border-2 border-earth-primary/30">
          {/* Living area */}
          <div className="absolute inset-2 bg-earth-primary/30 rounded flex items-center justify-center text-xs font-semibold text-earth-primary">
            Living/Kitchen
          </div>
          {/* Bedroom */}
          <div className="absolute top-2 right-2 w-6 h-8 bg-earth-primary/40 rounded flex items-center justify-center">
            <Bed className="w-3 h-3 text-earth-primary" />
          </div>
          {/* Bathroom */}
          <div className="absolute bottom-2 right-2 w-4 h-4 bg-earth-primary rounded flex items-center justify-center">
            <Bath className="w-2 h-2 text-white" />
          </div>
        </div>
      ),
      color: 'blue'
    },
    {
      size: 'Medium',
      range: '960-1,400 sq ft',
      description: 'Ideal for small families',
      idealFor: 'Growing families, home offices, comfortable living',
      examples: [
        {
          name: 'Container Duo',
          type: 'Container',
          sqft: 960,
          bedrooms: 2,
          bathrooms: 1.5,
          price: 95000,
          image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        {
          name: 'Family Comfort',
          type: 'Modular',
          sqft: 1400,
          bedrooms: 3,
          bathrooms: 2,
          price: 155000,
          image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        }
      ],
      floorPlan: (
        <div className="w-full h-24 bg-green-100 rounded-lg relative border-2 border-green-200">
          {/* Living area */}
          <div className="absolute bottom-2 left-2 right-2 h-8 bg-green-200 rounded flex items-center justify-center text-xs font-semibold text-green-800">
            Living/Kitchen
          </div>
          {/* Bedrooms */}
          <div className="absolute top-2 left-2 w-8 h-6 bg-green-300 rounded flex items-center justify-center">
            <Bed className="w-3 h-3 text-green-800" />
          </div>
          <div className="absolute top-2 left-12 w-8 h-6 bg-green-300 rounded flex items-center justify-center">
            <Bed className="w-3 h-3 text-green-800" />
          </div>
          {/* Bathrooms */}
          <div className="absolute top-2 right-2 w-4 h-4 bg-green-400 rounded flex items-center justify-center">
            <Bath className="w-2 h-2 text-white" />
          </div>
          <div className="absolute top-2 right-8 w-4 h-4 bg-green-400 rounded flex items-center justify-center">
            <Bath className="w-2 h-2 text-white" />
          </div>
        </div>
      ),
      color: 'green'
    },
    {
      size: 'Large',
      range: '1,680-2,200 sq ft',
      description: 'Spacious for growing families',
      idealFor: 'Established families, entertaining, luxury features',
      examples: [
        {
          name: 'Container Compound',
          type: 'Container',
          sqft: 1680,
          bedrooms: 3,
          bathrooms: 2.5,
          price: 185000,
          image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        {
          name: 'Luxury Estate',
          type: 'Modular',
          sqft: 2200,
          bedrooms: 4,
          bathrooms: 3,
          price: 285000,
          image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        }
      ],
      floorPlan: (
        <div className="w-full h-24 bg-purple-100 rounded-lg relative border-2 border-purple-200">
          {/* Living areas */}
          <div className="absolute bottom-2 left-2 right-12 h-10 bg-purple-200 rounded flex items-center justify-center text-xs font-semibold text-purple-800">
            Living/Dining
          </div>
          <div className="absolute bottom-2 right-2 w-8 h-6 bg-purple-300 rounded flex items-center justify-center text-xs font-semibold text-purple-800">
            Kitchen
          </div>
          {/* Bedrooms */}
          <div className="absolute top-2 left-2 w-6 h-6 bg-purple-300 rounded flex items-center justify-center">
            <Bed className="w-3 h-3 text-purple-800" />
          </div>
          <div className="absolute top-2 left-10 w-6 h-6 bg-purple-300 rounded flex items-center justify-center">
            <Bed className="w-3 h-3 text-purple-800" />
          </div>
          <div className="absolute top-2 left-18 w-6 h-6 bg-purple-300 rounded flex items-center justify-center">
            <Bed className="w-3 h-3 text-purple-800" />
          </div>
          {/* Master bedroom */}
          <div className="absolute top-2 right-2 w-8 h-8 bg-purple-400 rounded flex items-center justify-center">
            <Bed className="w-4 h-4 text-white" />
          </div>
        </div>
      ),
      color: 'purple'
    },
    {
      size: 'Extra Large',
      range: '2,400-3,200 sq ft',
      description: 'Luxury estates & commercial',
      idealFor: 'Executive homes, multi-generational living, commercial use',
      examples: [
        {
          name: 'Commercial Container',
          type: 'Container',
          sqft: 2400,
          bedrooms: 0,
          bathrooms: 4,
          price: 275000,
          image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        {
          name: 'Executive Manor',
          type: 'Modular',
          sqft: 3200,
          bedrooms: 5,
          bathrooms: 4,
          price: 425000,
          image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        }
      ],
      floorPlan: (
        <div className="w-full h-24 bg-orange-100 rounded-lg relative border-2 border-orange-200">
          {/* Main living areas */}
          <div className="absolute bottom-2 left-2 w-12 h-8 bg-orange-200 rounded flex items-center justify-center text-xs font-semibold text-orange-800">
            Great Room
          </div>
          <div className="absolute bottom-2 right-8 w-6 h-6 bg-orange-300 rounded flex items-center justify-center text-xs text-orange-800">
            Kit
          </div>
          <div className="absolute bottom-2 right-2 w-4 h-4 bg-orange-300 rounded flex items-center justify-center text-xs text-orange-800">
            Din
          </div>
          {/* Bedrooms */}
          <div className="absolute top-2 left-2 w-5 h-5 bg-orange-300 rounded flex items-center justify-center">
            <Bed className="w-2 h-2 text-orange-800" />
          </div>
          <div className="absolute top-2 left-9 w-5 h-5 bg-orange-300 rounded flex items-center justify-center">
            <Bed className="w-2 h-2 text-orange-800" />
          </div>
          <div className="absolute top-2 left-16 w-5 h-5 bg-orange-300 rounded flex items-center justify-center">
            <Bed className="w-2 h-2 text-orange-800" />
          </div>
          {/* Master suite */}
          <div className="absolute top-2 right-2 w-10 h-8 bg-orange-400 rounded flex items-center justify-center text-xs font-semibold text-white">
            Master
          </div>
          {/* Office */}
          <div className="absolute top-12 left-2 w-6 h-4 bg-orange-300 rounded flex items-center justify-center text-xs text-orange-800">
            Office
          </div>
        </div>
      ),
      color: 'orange'
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Size Examples & Floor Plans
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our different home sizes with actual examples and simplified floor plans to help you choose the perfect fit
          </p>
        </motion.div>

        <div className="space-y-12">
          {sizeExamples.map((sizeCategory, index) => (
            <motion.div
              key={sizeCategory.size}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className={`bg-gradient-to-r from-${sizeCategory.color}-500 to-${sizeCategory.color}-600 text-white p-6`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {sizeCategory.size} Homes
                    </h3>
                    <p className="text-lg opacity-90 mb-2">{sizeCategory.range}</p>
                    <p className="opacity-80">{sizeCategory.description}</p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      <Users className="w-4 h-4 mr-1" />
                      {sizeCategory.idealFor}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {/* Floor Plan Visualization */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold mb-4 text-gray-900">Typical Layout</h4>
                  {sizeCategory.floorPlan}
                </div>

                {/* Examples */}
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900">Available Models</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    {sizeCategory.examples.map((example, exampleIndex) => (
                      <Card key={exampleIndex} className="hover:shadow-md transition-all duration-300">
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <img 
                              src={example.image} 
                              alt={example.name}
                              className="w-20 h-20 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h5 className="font-semibold text-gray-900">{example.name}</h5>
                                <Badge 
                                  variant="outline" 
                                  className={example.type === 'Modular' ? 'border-blue-300 text-blue-700' : 'border-green-300 text-green-700'}
                                >
                                  {example.type}
                                </Badge>
                              </div>
                              <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 mb-2">
                                <div className="flex items-center gap-1">
                                  <Square className="w-3 h-3" />
                                  <span>{example.sqft} sq ft</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Bed className="w-3 h-3" />
                                  <span>{example.bedrooms} bed</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Bath className="w-3 h-3" />
                                  <span>{example.bathrooms} bath</span>
                                </div>
                              </div>
                              <div className="text-lg font-bold text-gray-900">
                                {formatPrice(example.price)}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SizeExamples;