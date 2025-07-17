import { motion } from 'framer-motion';
import { FileText, Scale, AlertTriangle, Users, Clock, DollarSign } from 'lucide-react';

const TermsOfService = () => {
  const sections = [
    {
      icon: Users,
      title: "Acceptance of Terms",
      content: [
        "By accessing and using the KMBX West website, you accept and agree to be bound by these Terms of Service",
        "These terms apply to all visitors, users, and customers of our services",
        "If you do not agree to these terms, please do not use our website or services",
        "We reserve the right to update these terms at any time without prior notice"
      ]
    },
    {
      icon: FileText,
      title: "Description of Services",
      content: [
        "KMBX West provides project management services for modular home construction",
        "We offer design consultation, planning, and coordination services",
        "Our services include connecting clients with qualified contractors and suppliers",
        "We provide information and resources about modular home construction",
        "Final construction and installation services are performed by licensed third-party contractors"
      ]
    },
    {
      icon: Scale,
      title: "User Responsibilities",
      content: [
        "You must provide accurate and complete information when using our services",
        "You are responsible for maintaining the confidentiality of your account information",
        "You agree not to use our services for any unlawful or prohibited purposes",
        "You must not attempt to gain unauthorized access to our systems",
        "You are responsible for all activities that occur under your account"
      ]
    },
    {
      icon: DollarSign,
      title: "Pricing and Payment",
      content: [
        "Consultation fees and service charges will be clearly communicated before engagement",
        "Payment terms will be specified in individual service agreements",
        "All prices are subject to change without notice",
        "Refunds are handled according to our refund policy outlined in service agreements",
        "You are responsible for all applicable taxes and fees"
      ]
    },
    {
      icon: AlertTriangle,
      title: "Limitations of Liability",
      content: [
        "KMBX West provides project management services and does not perform construction work",
        "We are not liable for actions or omissions of third-party contractors",
        "Our liability is limited to the amount paid for our services",
        "We make no warranties about the completeness or accuracy of information provided",
        "We are not responsible for delays or issues beyond our reasonable control"
      ]
    },
    {
      icon: Clock,
      title: "Intellectual Property",
      content: [
        "All content on this website is owned by KMBX West or licensed to us",
        "You may not reproduce, distribute, or create derivative works without permission",
        "Our trademarks and logos may not be used without written consent",
        "User-submitted content may be used by us for business purposes",
        "We respect the intellectual property rights of others"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border border-earth-primary/20 shadow-lg mb-6">
            <Scale className="w-5 h-5 text-earth-primary" />
            <span className="text-earth-primary font-medium">Legal Agreement</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-amber-800 to-yellow-900 bg-clip-text text-transparent mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Terms of Service
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            These terms govern your use of KMBX West's website and services. Please read them carefully.
          </p>
          <div className="text-sm text-gray-500 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full inline-block">
            Last Updated: January 2025
          </div>
        </motion.div>

        {/* Content Sections */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-2xl mr-4">
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {section.title}
                </h2>
              </div>
              
              <ul className="space-y-4">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <span className="text-gray-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Additional Legal Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 space-y-8"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Governing Law
            </h3>
            <p className="text-gray-700 leading-relaxed">
              These Terms of Service are governed by and construed in accordance with the laws of the United States. 
              Any disputes arising from these terms will be resolved through binding arbitration in accordance with 
              the rules of the American Arbitration Association.
            </p>
          </div>

          <div className="bg-gradient-to-r from-earth-primary to-earth-secondary rounded-3xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Questions About These Terms?
            </h3>
            <p className="text-white/90 mb-6 leading-relaxed">
              If you have any questions about these Terms of Service, please contact our legal team.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <a href="mailto:legal@kmbxwest.com" className="text-white hover:text-white/80 transition-colors">
                legal@kmbxwest.com
              </a>
              <div className="hidden md:block w-1 h-1 bg-white/40 rounded-full"></div>
              <a href="tel:+18003150242" className="text-white hover:text-white/80 transition-colors">
                (800) 315-0242
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;