import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { number: '200+', label: 'Homes Built' },
    { number: '5+', label: 'Years Experience' },
    { number: '98%', label: 'Client Satisfaction' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Our Story
            </h2>
            <div className="space-y-6 text-lg text-gray-800">
              <p>
                We're Sandra and Rod Wellington, a couple passionate about revolutionizing the way people think about homebuilding. After experiencing the frustrations of traditional construction firsthand, we discovered the incredible potential of modular homes.
              </p>
              <p>
                Our vision is simple: make high-quality, sustainable housing accessible to everyone through innovative modular construction. We believe that the future of living is modular – faster, greener, and more affordable without compromising on quality or design.
              </p>
              <p>
                Since 2019, we've helped over 200 families across the region realize their dream of homeownership through our carefully curated selection of modular homes from the industry's most trusted manufacturers.
              </p>
            </div>
            
            <div className="mt-8 grid sm:grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-3xl font-bold text-earth-primary">{stat.number}</div>
                  <div className="text-sm text-gray-700">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Image with Floating Testimonial */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Sandra and Rod Thompson, founders" 
              className="rounded-2xl shadow-2xl w-full"
            />
            
            {/* Floating Testimonial Card */}
            <motion.div 
              className="absolute -bottom-8 -left-8 bg-white rounded-xl shadow-xl p-6 max-w-sm animate-float"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-3">
                <div className="flex text-yellow-400 text-sm">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-3">
                "Sandra and Rod made our dream home a reality. The process was seamless and the quality exceeded our expectations."
              </p>
              <div className="text-sm font-semibold text-dark-primary">
                - Jennifer & Tom R.
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
