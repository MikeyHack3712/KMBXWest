import HeroSection from '@/components/hero-section';
import VideoSection from '@/components/video-section';

const Home = () => {
  return (
    <div className="pt-20">
      <HeroSection />
      <VideoSection 
        title="Modular building offers a technological advantage to construction"
        description=""
        useImageOnly={true}
      />
      <VideoSection 
        title=""
        description=""
        useImageOnly={true}
        sideBySideImages={true}
      />
    </div>
  );
};

export default Home;
