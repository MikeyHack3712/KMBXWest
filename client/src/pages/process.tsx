import { motion } from 'framer-motion';

const Process = () => {
  const processSteps = [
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
  ];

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
              The Process
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Our comprehensive approach to bringing your modular construction project to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Steps Section */}
      <section className="py-8 bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="space-y-8">
              {processSteps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-start gap-6 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
                >
                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-earth-primary to-earth-secondary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {item.step}
                    </span>
                  </div>
                  <div className={`flex-1 bg-white rounded-2xl p-6 shadow-lg border border-earth-primary/10 ${index % 2 === 1 ? 'text-right' : ''}`}>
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

          {/* Summary Section */}
          <motion.div 
            className="mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-earth-primary/10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Why Our Process Works
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5 rounded-2xl p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-earth-primary to-earth-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">✓</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Proven Experience
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Over 60 years of combined experience in real estate construction, development, and project management.
                    </p>
                  </div>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5 rounded-2xl p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-earth-primary to-earth-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">⚡</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Efficient Timeline
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Concurrent construction processes save time and money while maintaining the highest quality standards.
                    </p>
                  </div>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5 rounded-2xl p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-earth-primary to-earth-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">🎯</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Your Vision Realized
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Clear communication and implementation ensures your design vision is understood and executed perfectly.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
                  Our systematic approach ensures that every aspect of your modular construction project is handled with professionalism, expertise, and attention to detail. From initial consultation to final finishes, we're committed to bringing your vision to life.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Process;