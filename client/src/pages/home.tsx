import HeroSection from '@/components/hero-section';
import WhyModularSection from '@/components/why-modular-section';
import GallerySection from '@/components/gallery-section';
import ProcessSection from '@/components/process-section';
import AboutSection from '@/components/about-section';
import ContactSection from '@/components/contact-section';
import BlogSection from '@/components/blog-section';

const Home = () => {
  return (
    <div className="pt-16">
      <HeroSection />
      <WhyModularSection />
      <GallerySection />
      <ProcessSection />
      <AboutSection />
      <ContactSection />
      <BlogSection />
    </div>
  );
};

export default Home;
