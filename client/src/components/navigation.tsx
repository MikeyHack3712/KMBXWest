import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Menu, X, ChevronDown, LogOut } from 'lucide-react';
import { useScrollPosition } from '@/lib/hooks';
import { useAuth } from '@/hooks/useAuth';
import logoPath from '@assets/KMBX-LOGO-TRANSPARENT-300x300_1751630995813.webp';

const Navigation = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollPosition = useScrollPosition();
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const { logout } = useAuth();

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/faq', label: 'FAQ' },
  ];

  const aboutItems = [
    { href: '/about', label: 'About' },
    { href: '/scope-of-work', label: 'Scope of Work' },
    { href: '/process', label: 'The Process' },
  ];

  const contactItems = [
    { href: '/contact', label: 'Contact' },
    { href: '/consultation', label: 'Schedule Consultation' },
  ];

  const isScrolled = scrollPosition > 50;

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 50) {
        // Always show navbar at top of page
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide navbar
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up - show navbar
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isVisible ? 'top-0' : '-top-20'
      } ${
        isScrolled 
          ? 'backdrop-blur-xs bg-white/5' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <img 
                src={logoPath} 
                alt="KMBX West" 
                className="h-12 w-12 object-contain"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            {/* Home */}
            <Link href="/">
              <span className={`text-gray-900 hover:text-gray-700 transition-colors duration-300 font-bold cursor-pointer ${
                location === '/' ? 'text-gray-700' : ''
              }`} style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>
                Home
              </span>
            </Link>
            
            {/* About Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className={`flex items-center space-x-1 text-gray-900 hover:text-gray-700 transition-colors duration-300 font-bold cursor-pointer ${
                  location === '/about' || location === '/scope-of-work' || location === '/process' ? 'text-gray-700' : ''
                }`} style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>
                  <span>About</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {aboutItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>
                      <span className="w-full cursor-pointer">{item.label}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            
            {/* Other nav items */}
            {navItems.slice(1).map((item) => (
              <Link key={item.href} href={item.href}>
                <span className={`text-gray-900 hover:text-gray-700 transition-colors duration-300 font-bold cursor-pointer ${
                  location === item.href ? 'text-gray-700' : ''
                }`} style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>
                  {item.label}
                </span>
              </Link>
            ))}
            
            {/* Contact Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className={`flex items-center space-x-1 text-gray-900 hover:text-gray-700 transition-colors duration-300 font-bold cursor-pointer ${
                  location === '/contact' || location === '/consultation' ? 'text-gray-700' : ''
                }`} style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>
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
            
            {/* Logout Button */}
            <button
              onClick={() => {
                document.cookie = 'demo_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax';
                fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
                  .finally(() => {
                    window.location.href = '/';
                  });
              }}
              className="flex items-center space-x-1 text-gray-900 hover:text-gray-700 transition-colors duration-300 font-bold cursor-pointer bg-red-100 hover:bg-red-200 px-3 py-1 rounded-md border border-red-300"
              style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>



          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-gray-900" style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>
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
                  
                  {/* About submenu in mobile */}
                  <div className="space-y-3">
                    <span className="text-lg font-medium text-gray-700">About</span>
                    <div className="ml-4 space-y-3">
                      {aboutItems.map((item) => (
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
                  
                  {/* Contact submenu in mobile */}
                  <div className="space-y-3">
                    <span className="text-lg font-medium text-gray-700">Contact</span>
                    <div className="ml-4 space-y-3">
                      {contactItems.map((item) => (
                        <Link key={item.href} href={item.href}>
                          <span 
                            className={`block text-base font-medium transition-colors duration-300 cursor-pointer ${
                              location === item.href 
                                ? 'text-earth-primary' 
                                : 'text-gray-600 hover:text-earth-primary'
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
