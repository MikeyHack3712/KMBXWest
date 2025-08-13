import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Menu, X, ChevronDown, LogOut } from 'lucide-react';
import { useScrollPosition } from '@/lib/hooks';
import { useToast } from '@/hooks/use-toast';
import logoPath from '@assets/KMBX-LOGO-TRANSPARENT-300x300_1751630995813.webp';

const Navigation = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollPosition = useScrollPosition();
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        // Clear local storage and session storage
        sessionStorage.removeItem('portalAuth');
        
        toast({
          title: "Logged Out",
          description: "You have been successfully logged out",
        });
        
        // Refresh the page to return to portal
        window.location.reload();
      }
    } catch (error) {
      toast({
        title: "Logout Failed",
        description: "There was an error logging out",
        variant: "destructive",
      });
    }
  };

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
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <img 
                src={logoPath} 
                alt="KMBX West" 
                className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 object-contain"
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
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
              className="bg-white/90 border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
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

                  {/* Logout button in mobile menu */}
                  <div className="pt-6 border-t border-gray-200">
                    <Button 
                      variant="outline" 
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </Button>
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
