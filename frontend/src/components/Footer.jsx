import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full relative overflow-hidden" style={{ backgroundColor: 'var(--theme-bg-primary)' }}>
      <style>{`
        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
        @keyframes skew {
          0%, 100% { transform: skew(0deg); }
          50% { transform: skew(10deg); }
        }
        .absurd-rotate-1 { animation: rotate 20s linear infinite; }
        .absurd-rotate-2 { animation: rotate 15s linear infinite reverse; }
        .absurd-float { animation: float 3s ease-in-out infinite; }
        .absurd-pulse { animation: pulse 2s ease-in-out infinite; }
        .absurd-skew { animation: skew 4s ease-in-out infinite; }
      `}</style>
      
      <div className="w-full flex flex-col items-start px-4 md:px-6 lg:px-8 py-4 md:py-6 lg:py-8 gap-4 md:gap-6 lg:gap-8 box-border relative">
        {/* Main Content Section */}
        <div className="flex flex-col items-center py-2 md:py-3 lg:py-4 gap-3 md:gap-4 lg:gap-5 w-full relative z-10">
          {/* Large Heading - Absurd Style */}
          <div className="relative">
            <h1 
              className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl uppercase text-center leading-none"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                transform: 'perspective(500px) rotateX(10deg)',
                color: 'var(--theme-text-primary)',
                textShadow: '0 0 30px var(--theme-shadow), 0 0 60px var(--theme-overlay)',
                letterSpacing: '0.2em'
              }}
            >
              <span className="inline-block transform -rotate-12">l</span>
              <span className="inline-block transform rotate-6">e</span>
              <span className="inline-block transform -rotate-3">t</span>
              <span className="inline-block transform rotate-12">s</span>
              <span className="inline-block mx-2"> </span>
              <span className="inline-block transform -rotate-6">r</span>
              <span className="inline-block transform rotate-9">e</span>
              <span className="inline-block transform -rotate-12">a</span>
              <span className="inline-block transform rotate-3">d</span>
              <span className="inline-block mx-2"> </span>
              <span className="inline-block transform -rotate-9">T</span>
              <span className="inline-block transform rotate-6">O</span>
              <span className="inline-block transform -rotate-3">G</span>
              <span className="inline-block transform rotate-12">E</span>
              <span className="inline-block transform -rotate-6">T</span>
              <span className="inline-block transform rotate-9">H</span>
              <span className="inline-block transform -rotate-12">E</span>
              <span className="inline-block transform rotate-3">R</span>
            </h1>
          </div>

          {/* Call to Action Section - Absurd Layout */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3 lg:gap-4 text-sm md:text-base lg:text-lg font-bold relative" style={{ color: 'var(--theme-text-primary)' }}>
            <span 
              className="whitespace-nowrap transform -rotate-2 hover:rotate-2 transition-transform duration-300 absurd-skew"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Want to join our community?
            </span>
            <div className="hidden md:block h-3 w-full max-w-[150px] relative flex-shrink-0 transform rotate-12">
              <svg width="150" height="15" viewBox="0 0 150 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <line x1="0" y1="7.5" x2="130" y2="7.5" stroke="var(--theme-text-primary)" strokeWidth="1.5" opacity="0.8"/>
                <path d="M130 7.5L123 4.5L123 10.5L130 7.5Z" fill="var(--theme-text-primary)" opacity="0.8"/>
              </svg>
            </div>
            <span 
              className="whitespace-nowrap transform rotate-3 hover:-rotate-3 transition-transform duration-300"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Join us
            </span>
          </div>

          {/* Navigation Links - Absurd Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 md:gap-3 lg:gap-4 w-full max-w-5xl relative">
            <Link 
              to="/" 
              className="text-sm md:text-base lg:text-lg font-bold hover:opacity-100 transition-all duration-300 opacity-60 transform hover:scale-125 hover:rotate-6"
              style={{ fontFamily: 'Inter, sans-serif', transform: 'rotate(-5deg)', color: 'var(--theme-text-primary)', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Home
            </Link>
            <Link 
              to="/news" 
              className="text-white text-sm md:text-base lg:text-lg font-bold hover:opacity-100 transition-all duration-300 opacity-60 transform hover:scale-125 hover:-rotate-6"
              style={{ fontFamily: 'Inter, sans-serif', transform: 'rotate(3deg)', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              News
            </Link>
            <Link 
              to="/reviews" 
              className="text-sm md:text-base lg:text-lg font-bold hover:opacity-100 transition-all duration-300 opacity-60 transform hover:scale-125 hover:rotate-6"
              style={{ fontFamily: 'Inter, sans-serif', transform: 'rotate(-2deg)', color: 'var(--theme-text-primary)', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Reviews
            </Link>
            <Link 
              to="/features" 
              className="text-white text-sm md:text-base lg:text-lg font-bold hover:opacity-100 transition-all duration-300 opacity-60 transform hover:scale-125 hover:-rotate-6"
              style={{ fontFamily: 'Inter, sans-serif', transform: 'rotate(4deg)', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Features
            </Link>
            <Link 
              to="/tours" 
              className="text-sm md:text-base lg:text-lg font-bold hover:opacity-100 transition-all duration-300 opacity-60 transform hover:scale-125 hover:rotate-6"
              style={{ fontFamily: 'Inter, sans-serif', transform: 'rotate(-3deg)', color: 'var(--theme-text-primary)', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Tours
            </Link>
            <Link 
              to="/top-songs" 
              className="text-white text-xs md:text-sm lg:text-base font-bold hover:opacity-100 transition-all duration-300 opacity-60 transform hover:scale-125 hover:-rotate-6"
              style={{ fontFamily: 'Inter, sans-serif', transform: 'rotate(2deg)', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Top 100 Rock
            </Link>
            <Link 
              to="/community" 
              className="text-sm md:text-base lg:text-lg font-bold hover:opacity-100 transition-all duration-300 opacity-60 transform hover:scale-125 hover:rotate-6"
              style={{ fontFamily: 'Inter, sans-serif', transform: 'rotate(-4deg)', color: 'var(--theme-text-primary)', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Community
            </Link>
            <Link 
              to="/contact" 
              className="text-white text-sm md:text-base lg:text-lg font-bold hover:opacity-100 transition-all duration-300 opacity-60 transform hover:scale-125 hover:-rotate-6"
              style={{ fontFamily: 'Inter, sans-serif', transform: 'rotate(5deg)', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Divider Section - Absurd Style */}
          <div className="flex flex-col items-start gap-2 lg:gap-3 text-xs lg:text-sm w-full relative z-10" style={{ color: 'var(--theme-text-primary)' }}>
            <div className="w-full max-w-[1216px] h-[1px] mx-auto transform -skew-x-12" style={{ background: `linear-gradient(to right, transparent, var(--theme-border), transparent)` }}></div>
        </div>

        {/* Footer Bottom - Absurd Layout */}
        <div className="w-full max-w-[1214.1px] flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4 mx-auto relative z-10">
          {/* Footer Links */}
          <div className="flex flex-wrap items-center gap-3 md:gap-4 lg:gap-6 ml-8 md:ml-12 lg:ml-16">
            <Link 
              to="/privacy" 
              className="text-xs md:text-sm font-bold hover:opacity-100 transition-all duration-300 opacity-60"
              style={{ color: 'var(--theme-text-primary)', fontFamily: 'Inter, sans-serif', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Privacy Policy
            </Link>
            <Link 
              to="/terms" 
              className="text-xs md:text-sm font-bold hover:opacity-100 transition-all duration-300 opacity-60"
              style={{ color: 'var(--theme-text-primary)', fontFamily: 'Inter, sans-serif', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              Terms of Service
            </Link>
            <Link 
              to="/faq" 
              className="text-xs md:text-sm font-bold hover:opacity-100 transition-all duration-300 opacity-60"
              style={{ color: 'var(--theme-text-primary)', fontFamily: 'Inter, sans-serif', outline: 'none', boxShadow: 'none' }}
              onFocus={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
              onBlur={(e) => { e.target.style.outline = 'none'; e.target.style.boxShadow = 'none'; }}
            >
              FAQ
            </Link>
          </div>
          
          {/* Copyright */}
          <div className="relative text-center md:text-right mr-8 md:mr-12 lg:mr-16">
            <p 
              className="text-xs md:text-sm tracking-wider"
              style={{ 
                fontFamily: "'Inter', sans-serif", 
                fontSize: '12px', 
                lineHeight: '18px',
                color: 'var(--theme-text-tertiary)'
              }}
            >
              © {currentYear} <span className="font-bold">VORTEXA</span>. All rights reserved.
            </p>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
