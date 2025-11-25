import { useEffect, useState, useMemo } from 'react';

const Contact = () => {
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
  }, []);

  // Generate rock-themed background texts covering entire screen (fvse.fyi style)
  const textPositions = useMemo(() => {
    const rockTexts = [
      // Rock genres and styles
      'ROCK', 'PUNK', 'METAL', 'ALTERNATIVE', 'INDIE', 'GARAGE', 'PSYCHEDELIC',
      'HARD ROCK', 'SOFT ROCK', 'CLASSIC ROCK', 'PROGRESSIVE ROCK', 'POST ROCK',
      'GRUNGE', 'EMO', 'POP PUNK', 'SKATE PUNK', 'HARDCORE', 'DEATH METAL',
      'THRASH METAL', 'BLACK METAL', 'DOOM METAL', 'STONER ROCK', 'SLUDGE',
      // Rock instruments
      'GUITAR', 'BASS', 'DRUMS', 'VOCALS', 'KEYBOARD', 'PIANO', 'ORGAN',
      'ELECTRIC GUITAR', 'ACOUSTIC GUITAR', 'DISTORTION', 'AMPLIFIER', 'PEDAL',
      // Rock culture
      'BAND', 'ARTIST', 'MUSICIAN', 'PERFORMER', 'COMPOSER', 'SONGWRITER',
      'CONCERT', 'TOUR', 'GIG', 'FESTIVAL', 'MOSH PIT', 'CROWD SURFING',
      'STAGE', 'AUDIENCE', 'ENCORE', 'SETLIST', 'ALBUM', 'EP', 'SINGLE',
      // Rock aesthetics
      'REBELLION', 'ENERGY', 'PASSION', 'INTENSITY', 'RAW', 'LOUD', 'POWERFUL',
      'EDGY', 'BOLD', 'FIERCE', 'WILD', 'UNRULY', 'CHAOTIC', 'EXPLOSIVE',
      // Rock history and icons
      'LED ZEPPELIN', 'THE BEATLES', 'ROLLING STONES', 'PINK FLOYD', 'QUEEN',
      'NIRVANA', 'METALLICA', 'AC/DC', 'GUNS N ROSES', 'THE WHO', 'THE DOORS',
      'JIMI HENDRIX', 'DAVID BOWIE', 'FREDDIE MERCURY', 'KURT COBAIN',
      // Rock elements
      'RIFF', 'SOLO', 'BREAKDOWN', 'BRIDGE', 'CHORUS', 'VERSE', 'OUTRO',
      'FEEDBACK', 'DISTORTION', 'OVERDRIVE', 'FUZZ', 'WAH', 'DELAY', 'REVERB',
      // Rock venues and culture
      'VENUE', 'CLUB', 'ARENA', 'STADIUM', 'BAR', 'UNDERGROUND', 'SCENE',
      'SUBCULTURE', 'COMMUNITY', 'FANS', 'GROUPIES', 'ROADIES', 'TECHNICIAN',
    ];
    
    // Create many duplicates for full coverage
    const texts = [];
    for (let i = 0; i < 5; i++) {
      texts.push(...rockTexts);
    }
    
    // Organize texts in rows for neat alignment
    const itemsPerRow = 8;
    const rowHeight = 120;
    const startTop = 10;
    
    return texts.map((text, index) => {
      const seed = index * 0.618;
      
      // Determine if this is important contact info
      const isImportant = text.includes('Muhammad') || 
                         text.includes('muhammadsaldy03') || 
                         text.includes('mhmdsldi');
      
      // Calculate row and column position for neat alignment
      const row = Math.floor(index / itemsPerRow);
      const col = index % itemsPerRow;
      const left = 5 + (col * (90 / itemsPerRow)); // Distribute evenly across 90% width
      const top = startTop + (row * rowHeight);
      
      // Size variation - more subtle
      const baseSize = isImportant ? 48 : 24;
      const sizeVariation = isImportant ? 12 : 16;
      const size = baseSize + (Math.sin(seed * 5) * sizeVariation);
      
      // Opacity - lower and more varied
      const opacity = 0.05 + (Math.cos(seed * 7) * 0.15) + (isImportant ? 0.15 : 0);
      
      // Minimal rotation for neat appearance
      const rotation = (Math.sin(seed * 11) * 3) + (Math.cos(seed * 13) * 2);
      
      return {
        text,
        size: Math.max(isImportant ? 36 : 16, Math.min(isImportant ? 80 : 64, size)),
        opacity: Math.max(0.03, Math.min(isImportant ? 0.4 : 0.25, opacity)),
        left: Math.max(0, Math.min(100, left)),
        top: Math.max(0, Math.min(100, top)),
        rotation,
        fontWeight: index % 3 === 0 ? 'bold' : 'normal',
        isImportant,
      };
    });
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: 'var(--theme-bg-secondary)', color: 'var(--theme-text-primary)' }}>
      <style>{`
        @keyframes fvseDrift {
          0%, 100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(8px, -12px);
          }
          50% {
            transform: translate(-10px, 8px);
          }
          75% {
            transform: translate(6px, -5px);
          }
        }
        @keyframes fvseFade {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }
        @keyframes contactFloat {
          0%, 100% {
            transform: translateY(0px) rotate(-1deg);
          }
          50% {
            transform: translateY(-10px) rotate(1deg);
          }
        }
        @keyframes contactGlow {
          0%, 100% {
            box-shadow: 0 0 20px var(--theme-shadow),
                        0 0 40px var(--theme-shadow);
          }
          50% {
            box-shadow: 0 0 30px var(--theme-shadow),
                        0 0 60px var(--theme-shadow);
          }
        }
      `}</style>
      

      {/* Contact Information - Absurd Style */}
      <div className={`fixed inset-0 flex items-center justify-center z-30 transition-opacity duration-1000 ${isPageLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div 
          className="relative backdrop-blur-md border-2 p-12 md:p-16 rounded-lg"
          style={{
            fontFamily: 'Inter, sans-serif',
            animation: 'contactFloat 6s ease-in-out infinite, contactGlow 4s ease-in-out infinite',
            transform: 'rotate(-2deg)',
            maxWidth: '600px',
            width: '90%',
            backgroundColor: 'var(--theme-overlay)',
            borderColor: 'var(--theme-border)',
          }}
        >
          {/* Decorative elements */}
          <div 
            className="absolute -top-4 -left-4 w-8 h-8 border-2 rotate-45"
            style={{ 
              animation: 'absurdRotate 8s linear infinite',
              borderColor: 'var(--theme-border)',
            }}
          ></div>
          <div 
            className="absolute -bottom-4 -right-4 w-6 h-6 border-2 rotate-12"
            style={{ 
              animation: 'absurdRotate 6s linear infinite reverse',
              borderColor: 'var(--theme-border)',
            }}
          ></div>
          
          <div className="space-y-8 relative z-10">
            {/* Email */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
              <div 
                className="text-sm md:text-base font-bold uppercase tracking-wider"
                style={{ 
                  transform: 'skew(-2deg)',
                  letterSpacing: '2px',
                  color: 'var(--theme-text-secondary)',
                }}
              >
                Email
              </div>
              <a 
                href="mailto:muhammadsaldy03@gmail.com"
                className="text-lg md:text-2xl font-bold transition-all duration-300 pointer-events-auto cursor-pointer"
                style={{ 
                  transform: 'skew(1deg)',
                  textShadow: '0 0 10px var(--theme-shadow)',
                  letterSpacing: '0.5px',
                  color: 'var(--theme-text-primary)',
                }}
                onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                onMouseLeave={(e) => e.target.style.opacity = '1'}
              >
                muhammadsaldy03@gmail.com
              </a>
            </div>

            {/* Name */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
              <div 
                className="text-sm md:text-base font-bold uppercase tracking-wider"
                style={{ 
                  transform: 'skew(2deg)',
                  letterSpacing: '2px',
                  color: 'var(--theme-text-secondary)',
                }}
              >
                Name
              </div>
              <div 
                className="text-lg md:text-2xl font-bold"
                style={{ 
                  transform: 'skew(-1deg)',
                  textShadow: '0 0 10px var(--theme-shadow)',
                  letterSpacing: '0.5px',
                  color: 'var(--theme-text-primary)',
                }}
              >
                Muhammad Saldy Ramadhan
              </div>
            </div>

            {/* Instagram */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
              <div 
                className="text-sm md:text-base font-bold uppercase tracking-wider"
                style={{ 
                  transform: 'skew(-1deg)',
                  letterSpacing: '2px',
                  color: 'var(--theme-text-secondary)',
                }}
              >
                Instagram
              </div>
              <a 
                href="https://instagram.com/mhmdsldi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg md:text-2xl font-bold transition-all duration-300 pointer-events-auto cursor-pointer"
                style={{ 
                  transform: 'skew(2deg)',
                  textShadow: '0 0 10px var(--theme-shadow)',
                  letterSpacing: '0.5px',
                  color: 'var(--theme-text-primary)',
                }}
                onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                onMouseLeave={(e) => e.target.style.opacity = '1'}
              >
                @mhmdsldi
              </a>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Contact;

