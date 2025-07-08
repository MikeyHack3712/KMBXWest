import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Bed, Bath, Square, Calendar, Home, X, Clock, Zap, Settings, Eye, Heart } from 'lucide-react';
import { useState } from 'react';
import AppointmentForm from './appointment-form';
import type { HomeData } from '@/data/homes';
import { Link } from 'wouter';
import { ImageModal } from './image-modal';

interface HomeDetailModalProps {
  home: HomeData | null;
  isOpen: boolean;
  onClose: () => void;
}

const HomeDetailModal = ({ home, isOpen, onClose }: HomeDetailModalProps) => {
  const [isAppointmentFormOpen, setIsAppointmentFormOpen] = useState(false);
  const [imageModal, setImageModal] = useState<{ isOpen: boolean; src: string; alt: string; title: string }>({
    isOpen: false,
    src: '',
    alt: '',
    title: ''
  });

  if (!home) return null;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'studio':
        return 'bg-earth-primary';
      case 'family':
        return 'bg-earth-primary';
      case 'luxury':
        return 'bg-purple-500';
      case 'commercial':
        return 'bg-orange-500';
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
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {home.name}
              </DialogTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Hero Image */}
            <motion.div 
              className="relative rounded-xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src={home.image} 
                alt={home.name}
                className="w-full h-64 md:h-80 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => openImageModal(home.image, home.name, home.name)}
              />
              <div className="absolute top-4 left-4">
                <Badge className={`${getCategoryColor(home.category)} text-white text-sm`}>
                  {getCategoryLabel(home.category)}
                </Badge>
              </div>
              <div className="absolute top-4 right-4">
                <Badge variant="secondary" className="bg-white/90 text-gray-900 text-sm font-semibold">
                  {getArchitecturalStyleLabel(home.architecturalStyle)}
                </Badge>
              </div>
            </motion.div>

            {/* Basic Info */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Bed className="w-6 h-6 mx-auto mb-2 text-earth-primary" />
                  <p className="text-sm text-gray-600">Bedrooms</p>
                  <p className="text-lg font-semibold">{home.bedrooms}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Bath className="w-6 h-6 mx-auto mb-2 text-earth-primary" />
                  <p className="text-sm text-gray-600">Bathrooms</p>
                  <p className="text-lg font-semibold">{home.bathrooms}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Square className="w-6 h-6 mx-auto mb-2 text-earth-primary" />
                  <p className="text-sm text-gray-600">Square Feet</p>
                  <p className="text-lg font-semibold">{home.squareFeet.toLocaleString()}</p>
                </CardContent>
              </Card>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                About This Home
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {home.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Features & Amenities
              </h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {home.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-earth-primary rounded-full"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architectural Style & Design Focus */}
            <div className="bg-gradient-to-r from-earth-primary/10 to-earth-secondary/10 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Eye className="w-5 h-5 text-earth-primary" />
                    <span className="text-2xl font-bold text-gray-900">
                      {getArchitecturalStyleLabel(home.architecturalStyle)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Beautiful design that fits seamlessly into any neighborhood
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/consultation">
                    <Button 
                      className="bg-gradient-to-r from-earth-primary to-earth-secondary text-white hover:from-blue-700 hover:to-blue-800"
                      onClick={onClose}
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Consultation
                    </Button>
                  </Link>
                  <Button 
                    className="bg-gradient-to-r from-earth-primary to-earth-secondary text-white hover:shadow-lg"
                    onClick={() => {
                      onClose();
                      setIsAppointmentFormOpen(true);
                    }}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Request Information
                  </Button>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="text-center text-sm text-gray-500 border-t pt-4">
              <p>Interested in customizations? Our team can help you personalize this home to match your vision.</p>
              <p className="mt-1">Let's discuss how this beautiful home can work for your lifestyle and location.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <AppointmentForm 
        isOpen={isAppointmentFormOpen} 
        onClose={() => setIsAppointmentFormOpen(false)} 
      />

      <ImageModal
        isOpen={imageModal.isOpen}
        onClose={closeImageModal}
        src={imageModal.src}
        alt={imageModal.alt}
        title={imageModal.title}
      />
    </>
  );
};

export default HomeDetailModal;