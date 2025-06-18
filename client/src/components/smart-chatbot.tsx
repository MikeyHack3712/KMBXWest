import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const SmartChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m here to help you learn about KMBX West Homes and our modular housing solutions. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Smart response system based on keywords
  const generateResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    // Pricing questions
    if (input.includes('price') || input.includes('cost') || input.includes('expensive') || input.includes('affordable')) {
      return 'Our homes range from $65,000 to $425,000 depending on size and type. Modular homes: Urban Studio ($89k), Family Haven ($185k), Executive Retreat ($275k), Luxury Estate ($425k). Container homes: Compact Living ($65k), Modern Duo ($125k), Family Container ($185k), Executive Container ($275k). Modular homes are typically 10-20% cheaper than traditional construction!';
    }
    
    // Modular vs traditional
    if (input.includes('modular') && (input.includes('traditional') || input.includes('better') || input.includes('advantage'))) {
      return 'Modular homes offer significant advantages: 30-50% faster build time (3-5 months vs 9-18 months), 10-20% cost savings, superior quality control in factory settings, no weather delays, and they\'re eligible for conventional mortgages. They\'re also more energy-efficient and environmentally friendly!';
    }
    
    // Time/speed questions
    if (input.includes('time') || input.includes('fast') || input.includes('quick') || input.includes('how long')) {
      return 'Our modular homes are built 30-50% faster than traditional homes! Most of our homes can be completed in 3-5 months total, compared to 9-18 months for traditional construction. The factory-built process eliminates weather delays and ensures consistent progress.';
    }
    
    // Size/space questions
    if (input.includes('size') || input.includes('bedroom') || input.includes('bathroom') || input.includes('square feet')) {
      return 'We offer homes from 320 to 2,800 sq ft. Our smallest is the Compact Living (320 sq ft, 1 bed/1 bath) and largest is the Luxury Estate (2,800 sq ft, 5 bed/4 bath). We have options for studios, families, and luxury living with highly customizable floor plans.';
    }
    
    // Quality questions
    if (input.includes('quality') || input.includes('durable') || input.includes('sturdy') || input.includes('building codes')) {
      return 'Our modular homes are engineered to meet or exceed all building codes and are actually built to higher standards since they must withstand transportation. Factory construction provides consistent quality control with professional inspections throughout the build process.';
    }
    
    // Customization questions
    if (input.includes('custom') || input.includes('modify') || input.includes('change') || input.includes('options')) {
      return 'Yes! Our modular homes are highly customizable. You can modify floor plans, choose finishes, add features, and personalize your home to fit your lifestyle. Our design team works with you to create your perfect home within our flexible modular system.';
    }
    
    // Environmental questions
    if (input.includes('green') || input.includes('eco') || input.includes('environment') || input.includes('energy') || input.includes('sustainable')) {
      return 'Modular homes are much more environmentally friendly! They generate 15% less waste, use sustainable materials, and are more energy-efficient by default. Factory construction reduces material waste and our homes often exceed energy efficiency standards.';
    }
    
    // Financing questions
    if (input.includes('finance') || input.includes('mortgage') || input.includes('loan') || input.includes('bank')) {
      return 'Great news! Modular homes are now eligible for conventional mortgages and standard appraisals, just like traditional homes. Most major lenders accept modular construction, and financing options are widely available.';
    }
    
    // Appointment/tour questions
    if (input.includes('appointment') || input.includes('tour') || input.includes('visit') || input.includes('schedule') || input.includes('meet')) {
      return 'I\'d love to help you schedule a consultation! You can book an appointment using our scheduling system on the website - just click "Schedule Tour" in the navigation or scroll to the appointment section. Our team will be happy to show you our homes and answer all your questions in person.';
    }
    
    // Location/delivery questions
    if (input.includes('location') || input.includes('deliver') || input.includes('where') || input.includes('area')) {
      return 'We serve a wide area for modular home delivery and installation. The exact service area depends on your specific location and local regulations. I recommend scheduling a consultation where our team can discuss delivery options and site requirements for your area.';
    }
    
    // Foundation questions
    if (input.includes('foundation') || input.includes('basement') || input.includes('site prep')) {
      return 'Site preparation and foundation work are handled locally before your modular home arrives. We work with trusted local contractors to ensure proper foundation and utilities are ready. This is typically completed while your home is being built in our factory, maximizing efficiency.';
    }
    
    // Company/founders questions
    if (input.includes('company') || input.includes('founded') || input.includes('wellington') || input.includes('sandra') || input.includes('rod')) {
      return 'KMBX West Homes was founded by Sandra and Rod Wellington with a vision to revolutionize housing through modular construction. We\'re passionate about providing "Fast Builds. Forever Homes" - combining speed, quality, and sustainability in every home we build.';
    }
    
    // General greetings
    if (input.includes('hello') || input.includes('hi') || input.includes('hey') || input.includes('good morning') || input.includes('good afternoon')) {
      return 'Hello! Welcome to KMBX West Homes. I\'m here to help you learn about our modular homes. Would you like to know about our home models, pricing, or the benefits of modular construction?';
    }
    
    // Thank you
    if (input.includes('thank') || input.includes('thanks')) {
      return 'You\'re very welcome! I\'m here anytime you have questions about modular homes. Feel free to ask about pricing, features, or schedule a tour to see our homes in person. We\'re excited to help you find your perfect home!';
    }
    
    // Default helpful response
    return 'I\'d be happy to help you with information about KMBX West Homes! I can tell you about our home models and pricing ($65k-$425k), the advantages of modular construction (faster, cheaper, better quality), customization options, or help you schedule a consultation. What would you like to know more about?';
  };

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate thinking time
    setTimeout(() => {
      const response = generateResponse(userMessage.content);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-earth-primary to-earth-secondary text-white shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 z-40 overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 rounded-t-2xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-earth-primary rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    KMBX Assistant
                  </h3>
                  <p className="text-xs text-slate-300">Smart modular homes expert</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 h-[340px] p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-start space-x-2 ${
                      message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === 'user' 
                        ? 'bg-earth-primary text-white' 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {message.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`max-w-[280px] ${message.role === 'user' ? 'text-right' : ''}`}>
                      <div className={`p-3 rounded-2xl ${
                        message.role === 'user'
                          ? 'bg-earth-primary text-white rounded-br-md'
                          : 'bg-slate-100 text-slate-800 rounded-bl-md'
                      }`}>
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 px-1">
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-start space-x-2"
                  >
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-slate-600" />
                    </div>
                    <div className="bg-slate-100 p-3 rounded-2xl rounded-bl-md">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t border-gray-100">
              <div className="flex space-x-2">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about modular homes..."
                  disabled={isLoading}
                  className="flex-1 rounded-full border-slate-200 focus:border-earth-primary"
                />
                <Button
                  onClick={sendMessage}
                  disabled={!inputValue.trim() || isLoading}
                  className="w-10 h-10 rounded-full bg-earth-primary hover:bg-earth-secondary p-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SmartChatbot;