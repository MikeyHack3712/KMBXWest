import HeroSection from '@/components/hero-section';
import VideoSection from '@/components/video-section';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      <HeroSection />
      
      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Modular building is not a new concept, and has existed in the United States for almost two (2) centuries. What was once only envisioned for a single family home, has evolved to building multi unit modular apartment structures, commercial properties, dormitories, churches, cottages, cabins, and ADU's. Design, customization, time, sustainability, weather, fire resistant, eco-friendly, and lower cost, are all benefits of today's modular construction. Modular building offers a technological advantage to construction that will continue to expand and grow in the building industry for years to come.
            </p>
          </div>
        </div>
      </section>
      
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
