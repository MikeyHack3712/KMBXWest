import { motion } from 'framer-motion';
import AboutSection from '@/components/about-section';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Users, Home, Leaf } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'We partner with only the most trusted manufacturers to ensure every home meets our rigorous quality standards.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your dream home journey is our priority. We provide personalized service from consultation to move-in.'
    },
    {
      icon: Home,
      title: 'Innovation',
      description: 'We embrace cutting-edge modular construction techniques and smart home technologies.'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Environmental responsibility guides our choices in materials, processes, and energy efficiency.'
    }
  ];

  const timeline = [
    {
      year: '2019',
      title: 'Company Founded',
      description: 'KMBX West Homes was established with a vision to revolutionize homebuilding through modular construction.'
    },
    {
      year: '2020',
      title: 'First 50 Homes',
      description: 'Successfully delivered our first 50 modular homes, establishing our reputation for quality and service.'
    },
    {
      year: '2021',
      title: 'Sustainability Focus',
      description: 'Launched our eco-friendly home line with net-zero energy options and sustainable materials.'
    },
    {
      year: '2022',
      title: 'Smart Home Integration',
      description: 'Introduced comprehensive smart home packages with cutting-edge automation technology.'
    },
    {
      year: '2023',
      title: '200+ Homes Delivered',
      description: 'Reached our milestone of 200+ happy families in their new modular homes.'
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-tech-blue to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              About KMBX West Homes
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're passionate about making high-quality, sustainable housing accessible to everyone through innovative modular construction
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section Component */}
      <AboutSection />

      {/* Values Section */}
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
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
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
                      <value.icon className="text-white text-2xl w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {value.title}
                    </h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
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
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Milestones that shaped our mission
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-earth-primary h-full"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-earth-primary mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                          {item.year}
                        </div>
                        <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                          {item.title}
                        </h3>
                        <p className="text-gray-600">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="w-8 h-8 bg-earth-primary rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
