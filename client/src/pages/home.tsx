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
      <VideoSection 
        title=""
        description=""
        useImageOnly={true}
        customImage="modular-design"
        customCaption="These Modular designs optimize space and resources by emphasizing vertical layouts and minimizing the need for excessive elements."
      />
    </div>
  );
};

export default Home;
