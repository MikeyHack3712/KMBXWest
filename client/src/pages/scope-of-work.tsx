import { motion } from 'framer-motion';
import scopeImage1 from '@assets/AdobeStock_977338453-scaled_1751623119395.jpeg';
import scopeImage2 from '@assets/AdobeStock_845254034-2048x1148_1751623122744.jpeg';

const ScopeOfWork = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5">
      {/* Hero Section */}
      <section className="py-2 pt-20 bg-gradient-to-br from-earth-primary/10 to-earth-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-amber-800 to-yellow-900 bg-clip-text text-transparent mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Scope of Work
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Understanding what we do and how we serve your modular construction needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-8 bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* First Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-earth-primary/10 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-earth-primary/10 to-earth-secondary/10 z-10"></div>
                  <img 
                    src={scopeImage1} 
                    alt="Professional construction team coordination" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 bg-gradient-to-br from-white to-earth-primary/5">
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
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg h-full">
                <div className="prose prose-base max-w-none">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    Our Comprehensive Services
                  </h2>
                  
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
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-earth-primary/10 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-600/10 to-emerald-600/10 z-10"></div>
                  <img 
                    src={scopeImage2} 
                    alt="Modular construction site management" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 bg-gradient-to-br from-white to-earth-secondary/5">
                  <div className="flex items-center mb-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full mr-3"></div>
                    <h3 className="font-semibold text-gray-900 text-lg">Site Management</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Comprehensive modular construction site management and quality oversight.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Additional Services Section */}
          <motion.div 
            className="mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-earth-primary/10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                What We Deliver
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    title: "Project Management",
                    description: "End-to-end oversight of your modular construction project from conception to completion."
                  },
                  {
                    title: "Team Coordination",
                    description: "Professional coordination of all construction teams, trades, and stakeholders."
                  },
                  {
                    title: "Quality Assurance",
                    description: "Rigorous quality control processes to ensure your project meets the highest standards."
                  },
                  {
                    title: "Vendor Relations",
                    description: "Established relationships with trusted fabricators, contractors, and suppliers."
                  },
                  {
                    title: "Timeline Management",
                    description: "Efficient scheduling and timeline coordination to keep your project on track."
                  },
                  {
                    title: "Vision Implementation",
                    description: "Clear communication and implementation of your design vision throughout the process."
                  }
                ].map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5 rounded-2xl p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {service.title}
                      </h3>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ScopeOfWork;