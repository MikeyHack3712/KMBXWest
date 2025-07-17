import { motion } from 'framer-motion';
import { Cookie, Settings, BarChart3, Shield, Trash2, Info } from 'lucide-react';

const CookiePolicy = () => {
  const cookieTypes = [
    {
      icon: Shield,
      title: "Essential Cookies",
      description: "These cookies are necessary for the website to function properly and cannot be disabled.",
      examples: [
        "Session management cookies",
        "Security and authentication cookies",
        "Load balancing cookies",
        "Form submission cookies"
      ],
      canDisable: false
    },
    {
      icon: BarChart3,
      title: "Analytics Cookies",
      description: "These cookies help us understand how visitors interact with our website.",
      examples: [
        "Google Analytics cookies",
        "Page view tracking",
        "User behavior analysis",
        "Traffic source identification"
      ],
      canDisable: true
    },
    {
      icon: Settings,
      title: "Functional Cookies",
      description: "These cookies enable enhanced functionality and personalization.",
      examples: [
        "Language preference cookies",
        "Theme preference cookies",
        "Form auto-fill cookies",
        "User interface customization"
      ],
      canDisable: true
    }
  ];

  const managementSteps = [
    {
      title: "Browser Settings",
      description: "You can control cookies through your browser settings. Most browsers allow you to block or delete cookies."
    },
    {
      title: "Third-Party Tools",
      description: "Use privacy tools and browser extensions to manage cookies and tracking across websites."
    },
    {
      title: "Opt-Out Links",
      description: "Many analytics and advertising services provide direct opt-out mechanisms."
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
            <Cookie className="w-5 h-5 text-earth-primary" />
            <span className="text-earth-primary font-medium">Cookie Information</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-amber-800 to-yellow-900 bg-clip-text text-transparent mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Cookie Policy
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            This policy explains how KMBX West uses cookies and similar technologies to enhance your browsing experience.
          </p>
          <div className="text-sm text-gray-500 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full inline-block">
            Last Updated: January 2025
          </div>
        </motion.div>

        {/* What Are Cookies Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 mb-12"
        >
          <div className="flex items-center mb-6">
            <div className="p-3 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-2xl mr-4">
              <Info className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              What Are Cookies?
            </h2>
          </div>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            Cookies are small text files that are placed on your device when you visit our website. They help us 
            provide you with a better experience by remembering your preferences and understanding how you use our site.
          </p>
          
          <p className="text-gray-700 leading-relaxed">
            We use both session cookies (which expire when you close your browser) and persistent cookies 
            (which remain on your device until they expire or you delete them).
          </p>
        </motion.div>

        {/* Cookie Types */}
        <div className="space-y-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Types of Cookies We Use
          </h2>
          
          {cookieTypes.map((type, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="p-3 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-2xl mr-4">
                    <type.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {type.title}
                  </h3>
                </div>
                <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                  type.canDisable 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-orange-100 text-orange-800'
                }`}>
                  {type.canDisable ? 'Can be disabled' : 'Always active'}
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                {type.description}
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Examples:</h4>
                  <ul className="space-y-2">
                    {type.examples.map((example, exampleIndex) => (
                      <li key={exampleIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-600">{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cookie Management */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 mb-12"
        >
          <div className="flex items-center mb-6">
            <div className="p-3 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-2xl mr-4">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Managing Your Cookie Preferences
            </h2>
          </div>
          
          <div className="space-y-6">
            {managementSteps.map((step, index) => (
              <div key={index} className="flex items-start">
                <div className="w-8 h-8 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-700">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Browser Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 mb-12"
        >
          <div className="flex items-center mb-6">
            <div className="p-3 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-2xl mr-4">
              <Trash2 className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              How to Delete Cookies
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Desktop Browsers:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Chrome: Settings → Privacy and Security → Clear browsing data</li>
                <li>• Firefox: Settings → Privacy & Security → Clear Data</li>
                <li>• Safari: Preferences → Privacy → Manage Website Data</li>
                <li>• Edge: Settings → Privacy → Clear browsing data</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Mobile Browsers:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Chrome Mobile: Settings → Privacy → Clear browsing data</li>
                <li>• Safari Mobile: Settings → Safari → Clear History and Website Data</li>
                <li>• Firefox Mobile: Settings → Data Management → Clear private data</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-earth-primary to-earth-secondary rounded-3xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Questions About Cookies?
          </h3>
          <p className="text-white/90 mb-6 leading-relaxed">
            If you have any questions about our cookie policy or how we use cookies, please contact us.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a href="mailto:privacy@kmbxwest.com" className="text-white hover:text-white/80 transition-colors">
              privacy@kmbxwest.com
            </a>
            <div className="hidden md:block w-1 h-1 bg-white/40 rounded-full"></div>
            <a href="tel:+18003150242" className="text-white hover:text-white/80 transition-colors">
              (800) 315-0242
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CookiePolicy;