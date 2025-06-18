import HeroSection from '@/components/hero-section';
import VideoSection from '@/components/video-section';

const Home = () => {
  return (
    <div className="pt-16">
      <HeroSection />
      <VideoSection 
        title="See Our Homes Come to Life"
        description="Watch virtual tours and learn about our construction process"
        videoId="tui3ig3GZg0"
      />
    </div>
  );
};

export default Home;
