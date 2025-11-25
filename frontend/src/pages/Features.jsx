import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaMicrophone, FaVideo, FaUser, FaFilm, FaGuitar, FaCog } from 'react-icons/fa';
import styles from './Features.module.css';

const Features = () => {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Helper function to generate recent dates
  const getRecentDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
  };

  // Mock features data - Rock Music Theme
  const mockFeatures = [
    {
      id: 1,
      title: 'Inside Metallica\'s Recording Studio: The Making of 72 Seasons',
      type: 'Behind the Scenes',
      artist: 'Metallica',
      excerpt: 'An exclusive look into Metallica\'s creative process as they record their latest album. We explore the studio sessions, the band\'s dynamic, and the evolution of their sound over four decades.',
      author: 'Music Journalist',
      date: getRecentDate(0),
      views: 35000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      featured: true
    },
    {
      id: 2,
      title: 'Dave Grohl: The Storyteller\'s Journey',
      type: 'Interview',
      artist: 'Foo Fighters',
      excerpt: 'A deep conversation with Dave Grohl about his journey from Nirvana to Foo Fighters, his approach to songwriting, and how he continues to evolve as a musician and storyteller.',
      author: 'Feature Writer',
      date: getRecentDate(1),
      views: 42000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 3,
      title: 'The Legacy of Black Sabbath: How They Shaped Metal',
      type: 'Documentary',
      artist: 'Black Sabbath',
      excerpt: 'A comprehensive documentary exploring Black Sabbath\'s impact on heavy metal music. From their origins in Birmingham to their influence on generations of metal bands.',
      author: 'Documentary Producer',
      date: getRecentDate(2),
      views: 38000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 4,
      title: 'Eddie Vedder: The Voice of a Generation',
      type: 'Artist Spotlight',
      artist: 'Pearl Jam',
      excerpt: 'An in-depth profile of Eddie Vedder, exploring his unique vocal style, his activism, and his role as one of the most influential frontmen in rock history.',
      author: 'Music Critic',
      date: getRecentDate(3),
      views: 31000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 5,
      title: 'The Making of Pink Floyd\'s The Dark Side of the Moon',
      type: 'Behind the Scenes',
      artist: 'Pink Floyd',
      excerpt: 'A detailed look at the recording process of one of the most iconic albums in rock history. We explore the innovative techniques and creative decisions that shaped this masterpiece.',
      author: 'Music Historian',
      date: getRecentDate(4),
      views: 45000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 6,
      title: 'Maynard James Keenan: The Enigmatic Frontman',
      type: 'Interview',
      artist: 'Tool',
      excerpt: 'An exclusive interview with Tool\'s enigmatic frontman, exploring his creative process, his approach to lyrics, and the philosophy behind Tool\'s complex compositions.',
      author: 'Progressive Rock Writer',
      date: getRecentDate(5),
      views: 36000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 7,
      title: 'The Evolution of Iron Maiden\'s Stage Shows',
      type: 'Documentary',
      artist: 'Iron Maiden',
      excerpt: 'A visual journey through Iron Maiden\'s legendary stage productions, from their early club shows to their massive world tours. Exploring the art and spectacle of their live performances.',
      author: 'Concert Documentarian',
      date: getRecentDate(6),
      views: 29000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 8,
      title: 'Slash: The Guitar Hero\'s Return',
      type: 'Artist Spotlight',
      artist: 'Guns N\' Roses',
      excerpt: 'A profile of Slash, exploring his iconic guitar style, his solo work, and his return to Guns N\' Roses. We dive into what makes his playing so distinctive and influential.',
      author: 'Guitar Magazine Editor',
      date: getRecentDate(7),
      views: 33000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 9,
      title: 'Nirvana: The Grunge Revolution',
      type: 'Documentary',
      artist: 'Nirvana',
      excerpt: 'A comprehensive look at how Nirvana changed the music industry forever. From the underground Seattle scene to global superstardom, and the lasting impact of their music.',
      author: 'Music Historian',
      date: getRecentDate(8),
      views: 50000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 10,
      title: 'Behind AC/DC\'s Thunderstruck: The Story of a Classic',
      type: 'Behind the Scenes',
      artist: 'AC/DC',
      excerpt: 'An in-depth look at the creation of one of AC/DC\'s most iconic songs. We explore the recording process, the inspiration behind the track, and its impact on rock music.',
      author: 'Classic Rock Writer',
      date: getRecentDate(9),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 11,
      title: 'Trent Reznor: The Industrial Innovator',
      type: 'Interview',
      artist: 'Nine Inch Nails',
      excerpt: 'A conversation with Trent Reznor about his evolution as a musician, his approach to production, and how he continues to push boundaries in industrial and electronic music.',
      author: 'Industrial Music Critic',
      date: getRecentDate(10),
      views: 27000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 12,
      title: 'The Who: Live at Woodstock - A Historical Look',
      type: 'Documentary',
      artist: 'The Who',
      excerpt: 'A detailed examination of The Who\'s legendary performance at Woodstock. We explore the historical context, the band\'s setlist, and the impact of this iconic moment.',
      author: 'Music Historian',
      date: getRecentDate(11),
      views: 32000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 13,
      title: 'Robert Plant: The Golden Voice of Led Zeppelin',
      type: 'Artist Spotlight',
      artist: 'Led Zeppelin',
      excerpt: 'A profile of Robert Plant, exploring his unique vocal style, his influence on rock singing, and his solo career after Led Zeppelin.',
      author: 'Classic Rock Critic',
      date: getRecentDate(12),
      views: 34000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 14,
      title: 'The Recording of Green Day\'s American Idiot',
      type: 'Behind the Scenes',
      artist: 'Green Day',
      excerpt: 'An exclusive look at the making of Green Day\'s punk rock opera. We explore the ambitious concept, the recording process, and how the band created this generation-defining album.',
      author: 'Punk Rock Writer',
      date: getRecentDate(13),
      views: 26000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 15,
      title: 'Corey Taylor: The Voice of Slipknot',
      type: 'Interview',
      artist: 'Slipknot',
      excerpt: 'A candid conversation with Corey Taylor about his journey with Slipknot, his approach to performance, and how he balances the intensity of metal with his solo work.',
      author: 'Metal Journalist',
      date: getRecentDate(14),
      views: 30000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 16,
      title: 'The Smashing Pumpkins: The Mellon Collie Sessions',
      type: 'Behind the Scenes',
      artist: 'The Smashing Pumpkins',
      excerpt: 'A detailed look at the recording of The Smashing Pumpkins\' ambitious double album. We explore the creative process, the challenges, and the legacy of this masterpiece.',
      author: 'Alternative Music Writer',
      date: getRecentDate(15),
      views: 25000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 17,
      title: 'The Rise of Rage Against the Machine',
      type: 'Documentary',
      artist: 'Rage Against the Machine',
      excerpt: 'A comprehensive documentary exploring Rage Against the Machine\'s impact on music and politics. From their formation to their powerful message and lasting influence.',
      author: 'Political Music Critic',
      date: getRecentDate(16),
      views: 37000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 18,
      title: 'Josh Homme: The Desert Rock Pioneer',
      type: 'Artist Spotlight',
      artist: 'Queens of the Stone Age',
      excerpt: 'A profile of Josh Homme, exploring his unique approach to rock music, his work with multiple bands, and his influence on the desert rock scene.',
      author: 'Rock Music Critic',
      date: getRecentDate(17),
      views: 24000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 19,
      title: 'The Making of Linkin Park\'s Hybrid Theory',
      type: 'Behind the Scenes',
      artist: 'Linkin Park',
      excerpt: 'An exclusive look at the creation of Linkin Park\'s debut album. We explore how the band blended rock and hip-hop, the recording process, and the album\'s massive impact.',
      author: 'Nu Metal Writer',
      date: getRecentDate(18),
      views: 48000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 20,
      title: 'The Cure: Disintegration - A Gothic Masterpiece',
      type: 'Documentary',
      artist: 'The Cure',
      excerpt: 'A deep dive into The Cure\'s masterpiece album. We explore the band\'s creative process, the emotional depth of the songs, and the album\'s place in gothic rock history.',
      author: 'Gothic Music Historian',
      date: getRecentDate(19),
      views: 29000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 21,
      title: 'Mick Jagger: The Eternal Frontman',
      type: 'Artist Spotlight',
      artist: 'The Rolling Stones',
      excerpt: 'A profile of Mick Jagger, exploring his iconic stage presence, his longevity, and how he continues to define what it means to be a rock frontman.',
      author: 'Classic Rock Critic',
      date: getRecentDate(20),
      views: 35000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 22,
      title: 'The Recording of The Beatles\' Abbey Road',
      type: 'Behind the Scenes',
      artist: 'The Beatles',
      excerpt: 'An exclusive look at the final recording sessions of The Beatles. We explore the creative tensions, the innovative techniques, and the legacy of this iconic album.',
      author: 'Music Historian',
      date: getRecentDate(21),
      views: 55000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 23,
      title: 'Tom Morello: The Revolutionary Guitarist',
      type: 'Interview',
      artist: 'Rage Against the Machine',
      excerpt: 'A conversation with Tom Morello about his unique guitar style, his political activism, and how he uses music as a tool for change.',
      author: 'Guitar Magazine Editor',
      date: getRecentDate(22),
      views: 31000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 24,
      title: 'The Doors: The L.A. Woman Sessions',
      type: 'Behind the Scenes',
      artist: 'The Doors',
      excerpt: 'A detailed look at The Doors\' final album with Jim Morrison. We explore the recording process, the band\'s dynamic, and the legacy of this iconic work.',
      author: 'Classic Rock Historian',
      date: getRecentDate(23),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 25,
      title: 'The Evolution of Deftones\' Sound',
      type: 'Documentary',
      artist: 'Deftones',
      excerpt: 'A comprehensive look at how Deftones have evolved their sound over the years. From their nu-metal roots to their atmospheric and experimental approach.',
      author: 'Alternative Metal Critic',
      date: getRecentDate(24),
      views: 27000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 26,
      title: 'Chino Moreno: The Voice of Deftones',
      type: 'Artist Spotlight',
      artist: 'Deftones',
      excerpt: 'A profile of Chino Moreno, exploring his unique vocal style, his approach to lyrics, and how he has shaped Deftones\' distinctive sound.',
      author: 'Alternative Metal Writer',
      date: getRecentDate(25),
      views: 23000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 27,
      title: 'The Making of My Chemical Romance\'s The Black Parade',
      type: 'Behind the Scenes',
      artist: 'My Chemical Romance',
      excerpt: 'An exclusive look at the creation of My Chemical Romance\'s concept album. We explore the ambitious vision, the recording process, and the album\'s impact on emo rock.',
      author: 'Alternative Rock Critic',
      date: getRecentDate(26),
      views: 33000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 28,
      title: 'The Strokes: Is This It - The Garage Rock Revival',
      type: 'Documentary',
      artist: 'The Strokes',
      excerpt: 'A look at how The Strokes revived garage rock in the early 2000s. We explore their debut album, their influence, and their place in indie rock history.',
      author: 'Indie Rock Historian',
      date: getRecentDate(27),
      views: 26000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 29,
      title: 'Julian Casablancas: The Indie Rock Icon',
      type: 'Interview',
      artist: 'The Strokes',
      excerpt: 'A conversation with Julian Casablancas about The Strokes\' impact, his solo work, and how he continues to evolve as a songwriter and performer.',
      author: 'Indie Music Critic',
      date: getRecentDate(28),
      views: 22000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 30,
      title: 'The Legacy of System of a Down',
      type: 'Documentary',
      artist: 'System of a Down',
      excerpt: 'A comprehensive documentary exploring System of a Down\'s unique sound, their political message, and their lasting impact on metal music.',
      author: 'Metal Historian',
      date: getRecentDate(29),
      views: 35000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    }
  ];

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Body background is handled by ThemeContext
  }, []);

  useEffect(() => {
    setFeatures(mockFeatures);
    setLoading(false);
  }, []);

  const formatTimeAgo = (dateString) => {
    if (!dateString) return 'Just now';
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };

  const categories = ['All', 'Interview', 'Behind the Scenes', 'Artist Spotlight', 'Documentary'];
  const filteredFeatures = selectedCategory === 'All' 
    ? features 
    : features.filter(item => item.type === selectedCategory);

  const featuredFeatures = features.filter(item => item.featured);
  const regularFeatures = filteredFeatures.filter(item => !item.featured);

  // Pagination logic
  const totalPages = Math.ceil(regularFeatures.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedFeatures = regularFeatures.slice(startIndex, endIndex);

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  if (loading) {
    return (
      <div className={styles.featuresPage}>
        <div className={styles.loadingContainer}>
          <div className={styles.loader}></div>
          <p>Loading features...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.featuresPage}>
      {/* Hero Featured Section */}
      {featuredFeatures.length > 0 && (
        <div className={styles.heroSection}>
          <Link to={`/features/${featuredFeatures[0].id}`} className={styles.heroCard}>
            <div className={styles.heroImageWrapper}>
              <img 
                src={featuredFeatures[0].image_url} 
                alt={featuredFeatures[0].title} 
                className={styles.heroImage} 
              />
              <div className={styles.heroGradient}></div>
            </div>
            <div className={styles.heroContent}>
              <div className={styles.heroType}>{featuredFeatures[0].type}</div>
              <h1 className={styles.heroTitle}>{featuredFeatures[0].title}</h1>
              <div className={styles.heroArtist}>{featuredFeatures[0].artist}</div>
              {featuredFeatures[0].excerpt && (
                <p className={styles.heroExcerpt}>{featuredFeatures[0].excerpt}</p>
              )}
              <div className={styles.heroMeta}>
                <span>{featuredFeatures[0].author}</span>
                <span>•</span>
                <span>{formatTimeAgo(featuredFeatures[0].date)}</span>
                <span>•</span>
                <span>{featuredFeatures[0].views} views</span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Category Filter */}
      <div className={styles.categoryFilter}>
        <div className={styles.categoryFilterContainer}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.categoryButton} ${selectedCategory === category ? styles.active : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'Interview' && <FaMicrophone className={styles.categoryIcon} />}
              {category === 'Behind the Scenes' && <FaVideo className={styles.categoryIcon} />}
              {category === 'Artist Spotlight' && <FaUser className={styles.categoryIcon} />}
              {category === 'Documentary' && <FaFilm className={styles.categoryIcon} />}
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Features Grid Layout */}
      <div className={styles.mainContainer}>
        {paginatedFeatures.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No features found in this category.</p>
          </div>
        ) : (
          <div className={styles.featuresGrid}>
            {paginatedFeatures.map((feature, index) => {
            return (
              <Link 
                key={feature.id} 
                to={`/features/${feature.id}`}
                className={styles.featureCard}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={styles.cardImageWrapper}>
                  <img 
                    src={feature.image_url} 
                    alt={feature.title} 
                    className={styles.cardImage} 
                  />
                  <div className={styles.cardOverlay}></div>
                  <div className={styles.cardType}>{feature.type}</div>
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{feature.title}</h3>
                  <div className={styles.cardArtist}>{feature.artist}</div>
                  {feature.excerpt && (
                    <p className={styles.cardExcerpt}>{feature.excerpt}</p>
                  )}
                  <div className={styles.cardMeta}>
                    <span className={styles.cardAuthor}>{feature.author}</span>
                    <span className={styles.cardSeparator}>•</span>
                    <span className={styles.cardTime}>{formatTimeAgo(feature.date)}</span>
                    {feature.views && (
                      <>
                        <span className={styles.cardSeparator}>•</span>
                        <span className={styles.cardViews}>{feature.views} views</span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              className={styles.paginationButton}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            
            <div className={styles.paginationNumbers}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={page}
                      className={`${styles.paginationNumber} ${currentPage === page ? styles.active : ''}`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  );
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                  return <span key={page} className={styles.paginationEllipsis}>...</span>;
                }
                return null;
              })}
            </div>

            <button
              className={styles.paginationButton}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
        </div>
    </div>
  );
};

export default Features;

