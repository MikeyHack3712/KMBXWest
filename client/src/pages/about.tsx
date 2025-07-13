import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Target, Award, Building, Calendar, CheckCircle, ArrowRight, Heart, Shield, Home } from 'lucide-react';
import { Link } from 'wouter';
import aboutImage from '@assets/AdobeStock_1018489625-scaled_1751622512457.jpeg';
import modularScaleImage from '@assets/AdobeStock_1268733767-2048x1148_1751623679837.jpeg';

const About = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-amber-50/30">
      {/* Hero Section with Visual Appeal */}
      <section className="relative py-16 pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-earth-primary/5 to-earth-secondary/10"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-earth-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-earth-secondary/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border border-earth-primary/20 shadow-lg mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Heart className="w-5 h-5 text-earth-primary" />
              <span className="text-earth-primary font-medium">Your Dream. Our Expertise.</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Meet the <span className="bg-gradient-to-r from-earth-primary to-earth-secondary bg-clip-text text-transparent">KMBX West</span> Team
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Where <strong>60+ years of combined experience</strong> meets your vision for the perfect modular home
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story-Driven Content Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Opening Hook */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-earth-primary/10 to-earth-secondary/10 px-6 py-3 rounded-full border border-earth-primary/20 mb-6">
              <Shield className="w-5 h-5 text-earth-primary" />
              <span className="text-earth-primary font-medium">Your Journey Starts Here</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Why We Exist: <span className="text-earth-primary">For You</span>
            </h2>
          </motion.div>

          {/* Main Story Grid */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            
            {/* Compelling Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Opening Statement */}
              <div className="bg-white/70 backdrop-blur-sm border border-earth-primary/20 rounded-3xl p-8 shadow-lg">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-gradient-to-r from-earth-primary to-earth-secondary w-12 h-12 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Built Around You</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Whether you're a <strong>new homeowner</strong>, business owner, developer, church, or governmental entity — the KMBX West team exists to serve <strong className="text-earth-primary">YOU</strong>.
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed ml-16">
                  From project management through construction, we work together with you and for you, ensuring a smooth modular building experience from start to finish.
                </p>
              </div>

              {/* Experience Highlight */}
              <div className="bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5 border border-earth-primary/20 rounded-3xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-gradient-to-r from-earth-secondary to-earth-primary w-12 h-12 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">60+ Years of Mastery</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Our combined expertise spans <strong>every facet</strong> of real estate: construction, development, consultation, finance, legal, and sales.
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed ml-16">
                  We're not just committed to advancing the modular building industry — we're dedicated to bringing <strong className="text-earth-primary">your vision to life</strong>.
                </p>
              </div>
            </motion.div>

            {/* Enhanced Visual Story */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative"
            >
              {/* Background decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-earth-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-earth-secondary/10 rounded-full blur-2xl"></div>
              
              {/* Main image card */}
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-earth-primary/20 transform transition-all duration-700 hover:scale-[1.02] hover:shadow-3xl group">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-earth-primary/10 to-earth-secondary/10 z-10"></div>
                  <img 
                    src={aboutImage} 
                    alt="Professional construction team managing modular building project" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Floating badge */}
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-earth-primary/20 shadow-lg">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-earth-primary" />
                      <span className="text-earth-primary font-semibold text-sm">Expert Management</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 bg-gradient-to-br from-white to-stone-50/50">
                  <div className="flex items-center mb-4">
                    <div className="bg-gradient-to-r from-earth-primary to-earth-secondary w-3 h-3 rounded-full mr-4"></div>
                    <h3 className="font-bold text-gray-900 text-xl">Your Dedicated Partners</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Professional project management ensuring every detail of your modular building process is expertly coordinated from vision to reality.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Value Proposition */}
          <motion.div 
            className="mt-20 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="bg-gradient-to-r from-earth-primary/5 to-earth-secondary/5 border border-earth-primary/20 rounded-3xl p-12 max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Home className="w-8 h-8 text-earth-primary" />
                <h3 className="text-3xl font-bold text-gray-900">The KMBX West Difference</h3>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Modular construction involves many moving parts that must be expertly coordinated. The KMBX West team manages, implements, and coordinates every aspect on your behalf — providing the oversight and management necessary to bring your design and vision to <strong className="text-earth-primary">fruition</strong>.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/scope-of-work">
                  <Button className="bg-gradient-to-r from-earth-primary to-earth-secondary hover:from-earth-primary/90 hover:to-earth-secondary/90 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg">
                    See Our Process <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/consultation">
                  <Button variant="outline" className="border-earth-primary text-earth-primary hover:bg-earth-primary hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105">
                    Schedule Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Inspiring Vision Showcase */}
      <section className="py-20 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-stone-50 to-amber-50/30"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-earth-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-earth-secondary/5 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border border-earth-primary/20 shadow-lg mb-6">
              <Target className="w-5 h-5 text-earth-primary" />
              <span className="text-earth-primary font-medium">Excellence in Every Detail</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Where <span className="bg-gradient-to-r from-earth-primary to-earth-secondary bg-clip-text text-transparent">Vision</span> Meets Reality
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience the perfect blend of architectural beauty, environmental harmony, and expert craftsmanship
            </p>
          </motion.div>

          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Enhanced showcase card */}
            <div className="relative group">
              {/* Decorative elements */}
              <div className="absolute -top-8 -left-8 w-24 h-24 bg-earth-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-earth-secondary/10 rounded-full blur-2xl"></div>
              
              <div className="relative bg-white/90 backdrop-blur-lg rounded-3xl overflow-hidden shadow-2xl border border-earth-primary/20 transform transition-all duration-700 hover:scale-[1.01] hover:shadow-3xl">
                <div className="aspect-[16/9] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-earth-primary/10 to-earth-secondary/10 z-10"></div>
                  <img 
                    src={modularScaleImage} 
                    alt="Stunning modular home showcasing architectural excellence and landscape integration" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Floating stats */}
                  <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-6 py-4 rounded-2xl border border-earth-primary/20 shadow-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-earth-primary">60+</div>
                      <div className="text-sm text-gray-600 font-medium">Years Experience</div>
                    </div>
                  </div>
                  
                  {/* Bottom overlay badge */}
                  <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-xl border border-earth-primary/20 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="bg-gradient-to-r from-earth-primary to-earth-secondary w-3 h-3 rounded-full"></div>
                      <span className="font-semibold text-gray-900">Architectural Excellence</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 bg-gradient-to-br from-white to-stone-50/50">
                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div className="flex flex-col items-center">
                      <div className="bg-earth-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                        <Building className="w-6 h-6 text-earth-primary" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Expert Design</h4>
                      <p className="text-gray-600 text-sm">Beautiful architecture meets functional living spaces</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="bg-earth-secondary/10 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                        <Shield className="w-6 h-6 text-earth-secondary" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Quality First</h4>
                      <p className="text-gray-600 text-sm">Premium materials and construction standards</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="bg-earth-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                        <Heart className="w-6 h-6 text-earth-primary" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Your Vision</h4>
                      <p className="text-gray-600 text-sm">Customized to your lifestyle and preferences</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>



      {/* Call to Action */}
      <section className="py-2 bg-gradient-to-r from-earth-primary to-earth-secondary">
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
              <Link href="/consultation">
                <Button size="lg" className="bg-gradient-to-r from-earth-primary to-earth-secondary text-white hover:from-blue-700 hover:to-blue-800 font-semibold px-8 py-4">
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Consultation
                </Button>
              </Link>
              <Link href="/gallery">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-earth-primary font-semibold px-8 py-4">
                  View Our Gallery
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