import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Mike & Cori E.",
      location: "Altedena, CA",
      rating: 5,
      text: "KMBX West Homes made our dream home a reality. The process was seamless and the quality exceeded our expectations.",
      image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Mike E",
      location: "Los Angeles, CA", 
      rating: 5,
      text: "We saved months of construction time and the energy efficiency is amazing. Best decision we ever made for our family.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Cori G E",
      location: "Baltimore, Maryland",
      rating: 5,
      text: "The customization options were endless and the team guided us through every step. Our home is exactly what we dreamed of.",
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    }
  ];

  const stats = [
    {
      number: "500+",
      label: "Homes Delivered",
      description: "Across the Southwest"
    },
    {
      number: "98%",
      label: "Customer Satisfaction", 
      description: "Rating from homeowners"
    },
    {
      number: "3-6",
      label: "Months Build Time",
      description: "vs 12+ traditional"
    },
    {
      number: "30%",
      label: "Energy Savings",
      description: "Compared to stick-built"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-gray-100/50"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-100/30 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-green-100/30 to-transparent rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            What Our Homeowners Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Hear from families who've made the smart choice with modular homes.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-3xl lg:text-4xl font-bold text-dark-primary mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-gray-800 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative bg-white/20 backdrop-blur-sm border border-white/40 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="absolute top-4 right-4 text-gray-200">
                    <Quote className="w-8 h-8" />
                  </div>
                  
                  {/* Stars */}
                  <div className="flex justify-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-900 mb-6 text-lg leading-relaxed italic font-medium">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex flex-col items-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mb-3"
                    />
                    <div>
                      <div className="font-semibold text-dark-primary" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-600 mb-6">
            Ready to join hundreds of satisfied homeowners?
          </p>
          <motion.button
            className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-gray-700 hover:from-gray-900 hover:to-black"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const appointmentSection = document.getElementById('schedule-consultation-section');
              if (appointmentSection) {
                appointmentSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Start Your Journey Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;