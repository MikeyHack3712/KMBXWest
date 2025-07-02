import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Link } from 'wouter';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { insertNewsletterSchema } from '@shared/schema';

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
    { href: '/', label: 'Home' },
    { href: '/why-modular', label: 'Why Modular' },
    { href: '/gallery', label: 'Our Homes' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' }
  ];

  const services = [
    { href: '#', label: 'Custom Design' },
    { href: '#', label: 'Site Preparation' },
    { href: '#', label: 'Installation' },
    { href: '#', label: 'Financing' },
    { href: '#', label: 'Warranty' }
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
    <footer className="bg-dark-primary text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="font-bold text-2xl mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              KMBX West Homes
            </div>
            <p className="text-gray-300 mb-6">
              Building the future of sustainable, affordable housing through innovative modular construction.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                  aria-label={social.platform}
                >
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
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
          
          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              {services.map((service, index) => (
                <li key={index}>
                  <a href={service.href} className="hover:text-white transition-colors duration-300">
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-4">Stay updated with our latest homes and insights</p>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-earth-primary focus:border-transparent"
                {...form.register('email')}
              />
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-earth-primary to-earth-secondary text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
                disabled={newsletterMutation.isPending}
              >
                {newsletterMutation.isPending ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
            {form.formState.errors.email && (
              <p className="text-red-400 text-sm mt-2">{form.formState.errors.email.message}</p>
            )}
          </motion.div>
        </div>
        
        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="text-gray-300 text-sm">
            © 2025 KMBX West Homes. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-300">
            {legalLinks.map((link, index) => (
              <a 
                key={index}
                href={link.href} 
                className="hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
