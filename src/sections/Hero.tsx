import { Play, Handshake, ArrowRight } from 'lucide-react';
import PodcastPlayer from './PodcastPlayer';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Bold red background */}
      <div className="absolute inset-0 bg-gradient-to-br from-wellness-red via-wellness-red to-[#8A0F24]" />
      
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 rounded-l-[100px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-2xl" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-sm font-medium text-white">
                Season 2 Now Streaming
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] mb-6">
              Truth in a noisy{' '}
              <span className="italic">wellness</span> world.
            </h1>

            {/* Subheadline - SHORT */}
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
              Pharmacist Lauren O'Reilly separates fact from fiction. 
              Evidence-led conversations with real experts.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => scrollToSection('#listen')}
                className="group inline-flex items-center justify-center px-8 py-4 bg-white text-wellness-red font-medium rounded-xl transition-all duration-300 hover:bg-white/90 hover:shadow-lg hover:-translate-y-1"
              >
                <Play size={18} className="mr-2" />
                Start Listening
                <ArrowRight
                  size={16}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </button>
              <button
                onClick={() => scrollToSection('#partnership')}
                className="group inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-medium rounded-xl transition-all duration-300 hover:bg-white/10"
              >
                <Handshake size={18} className="mr-2" />
                Become a Partner
              </button>
            </div>

            {/* Trust badges - minimal */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-white/70">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span className="text-sm">Qualified Pharmacist</span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span className="text-sm">RTÉ Contributor</span>
              </div>
            </div>
          </div>

          {/* Podcast Player */}
          <div className="order-1 lg:order-2">
            <PodcastPlayer />
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F8F5F2"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
