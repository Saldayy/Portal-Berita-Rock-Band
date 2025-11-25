import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import styles from './Tours.module.css';

const Tours = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Helper function to generate future dates with time
  const getFutureDate = (daysAhead, hour = 19, minute = 0) => {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);
    date.setHours(hour, minute, 0, 0);
    return date.toISOString();
  };

  // Mock tours data - Rock Music Theme
  const mockTours = [
    {
      id: 1,
      title: 'Metallica World Tour 2025',
      venue: 'Wembley Stadium',
      location: 'London, United Kingdom',
      date: getFutureDate(30, 19, 0),
      price: 100,
      ticket_url: 'https://example.com/tickets/metallica',
      description: 'Experience the legendary Metallica live in concert. Featuring hits from their entire discography including classics from Master of Puppets, Ride the Lightning, and their latest album 72 Seasons.',
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      featured: true
    },
    {
      id: 2,
      title: 'Foo Fighters: Everything or Nothing Tour',
      venue: 'O2 Arena',
      location: 'Berlin, Germany',
      date: getFutureDate(60, 20, 0),
      price: 80,
      ticket_url: 'https://example.com/tickets/foofighters',
      description: 'Dave Grohl and the Foo Fighters bring their high-energy rock show to Berlin. Expect an unforgettable night of rock anthems and powerful performances.',
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 3,
      title: 'Iron Maiden: The Future Past Tour',
      venue: 'Accor Arena',
      location: 'Paris, France',
      date: getFutureDate(90, 19, 30),
      price: 120,
      ticket_url: 'https://example.com/tickets/ironmaiden',
      description: 'Iron Maiden returns with their epic Future Past Tour, featuring songs from their latest album Senjutsu alongside classic fan favorites. Eddie is back!',
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 4,
      title: 'AC/DC: Power Up World Tour',
      venue: 'Olympic Stadium',
      location: 'Barcelona, Spain',
      date: getFutureDate(120, 20, 0),
      price: 130,
      ticket_url: 'https://example.com/tickets/acdc',
      description: 'The thunder from down under returns! AC/DC brings their electrifying show to Barcelona with all the power and energy that made them legends.',
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 5,
      title: 'Guns N\' Roses: Not in This Lifetime Tour',
      venue: 'San Siro Stadium',
      location: 'Milan, Italy',
      date: getFutureDate(150, 19, 0),
      price: 110,
      ticket_url: 'https://example.com/tickets/gnr',
      description: 'Axl Rose, Slash, and Duff McKagan reunite for an epic night of rock. Experience the greatest hits from Appetite for Destruction and more.',
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 6,
      title: 'Black Sabbath Tribute: The End of the Beginning',
      venue: 'Royal Albert Hall',
      location: 'London, United Kingdom',
      date: getFutureDate(180, 19, 30),
      price: 55,
      ticket_url: 'https://example.com/tickets/blacksabbath',
      description: 'A special tribute concert celebrating the legacy of Black Sabbath. Featuring covers of their greatest hits performed by top European rock bands.',
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 7,
      title: 'Tool: Fear Inoculum Tour',
      venue: 'Ziggo Dome',
      location: 'Amsterdam, Netherlands',
      date: getFutureDate(210, 20, 0),
      price: 145,
      ticket_url: 'https://example.com/tickets/tool',
      description: 'Tool brings their mesmerizing progressive metal show to Amsterdam. Experience the visual and auditory spectacle that is Tool live.',
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 8,
      title: 'Pearl Jam: Gigaton Tour',
      venue: 'Telenor Arena',
      location: 'Oslo, Norway',
      date: getFutureDate(7, 19, 0),
      price: 95,
      ticket_url: 'https://example.com/tickets/pearljam',
      description: 'Eddie Vedder and Pearl Jam deliver their powerful grunge rock sound live. A night of emotional performances and timeless rock anthems.',
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 9,
      title: 'Red Hot Chili Peppers: Unlimited Love Tour',
      venue: 'Stadion Letzigrund',
      location: 'Zurich, Switzerland',
      date: getFutureDate(14, 20, 0),
      price: 105,
      ticket_url: 'https://example.com/tickets/rhcp',
      description: 'Flea, Anthony Kiedis, and the Red Hot Chili Peppers bring their funk-rock fusion to Zurich. Get ready to dance to their greatest hits.',
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 10,
      title: 'Led Zeppelin Tribute: Celebration Day',
      venue: 'Royal Festival Hall',
      location: 'London, United Kingdom',
      date: getFutureDate(21, 19, 30),
      price: 60,
      ticket_url: 'https://example.com/tickets/ledzeppelin',
      description: 'A spectacular tribute to Led Zeppelin featuring their greatest hits. Experience the magic of Stairway to Heaven, Kashmir, and more.',
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 11,
      title: 'The Rolling Stones: Hackney Diamonds Tour',
      venue: 'Stade de France',
      location: 'Paris, France',
      date: getFutureDate(35, 19, 0),
      price: 165,
      ticket_url: 'https://example.com/tickets/rollingstones',
      description: 'Mick Jagger and The Rolling Stones prove that rock never dies. Experience the greatest rock and roll band in the world live.',
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 12,
      title: 'Deep Purple: The Long Goodbye Tour',
      venue: 'Waldbühne',
      location: 'Berlin, Germany',
      date: getFutureDate(45, 20, 0),
      price: 85,
      ticket_url: 'https://example.com/tickets/deeppurple',
      description: 'Deep Purple brings their legendary hard rock sound to Berlin. Featuring Smoke on the Water and all their classic hits.',
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 13,
      title: 'Judas Priest: 50 Heavy Metal Years Tour',
      venue: 'Wembley Arena',
      location: 'London, United Kingdom',
      date: getFutureDate(50, 19, 30),
      price: 100,
      ticket_url: 'https://example.com/tickets/judaspriest',
      description: 'Rob Halford and Judas Priest celebrate 50 years of heavy metal. A night of pure metal power and classic anthems.',
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 14,
      title: 'Queen Tribute: The Show Must Go On',
      venue: 'Royal Albert Hall',
      location: 'London, United Kingdom',
      date: getFutureDate(70, 19, 0),
      price: 65,
      ticket_url: 'https://example.com/tickets/queen',
      description: 'A spectacular tribute to Queen featuring their greatest hits. Experience the magic of Bohemian Rhapsody, We Will Rock You, and more.',
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 15,
      title: 'Pink Floyd Tribute: The Dark Side of the Moon',
      venue: 'Ziggo Dome',
      location: 'Amsterdam, Netherlands',
      date: getFutureDate(100, 20, 0),
      price: 75,
      ticket_url: 'https://example.com/tickets/pinkfloyd',
      description: 'Experience the psychedelic rock of Pink Floyd with a full tribute show. Featuring The Dark Side of the Moon and Wish You Were Here.',
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 16,
      title: 'System of a Down: Reunion Tour',
      venue: 'Palau Sant Jordi',
      location: 'Barcelona, Spain',
      date: getFutureDate(130, 20, 0),
      price: 125,
      ticket_url: 'https://example.com/tickets/soad',
      description: 'System of a Down reunites for a special tour. Experience their unique blend of metal, punk, and Armenian folk music live.',
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 17,
      title: 'Rage Against the Machine: Battle of Los Angeles Tour',
      venue: 'Mediolanum Forum',
      location: 'Milan, Italy',
      date: getFutureDate(140, 19, 30),
      price: 120,
      ticket_url: 'https://example.com/tickets/ratm',
      description: 'Rage Against the Machine brings their politically charged rap-metal to Milan. A powerful night of protest rock.',
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 18,
      title: 'Nirvana Tribute: Nevermind 30th Anniversary',
      venue: 'Royal Albert Hall',
      location: 'London, United Kingdom',
      date: getFutureDate(170, 19, 0),
      price: 55,
      ticket_url: 'https://example.com/tickets/nirvana',
      description: 'Celebrate 30 years of Nevermind with a special tribute show. Featuring all the grunge classics that defined a generation.',
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 19,
      title: 'Slipknot: We Are Not Your Kind Tour',
      venue: 'Ziggo Dome',
      location: 'Amsterdam, Netherlands',
      date: getFutureDate(200, 20, 0),
      price: 110,
      ticket_url: 'https://example.com/tickets/slipknot',
      description: 'Slipknot brings their intense metal show to Amsterdam. Prepare for a night of heavy riffs, powerful vocals, and explosive energy.',
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 20,
      title: 'Muse: Will of the People Tour',
      venue: 'Wembley Stadium',
      location: 'London, United Kingdom',
      date: getFutureDate(3, 20, 0),
      price: 105,
      ticket_url: 'https://example.com/tickets/muse',
      description: 'Muse brings their theatrical rock show to London. Experience their blend of alternative rock, electronic, and classical music live.',
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 21,
      title: 'Green Day: Revolution Radio Tour',
      venue: 'O2 Arena',
      location: 'Berlin, Germany',
      date: getFutureDate(10, 19, 0),
      price: 95,
      ticket_url: 'https://example.com/tickets/greenday',
      description: 'Green Day brings their punk rock energy to Berlin. A night of anthems from American Idiot, Dookie, and their latest hits.',
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 22,
      title: 'Linkin Park Tribute: Hybrid Theory 20th Anniversary',
      venue: 'Accor Arena',
      location: 'Paris, France',
      date: getFutureDate(17, 19, 30),
      price: 65,
      ticket_url: 'https://example.com/tickets/linkinpark',
      description: 'A special tribute celebrating 20 years of Hybrid Theory. Featuring all the nu-metal classics that defined a generation.',
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 23,
      title: 'Avenged Sevenfold: Life Is But a Dream Tour',
      venue: 'Olympic Stadium',
      location: 'Barcelona, Spain',
      date: getFutureDate(28, 20, 0),
      price: 100,
      ticket_url: 'https://example.com/tickets/a7x',
      description: 'Avenged Sevenfold brings their progressive metal sound to Barcelona. Experience their complex compositions and powerful performances.',
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 24,
      title: 'Disturbed: Divisive Tour',
      venue: 'San Siro Stadium',
      location: 'Milan, Italy',
      date: getFutureDate(40, 19, 30),
      price: 85,
      ticket_url: 'https://example.com/tickets/disturbed',
      description: 'Disturbed brings their heavy metal sound to Milan. Featuring hits from The Sickness, Ten Thousand Fists, and their latest album.',
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 25,
      title: 'Five Finger Death Punch: AfterLife Tour',
      venue: 'Waldbühne',
      location: 'Berlin, Germany',
      date: getFutureDate(55, 20, 0),
      price: 95,
      ticket_url: 'https://example.com/tickets/ffdp',
      description: 'Five Finger Death Punch brings their aggressive metalcore sound to Berlin. A night of heavy riffs and powerful anthems.',
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 26,
      title: 'Korn: Requiem Tour',
      venue: 'Royal Festival Hall',
      location: 'London, United Kingdom',
      date: getFutureDate(65, 19, 0),
      price: 80,
      ticket_url: 'https://example.com/tickets/korn',
      description: 'Korn brings their nu-metal sound to London. Experience the band that helped define a genre with their unique style.',
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 27,
      title: 'Lamb of God: Omens Tour',
      venue: 'Ziggo Dome',
      location: 'Amsterdam, Netherlands',
      date: getFutureDate(95, 20, 0),
      price: 105,
      ticket_url: 'https://example.com/tickets/lambofgod',
      description: 'Lamb of God brings their technical death metal to Amsterdam. A night of intense riffs and powerful performances.',
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 28,
      title: 'Megadeth: The Sick, The Dying... And The Dead Tour',
      venue: 'Wembley Arena',
      location: 'London, United Kingdom',
      date: getFutureDate(125, 19, 30),
      price: 100,
      ticket_url: 'https://example.com/tickets/megadeth',
      description: 'Dave Mustaine and Megadeth bring their thrash metal mastery to London. Experience the technical precision and speed that defines their sound.',
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 29,
      title: 'Anthrax: Among the Living 35th Anniversary',
      venue: 'O2 Arena',
      location: 'Berlin, Germany',
      date: getFutureDate(160, 19, 0),
      price: 75,
      ticket_url: 'https://example.com/tickets/anthrax',
      description: 'Anthrax celebrates 35 years of Among the Living. A special show featuring the entire album plus their greatest hits.',
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 30,
      title: 'Testament: Titans of Creation Tour',
      venue: 'Accor Arena',
      location: 'Paris, France',
      date: getFutureDate(185, 20, 0),
      price: 80,
      ticket_url: 'https://example.com/tickets/testament',
      description: 'Testament brings their thrash metal power to Paris. Experience one of the Big Four of thrash metal live in concert.',
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchTours = async () => {
      try {
        // In production, use: const response = await axios.get('/api/tours');
        // For now, use mock data
        await new Promise(resolve => setTimeout(resolve, 500));
        setTours(mockTours);
      } catch (error) {
        console.error('Error fetching tours:', error);
        setTours(mockTours); // Fallback to mock data
      } finally {
        setLoading(false);
      }
    };
    fetchTours();
  }, []);

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = date - now;
    const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays < 0) {
      return 'Past event';
    } else if (diffInDays === 0) {
      return 'Today';
    } else if (diffInDays === 1) {
      return 'Tomorrow';
    } else if (diffInDays < 7) {
      return `In ${diffInDays} days`;
    } else if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return `In ${weeks} week${weeks > 1 ? 's' : ''}`;
    } else if (diffInDays < 365) {
      const months = Math.floor(diffInDays / 30);
      return `In ${months} month${months > 1 ? 's' : ''}`;
    } else {
      const years = Math.floor(diffInDays / 365);
      return `In ${years} year${years > 1 ? 's' : ''}`;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const featuredTour = tours.find(tour => tour.featured) || tours[0];
  const otherTours = tours.filter(tour => tour.id !== featuredTour?.id);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTours = otherTours.slice(startIndex, endIndex);
  const totalPages = Math.ceil(otherTours.length / itemsPerPage);

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loader}></div>
        <p>Loading tours...</p>
      </div>
    );
  }

  return (
    <div className={styles.toursPage}>
      {/* Hero Section */}
      {featuredTour && (
        <div className={styles.heroSection}>
          <Link to={`/tours/${featuredTour.id}`} className={styles.heroCard}>
            <div className={styles.heroImageWrapper}>
              <img 
                src={featuredTour.image_url} 
                alt={featuredTour.title} 
                className={styles.heroImage} 
              />
              <div className={styles.heroGradient}></div>
              <div className={styles.heroBadge}>FEATURED TOUR</div>
            </div>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>{featuredTour.title}</h1>
              <div className={styles.heroVenue}>{featuredTour.venue}</div>
              {featuredTour.description && (
                <p className={styles.heroExcerpt}>{featuredTour.description}</p>
              )}
              <div className={styles.heroMeta}>
                <div className={styles.heroMetaItem}>
                  <FaMapMarkerAlt className={styles.heroIcon} />
                  <span>{featuredTour.location}</span>
                </div>
                <div className={styles.heroMetaItem}>
                  <FaCalendarAlt className={styles.heroIcon} />
                  <span>{formatDate(featuredTour.date)}</span>
                </div>
                {featuredTour.price && (
                  <div className={styles.heroPrice}>
                    ${featuredTour.price.toLocaleString('en-US')}
                  </div>
                )}
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Main Container */}
      <div className={styles.mainContainer}>
        <div className={styles.toursGrid}>
          {paginatedTours.map((tour, index) => (
            <div 
              key={tour.id} 
              className={styles.tourCard}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className={styles.cardImageWrapper}>
                <img 
                  src={tour.image_url} 
                  alt={tour.title} 
                  className={styles.cardImage} 
                />
                <div className={styles.cardOverlay}></div>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{tour.title}</h3>
                <div className={styles.cardVenue}>
                  <FaMapMarkerAlt className={styles.cardIcon} />
                  <div>
                    <div className={styles.venueName}>{tour.venue}</div>
                    <div className={styles.venueLocation}>{tour.location}</div>
                  </div>
                </div>
                <div className={styles.cardDate}>
                  <FaCalendarAlt className={styles.cardIcon} />
                  <span>{formatDate(tour.date)}</span>
                </div>
                {tour.description && (
                  <p className={styles.cardExcerpt}>{tour.description}</p>
                )}
                <div className={styles.cardMeta}>
                  {tour.price && (
                    <div className={styles.cardPrice}>
                      ${tour.price.toLocaleString('en-US')}
                    </div>
                  )}
                  <div className={styles.cardTime}>
                    <FaClock className={styles.cardIcon} />
                    <span>{formatTimeAgo(tour.date)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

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
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  className={`${styles.paginationNumber} ${currentPage === page ? styles.active : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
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

export default Tours;
