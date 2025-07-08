import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Target, Award, Building, Calendar, CheckCircle } from 'lucide-react';
import { Link } from 'wouter';
import aboutImage from '@assets/AdobeStock_1018489625-scaled_1751622512457.jpeg';
import scopeImage1 from '@assets/AdobeStock_977338453-scaled_1751623119395.jpeg';
import scopeImage2 from '@assets/AdobeStock_845254034-2048x1148_1751623122744.jpeg';
import modularScaleImage from '@assets/AdobeStock_1268733767-2048x1148_1751623679837.jpeg';

const About = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      {/* Hero Section */}
      <section className="py-2 pt-20 bg-gradient-to-br from-earth-primary/10 to-earth-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              About Us
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="pt-8 pb-20 bg-gradient-to-br from-blue-50 to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="prose prose-lg max-w-none">
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                  The KMBX WEST team exists to be of service to <strong>YOU</strong>, the new homeowner, business owner, developer, church, or governmental entity. From Project Management through construction we will work together with you and for you, to ensure that you as an owner experience a smooth modular building process from beginning to end.
                </p>
                
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                  With over <strong>60 years of combined experience</strong> in every facet of real estate construction, development, consultation, finance, legal, and sales, we are committed not only to the development, and enhancement of the modular building industry. But most importantly we're dedicated to carry out your vision, and the overall completion of your modular construction project.
                </p>
                
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                  The benefits for modular construction are many, however it involves several moving parts, that must be coordinated and managed from beginning to end. The KMBX team will manage, implement, coordinate, and work on your behalf, to provide you as a new modular owner, with the oversight and management, necessary to bring your design and vision to fruition.
                </p>
              </div>
            </motion.div>

            {/* Image with Card Design */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-blue-100/50 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-sky-600/10 z-10"></div>
                  <img 
                    src={aboutImage} 
                    alt="KMBX WEST team construction management" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 bg-gradient-to-br from-white to-blue-50/30">
                  <div className="flex items-center mb-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full mr-3"></div>
                    <h3 className="font-semibold text-gray-900 text-lg">Professional Team</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    KMBX WEST team providing professional construction management and project oversight services.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scope of What We Do Section */}
      <section className="py-2 bg-gradient-to-br from-blue-50 to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Scope of What We Do
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* First Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-blue-100/50 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-sky-600/10 z-10"></div>
                  <img 
                    src={scopeImage1} 
                    alt="Professional construction team coordination" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 bg-gradient-to-br from-white to-blue-50/30">
                  <div className="flex items-center mb-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full mr-3"></div>
                    <h3 className="font-semibold text-gray-900 text-lg">Team Coordination</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Professional construction team coordination and project management expertise.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg h-full">
                <div className="prose prose-base max-w-none">
                  <p className="text-base leading-relaxed text-gray-700 mb-4">
                    Throughout our years of extensive experience in the real estate industry, we have benefited from the establishment of outstanding relationships, in every aspect of the real estate and construction industry. We will offer and provide dependable and experienced professionals within our team, to bring your project to completion.
                  </p>
                  
                  <p className="text-base leading-relaxed text-gray-700 mb-4">
                    The construction process in the factory as well as on the site, demands the coordination of a team working together as one. Therefore in navigating the intricacies, and at times complexities throughout the overall project, it is of the utmost importance that the clarity of YOUR vision be understood, communicated, and cohesively implemented to all parties involved in the building process.
                  </p>
                  
                  <p className="text-base leading-relaxed text-gray-700">
                    In so doing we will work together with an expectation of good, based on the experience, trust, and professionalism, of all parties contributing to the completion of the job. These characteristics will be the hallmark of our commitment to excellence on your behalf.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Second Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-blue-100/50 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-600/10 to-emerald-600/10 z-10"></div>
                  <img 
                    src={scopeImage2} 
                    alt="Modular construction site management" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 bg-gradient-to-br from-white to-green-50/30">
                  <div className="flex items-center mb-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-green-600 to-green-700 rounded-full mr-3"></div>
                    <h3 className="font-semibold text-gray-900 text-lg">Site Management</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Comprehensive modular construction site management and quality oversight.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Process Section */}
      <section className="py-2 bg-gradient-to-br from-blue-50 to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              The Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive approach to bringing your modular construction project to life
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Initial Consultation",
                  content: "We begin with an initial consultation(s) regarding your vision, your budget, the site, and potential time lines."
                },
                {
                  step: "02", 
                  title: "Site Analysis",
                  content: "We will do a site analysis, to determine the feasibility of land to determine method(s) of the construction"
                },
                {
                  step: "03",
                  title: "Fabricator Selection", 
                  content: "We will advise, determine, and select a licensed Fabricator in the Modular building industry, that best fits the needs and desires associated with your specific project"
                },
                {
                  step: "04",
                  title: "Design & Planning",
                  content: "The KMBX team will provide you with floor plans, design options, engineering, and options in general and sub contracting partners, that will efficiently and creatively complete construction of your modular home or project."
                },
                {
                  step: "05",
                  title: "Permits & Compliance",
                  content: "We will oversee and secure the necessary Permits needed to proceed, and complete construction, and fulfill the compliance of all local building and ordinance requirements"
                },
                {
                  step: "06",
                  title: "Concurrent Construction",
                  content: "Fabrication and construction site work can take place concurrently, which in turn can be a potential savings in time and money"
                },
                {
                  step: "07",
                  title: "Site Coordination",
                  content: "We will coordinate and oversee the on sight contractor and trades, beginning with the foundation, delivery and assembly of the home, connection of the utilities, and interior finishes."
                },
                {
                  step: "08",
                  title: "Fire Safety Compliance",
                  content: "We will advise and ensure fire resistant designs with fire retardant materials, that will meet codes in those areas that are considered high risk"
                },
                {
                  step: "09",
                  title: "Interior Design & Finishes",
                  content: "Advise and provide options for overall interior design and finishes, that will include sustainable, eco-friendly, and energy efficient systems"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-start gap-6 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
                >
                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-earth-primary to-earth-secondary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {item.step}
                    </span>
                  </div>
                  <div className={`flex-1 bg-white rounded-2xl p-6 shadow-lg ${index % 2 === 1 ? 'text-right' : ''}`}>
                    <h3 className="text-xl font-semibold mb-3 text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {item.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modular Home at Scale Section */}
      <section className="py-2 bg-gradient-to-br from-blue-50 to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Modular Home at Scale
            </h2>
          </motion.div>

          <motion.div
            className="max-w-5xl mx-auto group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-blue-100/50 transform transition-all duration-500 group-hover:scale-[1.01] group-hover:shadow-3xl">
              <div className="aspect-[16/10] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-sky-600/10 z-10"></div>
                <img 
                  src={modularScaleImage} 
                  alt="Modular white house, hilltop view, evening light, landscaping" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 bg-gradient-to-br from-white to-blue-50/30">
                <div className="flex items-center mb-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full mr-3"></div>
                  <h3 className="font-semibold text-gray-900 text-lg">Modular Excellence</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Modular white house, hilltop view, evening light, landscaping
                </p>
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
              <Link href="/homes">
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