import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";

import Homes from "@/pages/homes";

import About from "@/pages/about";
import ScheduleTour from "@/pages/schedule-tour";
import Testimonials from "@/pages/testimonials";
import Contact from "@/pages/contact";
import Blog from "@/pages/blog";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import LiveChatWidget from "@/components/live-chat-widget";
import SmartChatbot from "@/components/smart-chatbot";
import ScrollToTop from "@/components/scroll-to-top";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />

      <Route path="/homes" component={Homes} />

      <Route path="/about" component={About} />
      <Route path="/schedule-tour" component={ScheduleTour} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/contact" component={Contact} />
      <Route path="/blog" component={Blog} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useScrollToTop();
  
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
