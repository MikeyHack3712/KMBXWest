import HeroSection from '@/components/hero-section';
import VideoSection from '@/components/video-section';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      <HeroSection />
      
      {/* Introduction Section */}
      <section className="py-2 bg-gradient-to-br from-blue-50/30 to-sky-50/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-blue-100/50 p-8 md:p-12">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-earth-primary to-earth-secondary rounded-full mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-br from-amber-800 to-yellow-900 bg-clip-text text-transparent mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                A Rich History of Innovation
              </h2>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                  Modular building is not a new concept, and has existed in the United States for almost <strong>two (2) centuries</strong>. What was once only envisioned for a single family home, has evolved to building multi unit modular apartment structures, commercial properties, dormitories, churches, cottages, cabins, and ADU's.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 my-8">
                  <div className="bg-gradient-to-br from-earth-primary/10 to-earth-secondary/10 rounded-2xl p-6">
                    <h3 className="font-semibold text-earth-primary mb-3 text-center">Key Benefits</h3>
                    <ul className="text-earth-primary space-y-1 text-base text-left">
                      <li>Design flexibility</li>
                      <li>Customization options</li>
                      <li>Faster construction time</li>
                      <li>Weather resistance</li>
                    </ul>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
                    <h3 className="font-semibold text-green-900 mb-3 text-center">Sustainability</h3>
                    <ul className="text-green-800 space-y-1 text-base text-left">
                      <li>Fire resistant materials</li>
                      <li>Eco-friendly construction</li>
                      <li>Energy efficiency</li>
                      <li>Lower overall cost</li>
                    </ul>
                  </div>
                </div>
                
                <p className="text-lg text-gray-700 leading-relaxed font-medium">
                  Modular building offers a <span className="text-earth-primary font-semibold">technological advantage</span> to construction that will continue to expand and grow in the building industry for years to come.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <VideoSection 
        title=""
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
