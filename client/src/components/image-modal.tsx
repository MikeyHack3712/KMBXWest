import { X } from 'lucide-react';
import { useEffect } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  title?: string;
}

export const ImageModal = ({ isOpen, onClose, src, alt, title }: ImageModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[95vh] bg-black/95 border-none p-0 focus:outline-none">
        <VisuallyHidden>
          <DialogTitle>{title || 'Home Image'}</DialogTitle>
          <DialogDescription>Detailed view of {alt}</DialogDescription>
        </VisuallyHidden>
        
        <div className="relative flex flex-col items-center justify-center h-full p-4">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-all duration-200 touch-manipulation"
            aria-label="Close image modal"
          >
            <X className="h-6 w-6 text-white" />
          </button>
          
          {/* Title */}
          {title && (
            <div className="text-white text-xl font-semibold mb-4 text-center">
              {title}
            </div>
          )}
          
          {/* Image with loading optimization */}
          <img
            src={src}
            alt={alt}
            className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            loading="eager"
            decoding="async"
            onError={(e) => {
              console.warn('Image failed to load:', src);
              e.currentTarget.style.display = 'none';
            }}
            onLoad={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
            style={{ 
              opacity: '0', 
              transition: 'opacity 0.3s ease-in-out'
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};