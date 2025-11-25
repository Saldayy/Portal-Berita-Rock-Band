import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import styles from './SearchResults.module.css';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState({
    news: [],
    reviews: [],
    features: [],
    tours: [],
    songs: [],
    posts: []
  });
  const [loading, setLoading] = useState(true);
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  // Mock data
  const mockNews = [
    {
      id: 1,
      title: 'Metallica Announces World Tour 2025: First Stadium Shows in 5 Years',
      excerpt: 'The legendary metal band Metallica has announced their biggest world tour in five years, featuring stadium shows across North America, Europe, and Asia.',
      category: 'Rock',
      author: 'Rock News Desk',
      date: '2025-01-15',
      views: 12500,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      upvotes: 97,
      replies: 29,
    },
    {
      id: 2,
      title: 'AC/DC Reunion: Brian Johnson Returns for New Album and Tour',
      excerpt: 'After years of speculation, AC/DC has confirmed that Brian Johnson is back with the band for their highly anticipated new album and world tour.',
      category: 'Rock',
      author: 'Rock Editor',
      date: '2025-01-14',
      views: 21000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
      upvotes: 29,
      replies: 26,
    },
    {
      id: 3,
      title: 'Foo Fighters Release First Single Since Taylor Hawkins\' Passing',
      excerpt: 'The Foo Fighters have released their first new music since the tragic passing of drummer Taylor Hawkins.',
      category: 'Rock',
      author: 'Music Correspondent',
      date: '2025-01-13',
      views: 18000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
      upvotes: 23,
      replies: 59,
    },
    {
      id: 4,
      title: 'Guns N\' Roses Axl Rose Opens Up About Band\'s Reunion Journey',
      excerpt: 'In an exclusive interview, Axl Rose discusses the challenges and triumphs of reuniting with Slash and Duff McKagan.',
      category: 'Rock',
      author: 'Rock Journalist',
      date: '2025-01-12',
      views: 9800,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
      upvotes: 20,
      replies: 35,
    },
    {
      id: 5,
      title: 'Led Zeppelin\'s Unreleased Tracks to Be Released in 2025',
      excerpt: 'The legendary band has announced plans to release previously unheard material from their archives.',
      category: 'Rock',
      author: 'Classic Rock Writer',
      date: '2025-01-11',
      views: 16500,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
      upvotes: 20,
      replies: 42,
    },
    {
      id: 6,
      title: 'Black Sabbath Tribute: The Legacy of Heavy Metal',
      excerpt: 'Exploring how Black Sabbath created and defined the heavy metal genre that continues to influence bands today.',
      category: 'Rock',
      author: 'Metal Historian',
      date: '2025-01-10',
      views: 14200,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
      upvotes: 21,
      replies: 28,
    },
    {
      id: 7,
      title: 'Iron Maiden Announces 2025 World Tour Dates',
      excerpt: 'The British heavy metal legends have revealed dates for their upcoming world tour, including stops in major cities across the globe.',
      category: 'Rock',
      author: 'Tour Reporter',
      date: '2025-01-09',
      views: 19200,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      upvotes: 24,
      replies: 8,
    },
    {
      id: 8,
      title: 'The Rolling Stones: Still Rocking After 60 Years',
      excerpt: 'A look at how The Rolling Stones continue to captivate audiences worldwide with their timeless rock and roll energy.',
      category: 'Rock',
      author: 'Classic Rock Writer',
      date: '2025-01-08',
      views: 15800,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
      upvotes: 32,
      replies: 42,
    },
    {
      id: 9,
      title: 'Pink Floyd\'s Dark Side of the Moon: 50th Anniversary Celebration',
      excerpt: 'Fans worldwide celebrate the 50th anniversary of one of the most iconic albums in rock history.',
      category: 'Rock',
      author: 'Album Reviewer',
      date: '2025-01-07',
      views: 22100,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
      upvotes: 19,
      replies: 30,
    },
    {
      id: 10,
      title: 'Rock Music in the Digital Age: Streaming and Beyond',
      excerpt: 'How rock music has adapted to the digital era, from streaming platforms to virtual concerts and online communities.',
      category: 'Rock',
      author: 'Music Tech Writer',
      date: '2025-01-06',
      views: 11200,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
      upvotes: 23,
      replies: 59,
    },
  ];

  const mockReviews = [
    {
      id: 1,
      title: 'Metallica - 72 Seasons',
      type: 'Album',
      artist: 'Metallica',
      rating: 4.5,
      excerpt: 'Metallica returns with their most cohesive album in years. The thrash metal legends deliver powerful riffs and James Hetfield\'s signature vocals.',
      author: 'Metal Critic',
      date: '2025-01-15',
      views: 12500,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    },
    {
      id: 2,
      title: 'AC/DC Live at Wembley Stadium',
      type: 'Concert',
      artist: 'AC/DC',
      rating: 5.0,
      excerpt: 'An electrifying performance that proves AC/DC still has the power to rock stadiums.',
      author: 'Concert Reviewer',
      date: '2025-01-14',
      views: 21000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
  ];

  const mockFeatures = [
    {
      id: 1,
      title: 'Inside Metallica\'s Recording Studio: The Making of 72 Seasons',
      type: 'Behind the Scenes',
      artist: 'Metallica',
      excerpt: 'An exclusive look into Metallica\'s creative process as they record their latest album.',
      author: 'Music Journalist',
      date: '2025-01-20',
      views: 35000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    },
  ];

  const mockTours = [
    {
      id: 1,
      title: 'Metallica World Tour 2025',
      artist: 'Metallica',
      venue: 'Stadium',
      location: 'Worldwide',
      date: '2025-06-01',
      price: '$150',
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      members: 19364,
      created: 'Nov \'19',
    },
    {
      id: 2,
      title: 'AC/DC Power Up Tour',
      artist: 'AC/DC',
      venue: 'Arena',
      location: 'Europe',
      date: '2025-07-15',
      price: '$120',
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
      members: 9,
      created: 'Jan \'23',
    },
    {
      id: 3,
      title: 'Foo Fighters 2025 Tour',
      artist: 'Foo Fighters',
      venue: 'Stadium',
      location: 'North America',
      date: '2025-08-20',
      price: '$100',
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
      members: 153,
      created: 'Oct \'20',
    },
  ];

  const mockUsers = [
    {
      id: 1,
      name: 'RockFan87',
      handle: '@rockfan87',
      avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80',
    },
    {
      id: 2,
      name: 'MetalHead',
      handle: '@metalhead',
      avatar: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&q=80',
    },
    {
      id: 3,
      name: 'ClassicRock',
      handle: '@classicrock',
      avatar: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100&q=80',
    },
    {
      id: 4,
      name: 'GuitarHero',
      handle: '@guitarhero',
      avatar: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=100&q=80',
    },
    {
      id: 5,
      name: 'RockStar',
      handle: '@rockstar',
      avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80',
    },
    {
      id: 6,
      name: 'MetalMaster',
      handle: '@metalmaster',
      avatar: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=100&q=80',
    },
  ];

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
  }, []);

  useEffect(() => {
    if (!query) {
      setResults({
        news: [],
        reviews: [],
        features: [],
        tours: [],
        songs: [],
        posts: []
      });
      setLoading(false);
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      const searchLower = query.toLowerCase();
      
      const filterItems = (items, searchFields) => {
        return items.filter(item => {
          return searchFields.some(field => {
            const value = item[field];
            return value && value.toString().toLowerCase().includes(searchLower);
          });
        });
      };

      setResults({
        news: filterItems(mockNews, ['title', 'excerpt', 'author', 'category']),
        reviews: filterItems(mockReviews, ['title', 'artist', 'excerpt', 'type']),
        features: filterItems(mockFeatures, ['title', 'artist', 'excerpt', 'type']),
        tours: filterItems(mockTours, ['title', 'artist', 'venue', 'location']),
        songs: [],
        posts: []
      });
      
      setLoading(false);
    }, 500);
  }, [query]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const year = date.getFullYear().toString().slice(-2);
    return `${months[date.getMonth()]} '${year}`;
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  const totalResults = results.news.length + results.reviews.length + results.features.length;

  if (loading) {
    return (
      <div className={styles.results}>
        <div style={{ textAlign: 'center', padding: '100px 20px', color: 'var(--theme-text-secondary)' }}>
          <p>Searching...</p>
        </div>
      </div>
    );
  }

  if (!query) {
    return (
      <div className={styles.results}>
        <div style={{ textAlign: 'center', padding: '100px 20px', color: 'var(--theme-text-secondary)' }}>
          <p>Enter a search term to find content</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.results}>
      {/* Page Title */}
      <div className={styles.pageTitle}>
        <div className={styles.titleContainer}>
          <FaSearch className={styles.titleIcon} />
          <h1 className={styles.title}>Search Results</h1>
        </div>
        {query && (
          <p className={styles.queryText}>
            Results for: <span className={styles.queryValue}>"{query}"</span>
            {totalResults > 0 && (
              <span className={styles.resultCount}> ({totalResults} {totalResults === 1 ? 'result' : 'results'})</span>
            )}
          </p>
        )}
      </div>

      {/* News Section */}
      {results.news.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>News ({results.news.length})</div>
          <div className={styles.resultsGrid}>
            {results.news.map((item, index) => (
              <Link key={item.id} to={`/news/${item.id}`} className={index % 2 === 0 ? styles.resultCard : styles.resultCardAlt}>
                <div className={styles.cardContent}>
                  <div className={styles.cardTitle}>{item.title}</div>
                  <div className={styles.cardExcerpt}>
                    {formatDate(item.date)} - {item.excerpt}
                  </div>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardCategory}>{item.category}</span>
                    <span className={styles.divider}>·</span>
                    <span>{item.author}</span>
                  </div>
                </div>
                <img className={styles.cardImage} src={item.image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80'} alt="" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Reviews Section */}
      {results.reviews.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>Reviews ({results.reviews.length})</div>
          <div className={styles.resultsGrid}>
            {results.reviews.map((item, index) => (
              <Link key={item.id} to={`/reviews`} className={index % 2 === 0 ? styles.resultCard : styles.resultCardAlt}>
                <div className={styles.cardContent}>
                  <div className={styles.cardTitle}>{item.title}</div>
                  <div className={styles.cardExcerpt}>
                    {formatDate(item.date)} - {item.excerpt}
                  </div>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardCategory}>{item.type}</span>
                    <span className={styles.divider}>·</span>
                    <span>{item.artist}</span>
                  </div>
                </div>
                <img className={styles.cardImage} src={item.image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80'} alt="" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Features Section */}
      {results.features.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>Features ({results.features.length})</div>
          <div className={styles.resultsGrid}>
            {results.features.map((item, index) => (
              <Link key={item.id} to={`/features`} className={index % 2 === 0 ? styles.resultCard : styles.resultCardAlt}>
                <div className={styles.cardContent}>
                  <div className={styles.cardTitle}>{item.title}</div>
                  <div className={styles.cardExcerpt}>
                    {formatDate(item.date)} - {item.excerpt}
                  </div>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardCategory}>{item.type}</span>
                    <span className={styles.divider}>·</span>
                    <span>{item.artist}</span>
                  </div>
                </div>
                <img className={styles.cardImage} src={item.image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80'} alt="" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {totalResults === 0 && query && (
        <div className={styles.noResults}>
          <p>No results found for "{query}"</p>
          <p className={styles.noResultsSubtext}>Try different keywords or check your spelling</p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
