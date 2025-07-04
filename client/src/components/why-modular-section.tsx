import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Zap, Shield, Leaf, DollarSign, Cog, Home } from 'lucide-react';

const WhyModularSection = () => {
  const benefits = [
    {
      icon: Zap,
      title: 'Lightning Fast Construction',
      description: 'Built in controlled factory environments, then assembled on-site in weeks, not months.',
      gradient: 'from-gray-800 to-gray-900'
    },
    {
      icon: Shield,
      title: 'Superior Quality Control',
      description: 'Factory precision means consistent quality, better materials, and zero weather delays.',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly Design',
      description: 'Reduced waste, energy-efficient materials, and sustainable building practices.',
      gradient: 'from-green-500 to-green-600'
    },
    {
      icon: DollarSign,
      title: 'Cost Predictability',
      description: 'Fixed pricing with no surprise costs or weather-related delays.',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: Cog,
      title: 'Customizable Options',
      description: 'Flexible floor plans and finishes to match your vision and lifestyle.',
      gradient: 'from-orange-500 to-orange-600'
    },
    {
      icon: Home,
      title: 'Move-In Ready',
      description: 'Complete homes delivered and installed, ready for immediate occupancy.',
      gradient: 'from-red-500 to-red-600'
    }
  ];

  const comparisonData = [
    { feature: 'Build Time', modular: '30–50% faster (often 3–5 months total)', traditional: 'Can take 9–18 months depending on complexity & weather', modularColor: 'text-green-600', traditionalColor: 'text-red-500' },
    { feature: 'Construction Method', modular: 'Built indoors in a controlled factory setting', traditional: 'Built on-site, exposed to weather and delays', modularColor: 'text-green-600', traditionalColor: 'text-red-500' },
    { feature: 'Cost Efficiency', modular: 'Typically 10–20% cheaper due to streamlined process', traditional: 'Higher labor and material costs', modularColor: 'text-green-600', traditionalColor: 'text-red-500' },
    { feature: 'Quality Control', modular: 'Consistent inspections throughout in a factory environment', traditional: 'Quality varies; dependent on crew and site conditions', modularColor: 'text-green-600', traditionalColor: 'text-yellow-500' },
    { feature: 'Environmental Impact', modular: 'Less waste, more energy-efficient, sustainable materials', traditional: 'More waste, less energy-efficient by default', modularColor: 'text-green-600', traditionalColor: 'text-red-500' },
    { feature: 'Customization', modular: 'Highly customizable with flexible design options', traditional: 'Also customizable, but can be more expensive', modularColor: 'text-green-600', traditionalColor: 'text-yellow-500' },
    { feature: 'Durability', modular: 'Engineered to meet or exceed building codes (for transport and installation)', traditional: 'Meets local building codes, less standardized', modularColor: 'text-green-600', traditionalColor: 'text-yellow-500' },
    { feature: 'Financing & Appraisal', modular: 'Now eligible for conventional mortgages and appraisals', traditional: 'Well-established financing and appraisal system', modularColor: 'text-green-600', traditionalColor: 'text-green-600' },
    { feature: 'Inspection Delays', modular: 'Fewer inspections required during on-site assembly', traditional: 'Multiple inspections throughout entire build', modularColor: 'text-green-600', traditionalColor: 'text-red-500' },
    { feature: 'Weather Delays', modular: 'None during factory build', traditional: 'Common and often cause major schedule shifts', modularColor: 'text-green-600', traditionalColor: 'text-red-500' },
    { feature: 'Move-In Ready Timeline', modular: 'Faster move-in, often within weeks after site prep', traditional: 'Extended timeline, delays more frequent', modularColor: 'text-green-600', traditionalColor: 'text-red-500' },
    { feature: 'Modern Appeal', modular: 'Tech-forward, sleek, and energy-efficient design options', traditional: 'Traditional look and feel, less futuristic appeal', modularColor: 'text-green-600', traditionalColor: 'text-yellow-500' },
    { feature: 'Investment Potential', modular: 'Growing demand and resale potential', traditional: 'Stable but slower-changing market', modularColor: 'text-green-600', traditionalColor: 'text-yellow-500' }
  ];

  return (
    <section id="why-modular-section" className="py-20 pt-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Why Choose Modular?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how modular homes are revolutionizing the construction industry with superior quality, speed, and sustainability
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <benefit.icon className="text-white w-8 h-8 drop-shadow-lg" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Comparison Chart */}
        <motion.div 
          className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="px-10 py-8 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-earth-primary/20 to-earth-secondary/20"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Modular vs Traditional Construction
              </h3>
              <p className="text-slate-300 text-lg">Comprehensive comparison across key factors</p>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-slate-50">
                <tr>
                  <th className="px-8 py-6 text-left font-bold text-lg text-slate-800" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    Feature
                  </th>
                  <th className="px-8 py-6 text-center font-bold text-lg text-earth-primary" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>Modular Homes</span>
                    </div>
                  </th>
                  <th className="px-8 py-6 text-center font-bold text-lg text-slate-600" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
                      <span>Traditional Homes</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparisonData.map((row, index) => (
                  <motion.tr 
                    key={index} 
                    className={`group hover:bg-gray-50 transition-all duration-300 ${index % 2 === 1 ? 'bg-slate-25' : 'bg-white'}`}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <td className="px-8 py-6 font-semibold text-slate-800 border-r border-gray-100 group-hover:text-slate-900 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-earth-primary rounded-full opacity-60"></div>
                        <span>{row.feature}</span>
                      </div>
                    </td>
                    <td className={`px-8 py-6 text-center font-medium ${row.modularColor} group-hover:scale-105 transition-transform`}>
                      <div className="bg-green-50 rounded-lg py-3 px-4 border border-green-100">
                        {row.modular}
                      </div>
                    </td>
                    <td className={`px-8 py-6 text-center font-medium ${row.traditionalColor} group-hover:scale-105 transition-transform`}>
                      <div className={`rounded-lg py-3 px-4 border ${
                        row.traditionalColor === 'text-red-500' 
                          ? 'bg-red-50 border-red-100' 
                          : row.traditionalColor === 'text-yellow-500'
                          ? 'bg-yellow-50 border-yellow-100'
                          : 'bg-green-50 border-green-100'
                      }`}>
                        {row.traditional}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="px-10 py-6 bg-gradient-to-r from-slate-50 to-gray-50 border-t border-gray-100">
            <div className="flex items-center justify-center space-x-8 text-sm text-slate-600">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Advantage</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span>Neutral</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>Disadvantage</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyModularSection;
