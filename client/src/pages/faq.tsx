import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      question: "What is a Modular Home?",
      answer: "A Modular home is a home constructed in a factory, and built in sections or modules which are then transported to the build site, where they are assembled and set on a permanent foundation onsite. Modular homes are built to state and local building codes, the same as a traditional site built home."
    },
    {
      question: "How long does it take to build a Modular home?",
      answer: "The time it takes to build a Modular home is considerably less than a traditional site built home. The time frame can be 3-4 months to complete construction. Factory construction and site development can be done concurrently, which also is a benefit to the modular process."
    },
    {
      question: "Are costs for building a Modular home the same as a site built home?",
      answer: "Costs for a modular home are traditionally less than a site built home. As well, the speed of construction, environmental factors, and energy efficiency are all benefits to modular building. Material, labor, and time for construction, can be contributing factors to less costs in building a modular home."
    },
    {
      question: "Can Modular homes be built fire resistant?",
      answer: "Especially in today's environment a modular home can be built to be highly fire resistant, through material selection, utilizing steel, concrete, fiber cement siding, and fire retardant insulation in the home."
    },
    {
      question: "Is there a difference between a Modular home and a manufactured home?",
      answer: "Modular homes are built in the factory under a controlled environment. They are built and transported to the site in sections and modules, and set in a permanent foundation. A modular home like a site built home is considered \"real property.\" Modular homes are constructed under the same safety and construction standards as a site built home, and thus governed by state and local building codes. A manufactured home formerly known as a \"mobile\" home until 1976, is also built in a factory. However, a manufactured home is built on a chassis according to Federal (Dept. of Housing and Urban Development (HUD) guidelines, and is typically not built on a permanent foundation. A manufactured home unlike a modular home is considered \"personal property.\""
    },
    {
      question: "Are floor plans available for Modular home buyers to see?",
      answer: "There are state approved floor plans a home buyer can see and review. As well, customizations and modifications are possible to the floor plans, finishes, and other amenities, but may include additional costs."
    },
    {
      question: "Can you finance a Modular home?",
      answer: "Modular homes can be financed through traditional lenders, just as site built homes are financed through conventional, FHA, or VA loans."
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-earth-primary/10 to-earth-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about modular homes and our construction process
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="pt-8 pb-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-100 last:border-b-0">
                    <AccordionTrigger className="px-8 py-6 text-left hover:bg-gray-50 transition-colors duration-200">
                      <h3 className="text-lg md:text-xl font-semibold text-dark-primary" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {faq.question}
                      </h3>
                    </AccordionTrigger>
                    <AccordionContent className="px-8 pb-6">
                      <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                        {faq.answer}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.div>

          {/* Additional Help Section */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-gradient-to-r from-earth-primary/10 to-earth-secondary/10 rounded-2xl p-8">
              <h3 className="text-2xl md:text-3xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Have More Questions?
              </h3>
              <p className="text-gray-700 mb-6 text-lg max-w-2xl mx-auto">
                Our team is here to help you understand every aspect of the modular home building process. Contact us for personalized answers to your specific questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => {
                    const appointmentSection = document.getElementById('schedule-consultation-section');
                    if (appointmentSection) {
                      appointmentSection.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      // If not on home page, navigate to home page first
                      window.location.href = '/#schedule-consultation-section';
                    }
                  }}
                  className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-earth-primary to-earth-secondary text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Schedule Consultation
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;