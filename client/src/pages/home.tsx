import HeroSection from '@/components/hero-section';
import VideoSection from '@/components/video-section';

const Home = () => {
  return (
    <div className="pt-16">
      <HeroSection />
      <VideoSection 
        title="Modular building offers a technological advantage to construction"
        description=""
        useImageOnly={true}
      />
    </div>
  );
};

export default Home;
