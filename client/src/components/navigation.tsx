import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import { useScrollPosition } from '@/lib/hooks';

const Navigation = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollPosition = useScrollPosition();

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/why-modular', label: 'Why Modular' },
    { href: '/homes', label: 'Our Homes' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/about', label: 'About' },
    { href: '/schedule-tour', label: 'Schedule Tour' },
    { href: '/testimonials', label: 'Reviews' },
    { href: '/contact', label: 'Contact' },
    { href: '/blog', label: 'Blog' },
  ];

  const isScrolled = scrollPosition > 50;

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' 
          : 'bg-white/95 backdrop-blur-sm border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="font-bold text-xl text-dark-primary cursor-pointer" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              KMBX West Homes
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span className={`text-gray-700 hover:text-earth-primary transition-colors duration-300 font-medium cursor-pointer ${
                  location === item.href ? 'text-earth-primary' : ''
                }`}>
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              className="bg-gradient-to-r from-earth-primary to-earth-secondary text-white font-semibold px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105 shadow-md"
              onClick={() => {
                // If we're on contact page, scroll to schedule tour section
                if (location === '/contact') {
                  const scheduleTourSection = document.querySelector('#schedule-tour-section');
                  if (scheduleTourSection) {
                    scheduleTourSection.scrollIntoView({ behavior: 'smooth' });
                  }
                } else {
                  // Navigate to contact page with hash to scroll to schedule tour section
                  window.location.href = '/contact#schedule-tour';
                }
              }}
            >
              Schedule Tour
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-6 mt-8">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <span 
                        className={`text-lg font-medium transition-colors duration-300 cursor-pointer ${
                          location === item.href 
                            ? 'text-earth-primary' 
                            : 'text-gray-700 hover:text-earth-primary'
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </span>
                    </Link>
                  ))}
                  <Button 
                    className="w-full bg-gradient-to-r from-earth-primary to-earth-secondary text-white font-semibold mt-4 shadow-md"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      // Navigate to contact page or scroll to schedule tour section
                      if (location === '/contact') {
                        const scheduleTourSection = document.querySelector('#schedule-tour-section');
                        if (scheduleTourSection) {
                          scheduleTourSection.scrollIntoView({ behavior: 'smooth' });
                        }
                      } else {
                        window.location.href = '/contact#schedule-tour';
                      }
                    }}
                  >
                    Schedule Tour
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
