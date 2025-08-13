import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Portal from "@/pages/portal";

import Homes from "@/pages/homes";
import Gallery from "@/pages/gallery";

import About from "@/pages/about";
import ScopeOfWork from "@/pages/scope-of-work";
import Process from "@/pages/process";
import FAQ from "@/pages/faq";
import Contact from "@/pages/contact";
import Consultation from "@/pages/consultation";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import CookiePolicy from "@/pages/cookie-policy";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

import ScrollToTop from "@/components/scroll-to-top";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { useEffect, useState } from "react";

function Router() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  // Check authentication status
  const { data: authStatus } = useQuery({
    queryKey: ['/api/auth/status'],
    retry: false,
  });

  useEffect(() => {
    // Check session storage for immediate auth state
    const portalAuth = sessionStorage.getItem('portalAuth');
    const isServerAuthenticated = authStatus && typeof authStatus === 'object' && 'authenticated' in authStatus ? authStatus.authenticated : false;
    
    if (portalAuth === 'true' || isServerAuthenticated) {
      setIsAuthenticated(true);
    } else if (authStatus !== undefined) {
      setIsAuthenticated(false);
    }
  }, [authStatus]);

  // Show loading state while checking authentication
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Show portal login if not authenticated
  if (!isAuthenticated) {
    return <Portal />;
  }

  // Show main app if authenticated
  return (
    <>
      <Navigation />
      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/homes" component={Homes} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/about" component={About} />
          <Route path="/scope-of-work" component={ScopeOfWork} />
          <Route path="/process" component={Process} />
          <Route path="/faq" component={FAQ} />
          <Route path="/contact" component={Contact} />
          <Route path="/consultation" component={Consultation} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/terms-of-service" component={TermsOfService} />
          <Route path="/cookie-policy" component={CookiePolicy} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </>
  );
}

function App() {
  useScrollToTop();
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Router />
          <ScrollToTop />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
