import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";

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
import LiveChatWidget from "@/components/live-chat-widget";
import SmartChatbot from "@/components/smart-chatbot";
import ScrollToTop from "@/components/scroll-to-top";
import LoginPage from "@/pages/login";
import { useAuth } from "@/hooks/useAuth";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

function Router() {
  return (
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
  );
}

function App() {
  useScrollToTop();
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <QueryClientProvider client={queryClient}>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white text-lg">Loading...</p>
          </div>
        </div>
      </QueryClientProvider>
    );
  }

  if (!isAuthenticated) {
    return (
      <QueryClientProvider client={queryClient}>
        <LoginPage onLogin={() => window.location.reload()} />
      </QueryClientProvider>
    );
  }
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Navigation />
          <main>
            <Router />
          </main>
          <Footer />
          <SmartChatbot />
          <ScrollToTop />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
