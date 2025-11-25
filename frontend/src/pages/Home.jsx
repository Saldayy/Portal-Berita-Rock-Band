import { Link } from 'react-router-dom';
import { FaGuitar, FaMusic, FaCalendarAlt, FaHeadphones, FaUsers, FaStar, FaCog } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const { themeMode } = useTheme();
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  // Scroll to top and fade in on page load/refresh
  useEffect(() => {
    // Disable automatic scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // Scroll to top instantly first
    window.scrollTo(0, 0);
    // Then trigger fade-in animation
    setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
  }, []);
  const bands = [
    {
      id: 1,
      name: 'The Rolling Stones',
      logoUrl: themeMode === 'white'
        ? '/images/bands/AC/Lucid_Origin_Buatkan_saya_logo_band_ACDC_dengan_nuansa_black_m_6-removebg-preview.png'
        : '/images/bands/rolling-stones/Lucid_Origin_a_surreal_and_vibrant_cinematic_photo_of_a_monoch_1-removebg-preview.png',
      memberImage: themeMode === 'white' 
        ? '/images/bands/AC/ChatGPT Image 18 Nov 2025, 17.28.58.png'
        : '/images/bands/rolling-stones/ChatGPT Image 16 Nov 2025, 03.14.29.png',
      memberName: 'Mick Jagger',
      link: '/news'
    },
    {
      id: 2,
      name: 'KISS',
      logoUrl: themeMode === 'white'
        ? '/images/bands/PF/Lucid_Origin_buatkan_saya_logo_band_Pink_Floyd_dengan_nuansa_b_1-removebg-preview.png'
        : '/images/bands/kiss/Lucid_Origin_a_surreal_and_vibrant_cinematic_photo_of_a_KISS_b_3-removebg-preview.png',
      memberImage: themeMode === 'white'
        ? '/images/bands/PF/ChatGPT Image 18 Nov 2025, 17.23.06.png'
        : '/images/bands/kiss/ChatGPT Image 16 Nov 2025, 03.18.52.png',
      memberName: 'Gene Simmons',
      link: '/news'
    },
    {
      id: 3,
      name: 'Queen',
      logoUrl: themeMode === 'white'
        ? '/images/bands/TW/Lucid_Origin_buatkan_saya_logo_band_The_Who_dengan_nuansa_mono_2-removebg-preview.png'
        : '/images/bands/queen/Lucid_Origin_a_surreal_and_vibrant_cinematic_black_and_white_p_0-removebg-preview.png',
      memberImage: themeMode === 'white'
        ? '/images/bands/TW/ChatGPT Image 18 Nov 2025, 17.27.22.png'
        : '/images/bands/queen/ChatGPT Image 16 Nov 2025, 03.33.39.png',
      memberName: 'Freddie Mercury',
      link: '/tours'
    },
    {
      id: 4,
      name: 'Nirvana',
      logoUrl: themeMode === 'white'
        ? '/images/bands/U2/Lucid_Origin_Buatkan_saya_logo_band_U2_dengan_nuansa_black_mon_3-removebg-preview.png'
        : '/images/bands/nirvana/Lucid_Origin_a_surreal_and_vibrant_cinematic_black_and_white_p_7-removebg-preview.png',
      memberImage: themeMode === 'white'
        ? '/images/bands/U2/ChatGPT Image 18 Nov 2025, 17.25.48.png'
        : '/images/bands/nirvana/ChatGPT Image 16 Nov 2025, 03.29.22.png',
      memberName: 'Kurt Cobain',
      link: '/top-songs'
    }
  ];

  return (
    <div className={`min-h-screen scroll-smooth transition-opacity duration-1000 ${isPageLoaded ? 'opacity-100' : 'opacity-0'}`} style={{ backgroundColor: 'var(--theme-bg-primary)' }}>
      {/* 4 Panel Grid - Rock Bands */}
      <section className={`w-full min-h-screen grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 overflow-hidden transition-all duration-1000 ease-in-out ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ backgroundColor: 'var(--theme-bg-primary)' }}>
        {bands.map((band) => (
          <Link
            key={band.id}
            to={band.link}
            className="relative flex flex-col items-center justify-start min-h-[200px] sm:min-h-[300px] lg:min-h-full cursor-pointer group overflow-hidden transition-all duration-700 ease-in-out hover:scale-[1.02]"
            style={{ backgroundColor: 'var(--theme-bg-primary)' }}
          >
            {/* Overlay on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-in-out z-15" style={{ background: `linear-gradient(to top, var(--theme-bg-primary) 60%, transparent, transparent)` }}></div>

            {/* Logo at Bottom */}
            <div className={`absolute ${
              band.id === 3 || band.id === 4 ? '-bottom-4 sm:-bottom-6 md:-bottom-8' : 
              (band.id === 1 || band.id === 2) && themeMode === 'white' ? '-bottom-10 sm:-bottom-8 md:-bottom-6' : 
              'bottom-6 sm:bottom-8 md:bottom-10'
            } flex items-end justify-center z-20 w-full px-4 transition-all duration-700 ease-in-out group-hover:scale-105`}>
              <img 
                src={band.logoUrl} 
                alt={`${band.name} Logo`}
                key={`logo-${band.id}-${themeMode}`}
                className={`${band.id === 3 || band.id === 4 ? 'w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96' : 
                  (band.id === 1 || band.id === 2) && themeMode === 'white' ? 'w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96' : 
                  'w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56'} object-contain drop-shadow-2xl transition-all duration-700 ease-in-out ${
                  band.id === 1 ? '' : 
                  (band.id === 2 && themeMode === 'white') || (band.id === 3 && themeMode === 'white') || (band.id === 4 && themeMode === 'white') ? 'filter brightness-0' : 
                  'filter brightness-0 invert'
                }`}
                style={band.id === 1 ? { 
                  mixBlendMode: 'multiply'
                } : band.id === 2 ? {
                  transform: 'translateX(8px)'
                } : {}}
              />
            </div>

            {/* Band Member Photo - Black and White - Full to Top */}
            <div className="absolute inset-0 flex items-start justify-center z-10 pt-0">
              <div className="w-full h-full flex items-start justify-center overflow-hidden">
                <img 
                  src={band.memberImage} 
                  alt={band.memberName}
                  key={`${band.id}-${themeMode}`}
                  className="w-full h-full object-cover object-top filter grayscale contrast-125 brightness-90 transition-all duration-700 ease-in-out group-hover:scale-110"
                  style={{ 
                    objectPosition: band.id === 3 ? 'center 30%' : 'center top',
                    transition: 'opacity 0.5s ease, transform 0.7s ease'
                  }}
                />
              </div>
            </div>
            
          </Link>
        ))}
      </section>

      {/* News Section */}
      <section className={`w-full py-24 border-t relative overflow-hidden transition-all duration-1000 ease-in-out delay-200 ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ backgroundColor: 'var(--theme-bg-primary)', borderColor: 'var(--theme-border-light)' }}>
        {/* Halftone Background Pattern */}
        <div className="halftone-bg"></div>
        {/* Cloud Formations */}
        <div className="cloud-formation cloud-top-left"></div>
        <div className="cloud-formation cloud-top-right"></div>
        <div className="cloud-formation cloud-bottom-left"></div>
        <div className="cloud-formation cloud-bottom-right"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left - Visual */}
            <div className="aspect-square flex items-center justify-center border order-2 md:order-1 relative group overflow-hidden" style={{ backgroundColor: 'var(--theme-bg-tertiary)', borderColor: 'var(--theme-border-light)' }}>
              <img
                src="https://images.unsplash.com/photo-1760302356433-7d2d14396771?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Rock News"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 ease-in-out"
                style={{ filter: 'grayscale(100%) contrast(1.1) brightness(0.9)' }}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out" style={{ background: `linear-gradient(to top, var(--theme-overlay) 60%, transparent, transparent)` }}></div>
            </div>

            {/* Right - Content */}
            <div className="order-1 md:order-2">
              <div className="px-8 py-5 inline-block mb-8" style={{ backgroundColor: 'var(--theme-text-primary)' }}>
                <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight flex items-center gap-4" style={{ color: 'var(--theme-bg-primary)' }}>
                  <FaMusic className="text-5xl" style={{ color: 'var(--theme-bg-primary)' }} />
                  NEWS
                </h2>
              </div>
              <p className="text-xl sm:text-2xl leading-relaxed mb-10 font-mono" style={{ color: 'var(--theme-text-primary)' }}>
                Stay updated with the latest news from the rock world. Get exclusive interviews, album releases, band updates, and breaking news from your favorite rock artists.
              </p>
              <Link
                to="/news"
                className="inline-block px-10 py-5 font-bold text-lg transition-all duration-500 ease-in-out uppercase tracking-wider"
                style={{ 
                  borderRadius: '0', 
                  backgroundColor: 'var(--theme-text-primary)',
                  color: 'var(--theme-bg-primary)'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--theme-bg-tertiary)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--theme-text-primary)'}
              >
                READ NEWS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className={`w-full py-24 border-t relative overflow-hidden transition-all duration-1000 ease-in-out delay-300 ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ backgroundColor: 'var(--theme-bg-primary)', borderColor: 'var(--theme-border-light)' }}>
        {/* Halftone Background Pattern */}
        <div className="halftone-bg"></div>
        {/* Cloud Formations */}
        <div className="cloud-formation cloud-top-left"></div>
        <div className="cloud-formation cloud-top-right"></div>
        <div className="cloud-formation cloud-bottom-left"></div>
        <div className="cloud-formation cloud-bottom-right"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <div>
              <div className="px-8 py-5 inline-block mb-8" style={{ backgroundColor: 'var(--theme-text-primary)' }}>
                <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight flex items-center gap-4" style={{ color: 'var(--theme-bg-primary)' }}>
                  <FaStar className="text-5xl" style={{ color: 'var(--theme-bg-primary)' }} />
                  REVIEWS
                </h2>
              </div>
              <p className="text-xl sm:text-2xl leading-relaxed mb-10 font-mono" style={{ color: 'var(--theme-text-primary)' }}>
                Read in-depth reviews of the latest albums, concerts, and rock music releases. Get expert opinions, ratings, and detailed analysis from our team of rock music critics and enthusiasts.
              </p>
              <Link
                to="/reviews"
                className="inline-block px-10 py-5 font-bold text-lg transition-all duration-500 ease-in-out uppercase tracking-wider"
                style={{ 
                  borderRadius: '0', 
                  backgroundColor: 'var(--theme-text-primary)',
                  color: 'var(--theme-bg-primary)'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--theme-bg-tertiary)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--theme-text-primary)'}
              >
                READ REVIEWS
              </Link>
            </div>

            {/* Right - Visual */}
            <div className="aspect-square flex items-center justify-center border relative group overflow-hidden" style={{ backgroundColor: 'var(--theme-bg-tertiary)', borderColor: 'var(--theme-border-light)' }}>
              <img
                src="https://images.unsplash.com/photo-1563210467-6c7224432e96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Rock Reviews - Vinyl Record"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 ease-in-out"
                style={{ filter: 'grayscale(100%) contrast(1.1) brightness(0.9)' }}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out" style={{ background: `linear-gradient(to top, var(--theme-overlay) 60%, transparent, transparent)` }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`w-full py-24 border-t relative overflow-hidden transition-all duration-1000 ease-in-out delay-400 ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ backgroundColor: 'var(--theme-bg-primary)', borderColor: 'var(--theme-border-light)' }}>
        {/* Halftone Background Pattern */}
        <div className="halftone-bg"></div>
        {/* Cloud Formations */}
        <div className="cloud-formation cloud-top-left"></div>
        <div className="cloud-formation cloud-top-right"></div>
        <div className="cloud-formation cloud-bottom-left"></div>
        <div className="cloud-formation cloud-bottom-right"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left - Visual */}
            <div className="aspect-square flex items-center justify-center border order-2 md:order-1 relative group overflow-hidden" style={{ backgroundColor: 'var(--theme-bg-tertiary)', borderColor: 'var(--theme-border-light)' }}>
              <img
                src="https://images.unsplash.com/photo-1655137549813-565c161ce0fe?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Rock Features"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 ease-in-out"
                style={{ filter: 'grayscale(100%) contrast(1.1) brightness(0.9)' }}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out" style={{ background: `linear-gradient(to top, var(--theme-overlay) 60%, transparent, transparent)` }}></div>
            </div>

            {/* Right - Content */}
            <div className="order-1 md:order-2">
              <div className="px-8 py-5 inline-block mb-8" style={{ backgroundColor: 'var(--theme-text-primary)' }}>
                <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight flex items-center gap-4" style={{ color: 'var(--theme-bg-primary)' }}>
                  <FaCog className="text-5xl" style={{ color: 'var(--theme-bg-primary)' }} />
                  FEATURES
                </h2>
              </div>
              <p className="text-xl sm:text-2xl leading-relaxed mb-10 font-mono" style={{ color: 'var(--theme-text-primary)' }}>
                Explore exclusive features, interviews, and behind-the-scenes content. Discover the stories behind your favorite rock bands, legendary albums, and the history that shaped rock music.
              </p>
              <Link
                to="/features"
                className="inline-block px-10 py-5 font-bold text-lg transition-all duration-500 ease-in-out uppercase tracking-wider"
                style={{ 
                  borderRadius: '0', 
                  backgroundColor: 'var(--theme-text-primary)',
                  color: 'var(--theme-bg-primary)'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--theme-bg-tertiary)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--theme-text-primary)'}
              >
                EXPLORE FEATURES
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tours Section */}
      <section className={`w-full py-24 border-t relative overflow-hidden transition-all duration-1000 ease-in-out delay-500 ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ backgroundColor: 'var(--theme-bg-primary)', borderColor: 'var(--theme-border-light)' }}>
        {/* Halftone Background Pattern */}
        <div className="halftone-bg"></div>
        {/* Cloud Formations */}
        <div className="cloud-formation cloud-top-left"></div>
        <div className="cloud-formation cloud-top-right"></div>
        <div className="cloud-formation cloud-bottom-left"></div>
        <div className="cloud-formation cloud-bottom-right"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <div>
              <div className="px-8 py-5 inline-block mb-8" style={{ backgroundColor: 'var(--theme-text-primary)' }}>
                <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight flex items-center gap-4" style={{ color: 'var(--theme-bg-primary)' }}>
                  <FaCalendarAlt className="text-5xl" style={{ color: 'var(--theme-bg-primary)' }} />
                  TOURS
                </h2>
              </div>
              <p className="text-xl sm:text-2xl leading-relaxed mb-10 font-mono" style={{ color: 'var(--theme-text-primary)' }}>
                Never miss a rock concert! Find upcoming tours, concert dates, and ticket information for legendary rock bands. Get early access to VIP packages and exclusive experiences.
              </p>
              <Link
                to="/tours"
                className="inline-block px-10 py-5 font-bold text-lg transition-all duration-500 ease-in-out uppercase tracking-wider"
                style={{ 
                  borderRadius: '0', 
                  backgroundColor: 'var(--theme-text-primary)',
                  color: 'var(--theme-bg-primary)'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--theme-bg-tertiary)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--theme-text-primary)'}
              >
                VIEW TOURS
              </Link>
            </div>

            {/* Right - Visual */}
            <div className="aspect-square flex items-center justify-center border relative group overflow-hidden" style={{ backgroundColor: 'var(--theme-bg-tertiary)', borderColor: 'var(--theme-border-light)' }}>
              <img
                src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80"
                alt="Tour Concert"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 ease-in-out"
                style={{ filter: 'grayscale(100%) contrast(1.1) brightness(0.9)' }}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out" style={{ background: `linear-gradient(to top, var(--theme-overlay) 60%, transparent, transparent)` }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Top 100 Rock Section */}
      <section className={`w-full py-24 border-t relative overflow-hidden transition-all duration-1000 ease-in-out delay-600 ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ backgroundColor: 'var(--theme-bg-primary)', borderColor: 'var(--theme-border-light)' }}>
        {/* Halftone Background Pattern */}
        <div className="halftone-bg"></div>
        {/* Cloud Formations */}
        <div className="cloud-formation cloud-top-left"></div>
        <div className="cloud-formation cloud-top-right"></div>
        <div className="cloud-formation cloud-bottom-left"></div>
        <div className="cloud-formation cloud-bottom-right"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left - Visual */}
            <div className="aspect-square flex items-center justify-center border order-2 md:order-1 relative group overflow-hidden" style={{ backgroundColor: 'var(--theme-bg-tertiary)', borderColor: 'var(--theme-border-light)' }}>
              <img
                src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80"
                alt="Top 100 Rock"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 ease-in-out"
                style={{ filter: 'grayscale(100%) contrast(1.1) brightness(0.9)' }}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out" style={{ background: `linear-gradient(to top, var(--theme-overlay) 60%, transparent, transparent)` }}></div>
            </div>

            {/* Right - Content */}
            <div className="order-1 md:order-2">
              <div className="px-8 py-5 inline-block mb-8" style={{ backgroundColor: 'var(--theme-text-primary)' }}>
                <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight flex items-center gap-4" style={{ color: 'var(--theme-bg-primary)' }}>
                  <FaHeadphones className="text-5xl" style={{ color: 'var(--theme-bg-primary)' }} />
                  TOP 100 ROCK
                </h2>
              </div>
              <p className="text-xl sm:text-2xl leading-relaxed mb-10 font-mono" style={{ color: 'var(--theme-text-primary)' }}>
                Discover the greatest rock songs of all time. Our curated list features the top 100 rock tracks that defined generations and continue to inspire rock fans worldwide.
              </p>
              <Link
                to="/top-songs"
                className="inline-block px-10 py-5 font-bold text-lg transition-all duration-500 ease-in-out uppercase tracking-wider"
                style={{ 
                  borderRadius: '0', 
                  backgroundColor: 'var(--theme-text-primary)',
                  color: 'var(--theme-bg-primary)'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--theme-bg-tertiary)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--theme-text-primary)'}
              >
                EXPLORE SONGS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className={`w-full py-24 border-t relative overflow-hidden transition-all duration-1000 ease-in-out delay-700 ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ backgroundColor: 'var(--theme-bg-primary)', borderColor: 'var(--theme-border-light)' }}>
        {/* Halftone Background Pattern */}
        <div className="halftone-bg"></div>
        {/* Cloud Formations */}
        <div className="cloud-formation cloud-top-left"></div>
        <div className="cloud-formation cloud-top-right"></div>
        <div className="cloud-formation cloud-bottom-left"></div>
        <div className="cloud-formation cloud-bottom-right"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <div>
              <div className="px-8 py-5 inline-block mb-8" style={{ backgroundColor: 'var(--theme-text-primary)' }}>
                <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight flex items-center gap-4" style={{ color: 'var(--theme-bg-primary)' }}>
                  <FaUsers className="text-5xl" style={{ color: 'var(--theme-bg-primary)' }} />
                  COMMUNITY
                </h2>
              </div>
              <p className="text-xl sm:text-2xl leading-relaxed mb-10 font-mono" style={{ color: 'var(--theme-text-primary)' }}>
                Join thousands of rock fans in our vibrant community. Connect with fellow rockers, share your passion, participate in discussions, and be part of the ultimate rock music community.
              </p>
              <Link
                to="/community"
                className="inline-block px-10 py-5 font-bold text-lg transition-all duration-500 ease-in-out uppercase tracking-wider"
                style={{ 
                  borderRadius: '0', 
                  backgroundColor: 'var(--theme-text-primary)',
                  color: 'var(--theme-bg-primary)'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--theme-bg-tertiary)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--theme-text-primary)'}
              >
                JOIN COMMUNITY
              </Link>
            </div>

            {/* Right - Visual */}
            <div className="aspect-square flex items-center justify-center border relative group overflow-hidden" style={{ backgroundColor: 'var(--theme-bg-tertiary)', borderColor: 'var(--theme-border-light)' }}>
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80"
                alt="Rock Community"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 ease-in-out"
                style={{ filter: 'grayscale(100%) contrast(1.1) brightness(0.9)' }}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out" style={{ background: `linear-gradient(to top, var(--theme-overlay) 60%, transparent, transparent)` }}></div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;

