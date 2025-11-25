import { useEffect, useState } from 'react';

const About = () => {
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  // Scroll to top and fade in on page load/refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--theme-bg-primary)', color: 'var(--theme-text-primary)' }}>
      <section className={`w-full py-24 lg:py-32 relative overflow-hidden transition-all duration-1000 ease-in-out ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ backgroundColor: 'var(--theme-bg-primary)' }}>
        {/* Halftone Background Pattern */}
        <div className="halftone-bg"></div>
        {/* Cloud Formations */}
        <div className="cloud-formation cloud-top-left"></div>
        <div className="cloud-formation cloud-top-right"></div>
        <div className="cloud-formation cloud-bottom-left"></div>
        <div className="cloud-formation cloud-bottom-right"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Empty content */}
        </div>
      </section>
    </div>
  );
};

export default About;
