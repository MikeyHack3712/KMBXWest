import HeroSection from '@/components/hero-section';
import WhyModularSection from '@/components/why-modular-section';
import GallerySection from '@/components/gallery-section';
import ProcessSection from '@/components/process-section';
import VideoSection from '@/components/video-section';
import AboutSection from '@/components/about-section';
import AppointmentSection from '@/components/appointment-section';
import TestimonialsSection from '@/components/testimonials-section';
import ContactSection from '@/components/contact-section';
import BlogSection from '@/components/blog-section';

const Home = () => {
  return (
    <div className="pt-16">
      <HeroSection />
      <WhyModularSection />
      <GallerySection />
      <ProcessSection />
      <VideoSection 
        title="See Our Homes Come to Life"
        description="Watch virtual tours and learn about our construction process"
        videoId="tui3ig3GZg0"
      />
      <AboutSection />
      <AppointmentSection />
      <TestimonialsSection />
      <ContactSection />
      <BlogSection />
    </div>
  );
};

export default Home;
