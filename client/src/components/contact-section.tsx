import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Calendar, Clock, MapPin, Users, Car, Phone, Mail, MapPinIcon, ClockIcon } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { insertContactSchema } from '@shared/schema';
import AppointmentForm from '@/components/appointment-form';

const ContactSection = () => {
  const [isAppointmentFormOpen, setIsAppointmentFormOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof insertContactSchema>>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      interest: '',
      message: ''
    }
  });

  const contactMutation = useMutation({
    mutationFn: async (data: z.infer<typeof insertContactSchema>) => {
      return await apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/contacts'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: z.infer<typeof insertContactSchema>) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    { icon: Phone, label: '(555) 123-MODULAR', href: 'tel:5551234567' },
    { icon: Mail, label: 'info@kmbxwesthomes.com', href: 'mailto:info@kmbxwesthomes.com' },
    { icon: MapPinIcon, label: '123 Innovation Drive\nFuture City, FC 12345', href: '#' },
    { icon: ClockIcon, label: 'Mon-Sat: 9AM-6PM\nSun: By Appointment', href: '#' }
  ];

  return (
    <section id="contact-section" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Get in Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Contact us to discuss your modular home project and consultation needs
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Get In Touch
                </h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="(555) 123-4567" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="interest"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Interest</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your interest" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Studio Home">Studio Home</SelectItem>
                              <SelectItem value="Family Home">Family Home</SelectItem>
                              <SelectItem value="Luxury Home">Luxury Home</SelectItem>
                              <SelectItem value="General Information">General Information</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              rows={4} 
                              placeholder="Tell us about your dream home..."
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-earth-primary to-earth-secondary text-white py-4 rounded-xl text-lg font-semibold hover:shadow-lg transition-all duration-300"
                      disabled={contactMutation.isPending}
                    >
                      {contactMutation.isPending ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Schedule Consultation & Contact Info */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Schedule Consultation */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Schedule a Consultation
                </h3>
                <p className="text-gray-600 mb-6">
                  Book a consultation to discuss your modular home project. Our team will guide you through the design process and project management services.
                </p>
                
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <div className="text-center py-8">
                    <Calendar className="mx-auto h-12 w-12 text-earth-primary mb-4" />
                    <p className="text-gray-600 mb-4">Schedule your personalized consultation</p>
                    <Button 
                      className="bg-gradient-to-r from-earth-primary to-earth-secondary text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
                      onClick={() => setIsAppointmentFormOpen(true)}
                    >
                      Schedule Consultation
                    </Button>
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-earth-primary mr-2 flex-shrink-0" />
                    <span>Available Mon-Sat 9AM-6PM</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 text-earth-primary mr-2 flex-shrink-0" />
                    <span>In-Person or Virtual</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 text-earth-primary mr-2 flex-shrink-0" />
                    <span>Project Management Focus</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 text-earth-primary mr-2 flex-shrink-0" />
                    <span>Flexible Scheduling</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="bg-gradient-to-br from-earth-primary to-earth-secondary text-white shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start">
                      <info.icon className="w-5 h-5 text-white/80 mr-4 mt-0.5 flex-shrink-0" />
                      <span className="whitespace-pre-line">{info.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Appointment Form Modal */}
      <AppointmentForm 
        isOpen={isAppointmentFormOpen} 
        onClose={() => setIsAppointmentFormOpen(false)} 
      />
    </section>
  );
};

export default ContactSection;
