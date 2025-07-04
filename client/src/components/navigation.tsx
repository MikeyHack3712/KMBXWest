import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useScrollPosition } from '@/lib/hooks';
import logoPath from '@assets/KMBX-LOGO-TRANSPARENT-300x300_1751630995813.webp';

const Navigation = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollPosition = useScrollPosition();

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/homes', label: 'Gallery' },
    { href: '/about', label: 'About' },
    { href: '/faq', label: 'FAQ' },
  ];

  const contactItems = [
    { href: '/contact', label: 'Contact' },
    { href: '/consultation', label: 'Schedule Consultation' },
  ];

  const isScrolled = scrollPosition > 50;

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
          : 'bg-white/10 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/">
            <div className="cursor-pointer flex items-center">
              <img 
                src={logoPath} 
                alt="KMBX West" 
                className="h-16 w-auto drop-shadow-lg"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span className={`transition-colors duration-300 font-medium cursor-pointer ${
                  location === item.href 
                    ? (isScrolled ? 'text-blue-600' : 'text-white drop-shadow-lg') 
                    : (isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white/95 hover:text-white drop-shadow-lg')
                }`}>
                  {item.label}
                </span>
              </Link>
            ))}
            
            {/* Contact Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className={`flex items-center space-x-1 transition-colors duration-300 font-medium cursor-pointer ${
                  location === '/contact' || location === '/consultation' 
                    ? (isScrolled ? 'text-blue-600' : 'text-white drop-shadow-lg') 
                    : (isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white/95 hover:text-white drop-shadow-lg')
                }`}>
                  <span>Contact</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {contactItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>
                      <span className="w-full cursor-pointer">{item.label}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>



          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={isScrolled ? 'text-gray-700' : 'text-white drop-shadow-lg'}>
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
                            ? 'text-blue-600' 
                            : 'text-gray-700 hover:text-blue-600'
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </span>
                    </Link>
                  ))}
                  
                  {/* Contact submenu in mobile */}
                  <div className="space-y-3">
                    <span className="text-lg font-medium text-gray-700">Contact</span>
                    <div className="ml-4 space-y-3">
                      {contactItems.map((item) => (
                        <Link key={item.href} href={item.href}>
                          <span 
                            className={`block text-base font-medium transition-colors duration-300 cursor-pointer ${
                              location === item.href 
                                ? 'text-blue-600' 
                                : 'text-gray-600 hover:text-blue-600'
                            }`}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {item.label}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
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
