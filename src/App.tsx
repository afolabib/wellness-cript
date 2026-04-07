import { useEffect, useState, useRef } from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import AboutPodcast from './sections/AboutPodcast';
import AboutLauren from './sections/AboutLauren';
import Platforms from './sections/Platforms';
import ContentPillars from './sections/ContentPillars';
import GuestExperts from './sections/GuestExperts';
import WhyStandOut from './sections/WhyStandOut';
import Sponsorship from './sections/Sponsorship';
import PodcastStats from './sections/PodcastStats';
import GrowthVision from './sections/GrowthVision';
import CTASection from './sections/CTASection';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-soft-ivory">
      <Header scrollY={scrollY} />
      <main>
        <Hero />
        <AboutPodcast />
        <AboutLauren />
        <Platforms />
        <ContentPillars />
        <GuestExperts />
        <WhyStandOut />
        <Sponsorship />
        <PodcastStats />
        <GrowthVision />
        <CTASection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
