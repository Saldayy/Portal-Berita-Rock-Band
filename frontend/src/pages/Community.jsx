import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaPlus, FaComments, FaEye, FaHeart, FaUser, FaClock, FaTag, FaFire, FaUserPlus, FaSignInAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import styles from './Community.module.css';

const Community = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const { user } = useAuth();
  const { themeMode } = useTheme();

  // Mock community posts - Rock Music Theme
  const mockPosts = [
    {
      id: 1,
      title: 'What\'s Your Favorite Metallica Album?',
      content: 'I\'ve been a Metallica fan for over 20 years and I still can\'t decide between Master of Puppets and Ride the Lightning. What do you think?',
      username: 'MetalHead87',
      category: 'Discussion',
      likes: 245,
      comments: 89,
      views: 1520,
      date: '2025-01-20',
      trending: true,
      avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80'
    },
    {
      id: 2,
      title: 'Best Rock Guitar Solos of All Time',
      content: 'Let\'s discuss the greatest guitar solos in rock history. My top picks include Stairway to Heaven, Comfortably Numb, and Hotel California.',
      username: 'GuitarHero',
      category: 'Discussion',
      likes: 189,
      comments: 67,
      views: 1230,
      date: '2025-01-19',
      trending: true,
      avatar: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&q=80'
    },
    {
      id: 3,
      title: 'Iron Maiden Concert Review - Jakarta 2025',
      content: 'Just got back from the Iron Maiden show in Jakarta. Bruce Dickinson\'s vocals were incredible! The setlist was perfect with classics like The Trooper and Run to the Hills.',
      username: 'RockFan92',
      category: 'Review',
      likes: 156,
      comments: 34,
      views: 980,
      date: '2025-01-18',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=100&q=80'
    },
    {
      id: 4,
      title: 'Underrated Rock Bands That Deserve More Recognition',
      content: 'Let\'s share some hidden gems! I\'ve been listening to bands like Rival Sons, Greta Van Fleet, and The Struts. What are your recommendations?',
      username: 'MusicExplorer',
      category: 'Recommendation',
      likes: 203,
      comments: 92,
      views: 1450,
      date: '2025-01-17',
      trending: true,
      avatar: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100&q=80'
    },
    {
      id: 5,
      title: 'The Evolution of Rock Music: From 60s to Now',
      content: 'A deep dive into how rock music has evolved over the decades. From The Beatles and The Rolling Stones to modern rock bands, the genre continues to reinvent itself.',
      username: 'RockHistorian',
      category: 'Discussion',
      likes: 178,
      comments: 45,
      views: 1120,
      date: '2025-01-16',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=100&q=80'
    },
    {
      id: 6,
      title: 'Best Rock Albums of 2025 So Far',
      content: 'We\'re halfway through 2025 and there have been some amazing rock releases. Metallica\'s 72 Seasons, Foo Fighters\' But Here We Are, and The Rolling Stones\' Hackney Diamonds are my top picks.',
      username: 'AlbumCritic',
      category: 'Review',
      likes: 167,
      comments: 56,
      views: 1340,
      date: '2025-01-15',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=100&q=80'
    },
    {
      id: 7,
      title: 'Rock Music Production Techniques',
      content: 'For all the musicians out there, let\'s discuss production techniques. How do you achieve that perfect guitar tone? What about drum mixing? Share your tips!',
      username: 'StudioPro',
      category: 'Technical',
      likes: 134,
      comments: 78,
      views: 890,
      date: '2025-01-14',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80'
    },
    {
      id: 8,
      title: 'Classic Rock vs Modern Rock: Which Do You Prefer?',
      content: 'This is always a hot topic! Do you prefer the classic rock sound of the 70s and 80s, or are you more into modern rock bands? Let\'s have a respectful discussion.',
      username: 'RockDebater',
      category: 'Discussion',
      likes: 221,
      comments: 103,
      views: 1670,
      date: '2025-01-13',
      trending: true,
      avatar: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&q=80'
    },
    {
      id: 9,
      title: 'Rock Concert Photography Tips',
      content: 'I\'ve been photographing rock concerts for 5 years. Here are my tips for getting great shots: use fast lenses, shoot in RAW, and always respect the venue\'s rules.',
      username: 'ConcertPhotog',
      category: 'Technical',
      likes: 98,
      comments: 23,
      views: 650,
      date: '2025-01-12',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=100&q=80'
    },
    {
      id: 10,
      title: 'The Most Influential Rock Bands of All Time',
      content: 'Let\'s discuss which bands had the biggest impact on rock music. The Beatles, Led Zeppelin, Black Sabbath, and Pink Floyd are definitely on my list. What about yours?',
      username: 'MusicScholar',
      category: 'Discussion',
      likes: 198,
      comments: 67,
      views: 1280,
      date: '2025-01-11',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100&q=80'
    },
    {
      id: 11,
      title: 'Rock Music Merchandise Collection',
      content: 'Show off your rock merch collection! I\'ve got vintage t-shirts, vinyl records, posters, and even some signed items. What\'s the rarest item in your collection?',
      username: 'MerchCollector',
      category: 'Discussion',
      likes: 145,
      comments: 89,
      views: 1100,
      date: '2025-01-10',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=100&q=80'
    },
    {
      id: 12,
      title: 'Best Rock Drummers of All Time',
      content: 'Let\'s talk about the greatest drummers in rock. John Bonham, Neil Peart, Keith Moon, and Dave Grohl are legends. Who else deserves recognition?',
      username: 'DrummerFan',
      category: 'Discussion',
      likes: 176,
      comments: 54,
      views: 1020,
      date: '2025-01-09',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80'
    },
    {
      id: 13,
      title: 'Rock Music in Movies and TV Shows',
      content: 'What are your favorite uses of rock music in films? The use of "Bohemian Rhapsody" in Wayne\'s World is iconic. Any other memorable moments?',
      username: 'FilmMusicFan',
      category: 'Discussion',
      likes: 123,
      comments: 41,
      views: 870,
      date: '2025-01-08',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&q=80'
    },
    {
      id: 14,
      title: 'Starting a Rock Band: Tips for Beginners',
      content: 'Thinking of starting your own rock band? Here are some tips: find like-minded musicians, practice regularly, write original material, and most importantly, have fun!',
      username: 'BandStarter',
      category: 'Technical',
      likes: 112,
      comments: 67,
      views: 750,
      date: '2025-01-07',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=100&q=80'
    },
    {
      id: 15,
      title: 'Rock Music Festivals 2025',
      content: 'What festivals are you planning to attend this year? Download, Rock am Ring, and Hellfest are on my list. Any recommendations for rock festivals in Asia?',
      username: 'FestivalGoer',
      category: 'Discussion',
      likes: 189,
      comments: 92,
      views: 1380,
      date: '2025-01-06',
      trending: true,
      avatar: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=100&q=80'
    },
    {
      id: 16,
      title: 'Vinyl vs Digital: The Great Debate',
      content: 'Do you prefer the warm sound of vinyl or the convenience of digital? I love collecting vinyl but also appreciate having my entire library on my phone.',
      username: 'AudioPhile',
      category: 'Discussion',
      likes: 156,
      comments: 78,
      views: 1150,
      date: '2025-01-05',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100&q=80'
    },
    {
      id: 17,
      title: 'Rock Music Theory: Understanding Power Chords',
      content: 'A beginner-friendly guide to power chords. They\'re the foundation of rock music and once you master them, you can play thousands of rock songs!',
      username: 'GuitarTeacher',
      category: 'Technical',
      likes: 134,
      comments: 45,
      views: 920,
      date: '2025-01-04',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=100&q=80'
    },
    {
      id: 18,
      title: 'The Best Rock Bassists of All Time',
      content: 'Let\'s give some love to the bass players! John Paul Jones, Flea, Geddy Lee, and Lemmy are absolute legends. Who else should be on this list?',
      username: 'BassLover',
      category: 'Discussion',
      likes: 167,
      comments: 56,
      views: 1080,
      date: '2025-01-03',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80'
    },
    {
      id: 19,
      title: 'Rock Music and Mental Health',
      content: 'Music has always been therapeutic for me. Rock music, in particular, has helped me through tough times. How has rock music impacted your mental health?',
      username: 'MusicTherapy',
      category: 'Discussion',
      likes: 201,
      comments: 89,
      views: 1420,
      date: '2025-01-02',
      trending: true,
      avatar: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&q=80'
    },
    {
      id: 20,
      title: 'Rock Music Cover Songs That Are Better Than Originals',
      content: 'Sometimes a cover can surpass the original. What are your favorite rock covers? I love Johnny Cash\'s cover of "Hurt" and Jeff Buckley\'s "Hallelujah".',
      username: 'CoverFan',
      category: 'Discussion',
      likes: 178,
      comments: 67,
      views: 1200,
      date: '2025-01-01',
      trending: false,
      avatar: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=100&q=80'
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
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/community/posts');
        const postsData = response.data || [];
        
        // Transform API data to match expected format
        const transformedPosts = postsData.map(item => ({
          id: item.id,
          title: item.title,
          content: item.content,
          username: item.username || item.full_name || 'Unknown',
          category: item.category || 'Discussion',
          likes: item.likes || 0,
          comments: item.comments || 0, // Will be updated from comments count
          views: item.views || 0,
          date: item.created_at || new Date().toISOString().split('T')[0],
          trending: (item.likes || 0) > 100 || (item.views || 0) > 1000,
          avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80'
        }));
        
        // Fetch comments count for each post
        const postsWithComments = await Promise.all(
          transformedPosts.map(async (post) => {
            try {
              const commentResponse = await axios.get(`/api/community/posts/${post.id}`);
              return {
                ...post,
                comments: commentResponse.data.comments?.length || 0
              };
            } catch (error) {
              return post;
            }
          })
        );
        
        // Use API data if available, otherwise fallback to mock data
        const allPosts = postsWithComments.length > 0 ? postsWithComments : mockPosts;
        setPosts(allPosts);
      } catch (error) {
        console.error('Error fetching community posts:', error);
        // Fallback to mock data if API fails
        setPosts(mockPosts);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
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

  const categories = ['All', 'Discussion', 'Review', 'Recommendation', 'Technical'];
  const filteredPosts = selectedCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  // Sort by trending first, then by date
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (a.trending && !b.trending) return -1;
    if (!a.trending && b.trending) return 1;
    return new Date(b.date) - new Date(a.date);
  });

  // Pagination logic
  const totalPages = Math.ceil(sortedPosts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedPosts = sortedPosts.slice(startIndex, endIndex);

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
      <div className={styles.communityPage}>
        <div className={styles.loadingContainer}>
          <div className={styles.loader}></div>
          <p>Loading community posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.communityPage}>
      {/* Header Section */}
      <div className={styles.headerSection}>
        <div className={styles.headerContent}>
          <div className={styles.headerTop}>
            <div className={styles.titleWrapper}>
              <h1 className={styles.pageTitle}>
                <span className={styles.marqueeText}>
                  VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY VORTEXA COMMUNITY 
                </span>
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className={styles.categoryFilter}>
        <div className={styles.categoryFilterContainer}>
          <div className={styles.categoryButtonsWrapper}>
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.categoryButton} ${selectedCategory === category ? styles.active : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'Discussion' && <FaComments className={styles.categoryIcon} />}
                {category === 'Review' && <FaEye className={styles.categoryIcon} />}
                {category === 'Recommendation' && <FaTag className={styles.categoryIcon} />}
                {category === 'Technical' && <FaUser className={styles.categoryIcon} />}
                {category}
              </button>
            ))}
          </div>
          {user && (
            <Link 
              to="/community/new" 
              className={styles.createButton}
              style={{
                backgroundColor: 'var(--theme-text-primary)',
                color: 'var(--theme-bg-primary)',
                borderColor: 'var(--theme-border)'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'var(--theme-bg-primary)';
                e.target.style.color = 'var(--theme-text-primary)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'var(--theme-text-primary)';
                e.target.style.color = 'var(--theme-bg-primary)';
              }}
            >
              <FaPlus />
              <span>Create Post</span>
            </Link>
          )}
        </div>
      </div>

      {/* Posts Grid */}
      <div className={styles.mainContainer}>
        <div className={styles.postsGrid}>
          {paginatedPosts.map((post, index) => (
          <Link
            key={post.id}
            to={`/community/${post.id}`}
              className={styles.postCard}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {post.trending && (
                <div className={styles.trendingBadge}>
                  <FaFire />
                  <span>Trending</span>
                </div>
              )}
              <div className={styles.postHeader}>
                <div className={styles.userInfo}>
                  <div className={styles.avatarWrapper}>
                    <img 
                      src={post.avatar} 
                      alt={post.username} 
                      className={styles.avatar} 
                    />
                  </div>
                  <div className={styles.userDetails}>
                    <div className={styles.username}>{post.username}</div>
                    <div className={styles.postMeta}>
                      <FaClock className={styles.metaIcon} />
                      <span>{formatTimeAgo(post.date)}</span>
                    </div>
                  </div>
                </div>
                <div className={styles.categoryBadge}>
                  {post.category}
                </div>
              </div>
              <h3 className={styles.postTitle}>{post.title}</h3>
              <p className={styles.postContent}>{post.content}</p>
              <div className={styles.postFooter}>
                <div className={styles.postStats}>
                  <div className={styles.statItem}>
                <FaHeart />
                <span>{post.likes}</span>
                  </div>
                  <div className={styles.statItem}>
                <FaComments />
                    <span>{post.comments}</span>
                  </div>
                  <div className={styles.statItem}>
                <FaEye />
                    <span>{post.views}</span>
                  </div>
                </div>
            </div>
          </Link>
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

      {!user && (
        <div className={styles.loginPrompt}>
          <div className={styles.loginPromptContent}>
            <p className={styles.loginPromptText}>Login to create posts and participate in discussions</p>
            <div className={styles.loginButtons}>
              <Link 
                to="/register" 
                className={styles.signUpButton}
                style={{ 
                  borderRadius: '0',
                  backgroundColor: themeMode === 'dark' ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.8)',
                  color: 'var(--theme-text-primary)',
                  borderColor: 'var(--theme-border)'
                }}
              >
                <FaUserPlus className={styles.buttonIcon} />
                <span>Sign Up</span>
              </Link>
              <Link 
                to="/login" 
                className={styles.loginButton}
                style={{ 
                  borderRadius: '0',
                  backgroundColor: 'var(--theme-text-primary)',
                  color: 'var(--theme-bg-primary)',
                  borderColor: 'var(--theme-border)'
                }}
              >
                <FaSignInAlt className={styles.buttonIcon} />
                <span>Log In</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Community;
