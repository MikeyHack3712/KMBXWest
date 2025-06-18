import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

const ProcessSection = () => {
  const steps = [
    {
      number: 1,
      title: 'Design & Plan',
      description: 'Customize your home with our design team and finalize all specifications',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      gradient: 'from-earth-primary to-earth-secondary'
    },
    {
      number: 2,
      title: 'Factory Build',
      description: 'Precision construction in our climate-controlled facility with quality checks',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      number: 3,
      title: 'Transport',
      description: 'Safe delivery of your home modules to your prepared foundation site',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      gradient: 'from-green-500 to-green-600'
    },
    {
      number: 4,
      title: 'Assembly',
      description: 'Expert installation and finishing touches make your home move-in ready',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      gradient: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-tech-blue to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Our Process
          </h2>
          <p className="text-xl text-gray-800 max-w-3xl mx-auto">
            From concept to completion, see how we bring your modular home to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className={`w-24 h-24 bg-gradient-to-br ${step.gradient} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <span className="text-white text-2xl font-bold drop-shadow-lg">{step.number}</span>
              </div>
              <div className="mb-6">
                <img 
                  src={step.image}
                  alt={step.title}
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
