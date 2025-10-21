import { motion } from 'framer-motion';
import { Shield, Eye, Lock, Database, UserCheck, AlertCircle } from 'lucide-react';

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: Database,
      title: "Information We Collect",
      content: [
        "Personal information you provide when contacting us (name, email, phone number)",
        "Information submitted through our consultation request forms",
        "Email addresses provided for newsletter subscriptions",
        "Technical information such as IP address, browser type, and device information",
        "Usage data including pages visited and time spent on our website"
      ]
    },
    {
      icon: Eye,
      title: "How We Use Your Information",
      content: [
        "To respond to your inquiries and provide customer service",
        "To schedule and manage consultation appointments",
        "To send newsletter updates about our services and home designs",
        "To improve our website functionality and user experience",
        "To comply with legal obligations and protect our rights"
      ]
    },
    {
      icon: Shield,
      title: "Information Sharing",
      content: [
        "We do not sell, trade, or rent your personal information to third parties",
        "We may share information with trusted service providers who assist in our operations",
        "Information may be disclosed if required by law or to protect our rights",
        "We may share aggregate, non-personal information for business purposes"
      ]
    },
    {
      icon: Lock,
      title: "Data Security",
      content: [
        "We implement appropriate technical and organizational security measures",
        "All data transmission is encrypted using SSL/TLS protocols",
        "Access to personal information is restricted to authorized personnel only",
        "We regularly review and update our security practices"
      ]
    },
    {
      icon: UserCheck,
      title: "Your Rights",
      content: [
        "Right to access your personal information we hold",
        "Right to request correction of inaccurate information",
        "Right to request deletion of your personal information",
        "Right to opt-out of marketing communications",
        "Right to withdraw consent at any time"
      ]
    },
    {
      icon: AlertCircle,
      title: "Cookies and Tracking",
      content: [
        "We use cookies to enhance your browsing experience",
        "Essential cookies are necessary for website functionality",
        "Analytics cookies help us understand website usage patterns",
        "You can control cookie preferences through your browser settings"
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
            <Shield className="w-5 h-5 text-earth-primary" />
            <span className="text-earth-primary font-medium">Privacy & Data Protection</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Your privacy is important to us. This policy explains how KMBX West collects, uses, and protects your personal information.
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

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-3xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Questions About This Policy?
          </h3>
          <p className="text-white/90 mb-6 leading-relaxed">
            If you have any questions about this Privacy Policy or how we handle your personal information, please contact us.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a href="mailto:rod@kmbxwest.com" className="text-white hover:text-white/80 transition-colors" data-testid="link-email">
              rod@kmbxwest.com
            </a>
            <div className="hidden md:block w-1 h-1 bg-white/40 rounded-full"></div>
            <a href="tel:+18003150242" className="text-white hover:text-white/80 transition-colors" data-testid="link-phone">
              (800) 315-0242
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;