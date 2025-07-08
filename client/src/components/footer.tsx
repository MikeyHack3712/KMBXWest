import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Instagram, Linkedin, Youtube, Phone, Mail, MapPin, Home, Sparkles } from 'lucide-react';
import { Link } from 'wouter';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { insertNewsletterSchema } from '@shared/schema';
import logoPath from '@assets/KMBX-LOGO-TRANSPARENT-300x300_1751630995813.webp';

const Footer = () => {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof insertNewsletterSchema>>({
    resolver: zodResolver(insertNewsletterSchema),
    defaultValues: {
      email: ''
    }
  });

  const newsletterMutation = useMutation({
    mutationFn: async (data: z.infer<typeof insertNewsletterSchema>) => {
      return await apiRequest('POST', '/api/newsletter', data);
    },
    onSuccess: () => {
      toast({
        title: "Subscribed!",
        description: "You've been added to our newsletter.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: z.infer<typeof insertNewsletterSchema>) => {
    newsletterMutation.mutate(data);
  };

  const quickLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/homes', label: 'Gallery', icon: Sparkles },
    { href: '/about', label: 'About Us', icon: null },
    { href: '/consultation', label: 'Consultation', icon: null }
  ];

  const services = [
    { label: 'Custom Design & Planning' },
    { label: 'Traditional Style Homes' },
    { label: 'Modern Farmhouse Designs' },
    { label: 'Luxury Home Showcases' },
    { label: 'Design Consultation' }
  ];

  const contactInfo = [
    { icon: Phone, label: 'Call Us', value: '(555) 123-4567' },
    { icon: Mail, label: 'Email', value: 'info@kmbxwest.com' },
    { icon: MapPin, label: 'Location', value: 'Serving Nationwide' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', platform: 'Facebook' },
    { icon: Instagram, href: '#', platform: 'Instagram' },
    { icon: Linkedin, href: '#', platform: 'LinkedIn' },
    { icon: Youtube, href: '#', platform: 'YouTube' }
  ];

  const legalLinks = [
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
    { href: '#', label: 'Cookie Policy' }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-2 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="flex items-center space-x-3">
              <img 
                src={logoPath} 
                alt="KMBX West" 
                className="h-12 w-12 object-contain"
              />
              <div className="font-bold text-2xl bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                KMBX West
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed text-lg">
              Crafting beautiful, traditional-style modular homes that blend timeless design with modern innovation.
            </p>
            
            {/* Social Links with Modern Design */}
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((social, index) => (
                <motion.a 
                  key={index}
                  href={social.href} 
                  className="group relative p-3 bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-xl hover:from-blue-600/20 hover:to-sky-600/20 transition-all duration-300 backdrop-blur-sm border border-gray-600/20 hover:border-blue-500/30"
                  aria-label={social.platform}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5 text-gray-300 group-hover:text-blue-400 transition-colors duration-300" />
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* Quick Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="font-bold text-xl text-white mb-6 flex items-center">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-400 to-sky-400 rounded-full mr-3"></div>
              Quick Links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href}>
                    <motion.span 
                      className="group flex items-center text-gray-300 hover:text-white transition-all duration-300 cursor-pointer text-lg"
                      whileHover={{ x: 4 }}
                    >
                      {link.icon && <link.icon className="w-4 h-4 mr-3 text-blue-400 group-hover:text-sky-400 transition-colors duration-300" />}
                      <span className="relative">
                        {link.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-sky-400 group-hover:w-full transition-all duration-300"></span>
                      </span>
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href}>
                    <span className="hover:text-white transition-colors duration-300 cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Design Specialties */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="font-bold text-xl text-white mb-6 flex items-center">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-400 to-sky-400 rounded-full mr-3"></div>
              Design Specialties
            </h3>
            <ul className="space-y-4">
              {services.map((service, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center text-gray-300 hover:text-white transition-colors duration-300 text-lg group"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-sky-400 rounded-full mr-4 group-hover:scale-125 transition-transform duration-300"></div>
                  {service.label}
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Contact & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="font-bold text-xl text-white mb-6 flex items-center">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-400 to-sky-400 rounded-full mr-3"></div>
                Get In Touch
              </h3>
              <div className="space-y-4">
                {contactInfo.map((contact, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center space-x-4 text-gray-300 hover:text-white transition-colors duration-300 group"
                    whileHover={{ x: 4 }}
                  >
                    <div className="p-2 bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-lg group-hover:from-blue-600/20 group-hover:to-sky-600/20 transition-all duration-300">
                      <contact.icon className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">{contact.label}</div>
                      <div className="text-lg font-medium">{contact.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-white">Design Updates</h4>
              <p className="text-gray-300 text-sm leading-relaxed">Stay inspired with our latest home designs and styling trends</p>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-gray-600/30 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 rounded-xl backdrop-blur-sm transition-all duration-300"
                  {...form.register('email')}
                />
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white py-3 rounded-xl font-medium hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-[1.02]"
                  disabled={newsletterMutation.isPending}
                >
                  {newsletterMutation.isPending ? 'Subscribing...' : 'Subscribe'}
                </Button>
              </form>
              {form.formState.errors.email && (
                <p className="text-red-400 text-sm mt-2">{form.formState.errors.email.message}</p>
              )}
            </div>
          </motion.div>
        </div>
        
        {/* Modern Bottom Bar */}
        <motion.div 
          className="relative mt-16 pt-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          {/* Gradient Divider */}
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
          
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-gray-300">
              <div className="text-lg font-medium">
                © 2025 KMBX West. Crafting Dreams Into Reality.
              </div>
              <div className="hidden md:block w-1 h-1 bg-gray-500 rounded-full"></div>
              <div className="text-sm text-gray-400">
                All rights reserved.
              </div>
            </div>
            
            {/* Legal Links with Modern Design */}
            <div className="flex flex-wrap justify-center lg:justify-end space-x-8 text-sm">
              {legalLinks.map((link, index) => (
                <motion.a 
                  key={index}
                  href={link.href} 
                  className="text-gray-400 hover:text-white transition-all duration-300 relative group"
                  whileHover={{ y: -1 }}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-sky-400 group-hover:w-full transition-all duration-300"></span>
                </motion.a>
              ))}
            </div>
          </div>
          
          {/* Subtle Brand Mark */}
          <motion.div 
            className="text-center mt-8 pt-6 border-t border-gray-800/50"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="text-xs text-gray-500 font-light tracking-widest uppercase">
              Modular Excellence • Traditional Beauty • Modern Innovation
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
