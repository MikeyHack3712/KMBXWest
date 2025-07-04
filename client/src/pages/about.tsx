import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Target, Award, Building, Calendar, CheckCircle } from 'lucide-react';
import { Link } from 'wouter';
import aboutImage from '@assets/AdobeStock_1018489625-scaled_1751622512457.jpeg';

const About = () => {
  const services = [
    {
      icon: Target,
      title: 'Project Management',
      description: 'Complete oversight from initial planning through final construction completion'
    },
    {
      icon: Building,
      title: 'Construction Coordination',
      description: 'Managing all moving parts and ensuring seamless coordination between teams'
    },
    {
      icon: Users,
      title: 'Client Advocacy',
      description: 'Working on your behalf to protect your interests throughout the entire process'
    },
    {
      icon: CheckCircle,
      title: 'Quality Oversight',
      description: 'Ensuring your vision comes to fruition with attention to every detail'
    }
  ];

  const experienceAreas = [
    'Real Estate Construction',
    'Development',
    'Consultation', 
    'Finance',
    'Legal',
    'Sales'
  ];

  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-earth-primary/10 to-earth-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-dark-primary mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              About Us
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="prose prose-lg max-w-none">
                <p className="text-xl leading-relaxed text-gray-800 mb-8">
                  The KMBX WEST team exists to be of service to <strong>YOU</strong>, the new homeowner, business owner, developer, church, or governmental entity. From Project Management through construction we will work together with you and for you, to ensure that you as an owner experience a smooth modular building process from beginning to end.
                </p>
                
                <p className="text-lg leading-relaxed text-gray-700 mb-8">
                  With over <strong>60 years of combined experience</strong> in every facet of real estate construction, development, consultation, finance, legal, and sales, we are committed not only to the development, and enhancement of the modular building industry. But most importantly we're dedicated to carry out your vision, and the overall completion of your modular construction project.
                </p>
                
                <p className="text-lg leading-relaxed text-gray-700 mb-12">
                  The benefits for modular construction are many, however it involves several moving parts, that must be coordinated and managed from beginning to end. The KMBX team will manage, implement, coordinate, and work on your behalf, to provide you as a new modular owner, with the oversight and management, necessary to bring your design and vision to fruition.
                </p>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={aboutImage} 
                  alt="KMBX WEST team construction management" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive project management for your modular construction journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-earth-primary to-earth-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <service.icon className="text-white text-2xl w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {service.title}
                    </h3>
                    <p className="text-gray-600">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              60+ Years of Combined Experience
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our expertise spans every aspect of real estate and construction
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {experienceAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-earth-primary to-earth-secondary text-white p-6 rounded-xl text-center font-semibold text-lg"
              >
                {area}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-earth-primary to-earth-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's work together to bring your modular construction vision to life with professional project management from start to finish.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-earth-primary hover:bg-gray-100 font-semibold px-8 py-4">
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Consultation
                </Button>
              </Link>
              <Link href="/homes">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-earth-primary font-semibold px-8 py-4">
                  View Our Homes
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;