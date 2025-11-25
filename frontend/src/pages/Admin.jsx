import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
  FaNewspaper, 
  FaStar, 
  FaFileAlt, 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaEye,
  FaSignOutAlt,
  FaChartBar,
  FaUsers,
  FaHome,
  FaArrowUp,
  FaComment,
  FaImages,
  FaTimes
} from 'react-icons/fa';
import styles from './Admin.module.css';

const Admin = () => {
  const { user, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  
  // Dashboard stats
  const [stats, setStats] = useState({
    totalArticles: 0,
    totalViews: 0,
    activeAuthors: 0,
    totalComments: 0
  });

  // Data
  const [news, setNews] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [features, setFeatures] = useState([]);
  const [communityPosts, setCommunityPosts] = useState([]);
  const [topCommunityUsers, setTopCommunityUsers] = useState([]);
  const [greeting, setGreeting] = useState('');

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState(null); // 'news', 'review', 'feature'
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: '',
    author: '',
    category: 'Rock',
    type: 'Album',
    rating: 5.0,
    excerpt: '',
    artist: '',
    featured: false
  });

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const originalBodyBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#f5f5f5';

    // Check if user is logged in and is admin
    if (!authLoading) {
      if (!user) {
        navigate('/admin/login');
      } else if (user.role !== 'admin') {
        // User is logged in but not admin, redirect to home
        navigate('/');
      }
    }

    return () => {
      document.body.style.backgroundColor = originalBodyBg;
    };
  }, [user, authLoading, navigate]);

  // Check if there's a tab in location state and set it
  useEffect(() => {
    if (location.state?.tab) {
      setActiveTab(location.state.tab);
    }
  }, [location.state]);

  useEffect(() => {
    if (activeTab === 'news') fetchNews();
    if (activeTab === 'reviews') fetchReviews();
    if (activeTab === 'features') fetchFeatures();
    if (activeTab === 'dashboard') {
      fetchCommunityPosts();
      fetchStats();
    }
  }, [activeTab]);

  // Get greeting based on current time
  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 12) {
        setGreeting('Good Morning');
      } else if (hour >= 12 && hour < 17) {
        setGreeting('Good Afternoon');
      } else if (hour >= 17 && hour < 21) {
        setGreeting('Good Evening');
      } else {
        setGreeting('Good Night');
      }
    };

    // Update immediately
    updateGreeting();

    // Update every minute to keep it real-time
    const interval = setInterval(updateGreeting, 60000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Update stats when data changes (excluding comments which is handled separately)
    if (news.length >= 0 && reviews.length >= 0 && features.length >= 0) {
      calculateStats();
    }
  }, [news.length, reviews.length, features.length]);

  const fetchStats = async () => {
    try {
      const [newsRes, reviewsRes, featuresRes] = await Promise.all([
        axios.get('/api/news'),
        axios.get('/api/reviews'),
        axios.get('/api/features')
      ]);
      setNews(newsRes.data || []);
      setReviews(reviewsRes.data || []);
      setFeatures(featuresRes.data || []);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const calculateStats = () => {
    // Calculate total articles
    const totalArticles = news.length + reviews.length + features.length;
    
    // Calculate total views
    const totalViews = 
      (news.reduce((sum, item) => sum + (item.views || 0), 0)) +
      (reviews.reduce((sum, item) => sum + (item.views || 0), 0)) +
      (features.reduce((sum, item) => sum + (item.views || 0), 0));
    
    // Calculate active authors (unique authors from all articles)
    const allAuthors = new Set();
    news.forEach(item => {
      if (item.author) allAuthors.add(item.author);
    });
    reviews.forEach(item => {
      if (item.author) allAuthors.add(item.author);
    });
    features.forEach(item => {
      if (item.author) allAuthors.add(item.author);
    });
    
    setStats(prev => ({
      totalArticles,
      totalViews,
      activeAuthors: allAuthors.size,
      totalComments: prev.totalComments || 0 // Keep existing comments count, will be updated by fetchCommunityPosts
    }));
  };

  const fetchNews = async () => {
    try {
      const response = await axios.get('/api/news');
      setNews(response.data || []);
    } catch (error) {
      console.error('Error fetching news:', error);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get('/api/reviews');
      setReviews(response.data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const fetchFeatures = async () => {
    try {
      const response = await axios.get('/api/features');
      setFeatures(response.data || []);
    } catch (error) {
      console.error('Error fetching features:', error);
    }
  };

  const fetchCommunityPosts = async () => {
    try {
      const response = await axios.get('/api/community/posts');
      const posts = response.data || [];
      setCommunityPosts(posts);
      
      // Calculate top active users based on posts
      const userActivity = {};
      posts.forEach(post => {
        const username = post.username || post.full_name || 'Unknown';
        if (!userActivity[username]) {
          userActivity[username] = {
            username,
            posts: 0,
            views: 0
          };
        }
        userActivity[username].posts += 1;
        userActivity[username].views += post.views || 0;
      });
      
      // Sort by posts count (most active)
      const sortedUsers = Object.values(userActivity)
        .sort((a, b) => b.posts - a.posts)
        .slice(0, 4);
      
      setTopCommunityUsers(sortedUsers);
      
      // Calculate total comments
      let totalComments = 0;
      const commentPromises = posts.map(async (post) => {
        try {
          const response = await axios.get(`/api/community/posts/${post.id}`);
          return response.data.comments?.length || 0;
        } catch (error) {
          return 0;
        }
      });
      
      const commentCounts = await Promise.all(commentPromises);
      totalComments = commentCounts.reduce((sum, count) => sum + count, 0);
      
      setStats(prev => ({
        ...prev,
        totalComments
      }));
    } catch (error) {
      console.error('Error fetching community posts:', error);
      setTopCommunityUsers([]);
    }
  };

  const handleCreate = (type) => {
    setFormType(type);
    setEditingItem(null);
    setFormData({
      title: '',
      content: '',
      image_url: '',
      author: user?.username || 'Admin',
      category: 'Rock',
      type: type === 'review' ? 'Album' : '',
      rating: 5.0,
      excerpt: '',
      artist: '',
      featured: false
    });
    setShowForm(true);
  };

  const handleEdit = (item, type) => {
    setFormType(type);
    setEditingItem(item);
    setFormData({
      title: item.title || '',
      content: item.content || '',
      image_url: item.image_url || '',
      author: item.author || user?.username || 'Admin',
      category: item.category || 'Rock',
      type: type === 'review' ? (item.type || 'Album') : (item.type || ''),
      rating: item.rating || 5.0,
      excerpt: item.excerpt || '',
      artist: item.artist || '',
      featured: item.featured || false
    });
    setShowForm(true);
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}? This action cannot be undone.`)) return;

    try {
      setLoading(true);
      
      // Ensure token is set in axios headers
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You are not logged in. Please login again.');
        logout();
        navigate('/admin/login');
        return;
      }
      
      // Set authorization header for this request
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      
      if (type === 'news') {
        await axios.delete(`/api/news/${id}`, config);
        await fetchNews();
        alert('News deleted successfully!');
      } else if (type === 'review') {
        await axios.delete(`/api/reviews/${id}`, config);
        await fetchReviews();
        alert('Review deleted successfully!');
      } else if (type === 'feature') {
        await axios.delete(`/api/features/${id}`, config);
        await fetchFeatures();
        alert('Feature deleted successfully!');
      }
      await fetchStats();
    } catch (error) {
      console.error('Error deleting:', error);
      const errorMessage = error.response?.data?.error || error.message;
      
      // If token is invalid, logout and redirect
      if (errorMessage.includes('token') || errorMessage.includes('Invalid') || error.response?.status === 401 || error.response?.status === 403) {
        alert('Your session has expired. Please login again.');
        logout();
        navigate('/admin/login');
      } else {
        alert(`Error deleting ${type}: ${errorMessage}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        title: formData.title,
        content: formData.content,
        image_url: formData.image_url,
        author: formData.author,
        category: formData.category
      };

      if (formType === 'news') {
        data.featured = formData.featured || false;
        data.excerpt = formData.excerpt || '';
      }

      if (formType === 'review') {
        data.type = formData.type;
        data.rating = parseFloat(formData.rating);
        data.excerpt = formData.excerpt;
        data.artist = formData.artist || 'Unknown Artist';
      } else if (formType === 'feature') {
        data.type = formData.type;
        data.excerpt = formData.excerpt;
        data.artist = formData.artist || 'Unknown Artist';
      }

      // Ensure token is set in axios headers
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You are not logged in. Please login again.');
        logout();
        navigate('/admin/login');
        return;
      }
      
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      if (editingItem) {
        // Update
        if (formType === 'news') {
          await axios.put(`/api/news/${editingItem.id}`, data, config);
          await fetchNews();
          alert('News updated successfully!');
        } else if (formType === 'review') {
          await axios.put(`/api/reviews/${editingItem.id}`, data, config);
          await fetchReviews();
          alert('Review updated successfully!');
        } else if (formType === 'feature') {
          await axios.put(`/api/features/${editingItem.id}`, data, config);
          await fetchFeatures();
          alert('Feature updated successfully!');
        }
      } else {
        // Create
        if (formType === 'news') {
          await axios.post('/api/news', data, config);
          await fetchNews();
          alert('News created successfully!');
        } else if (formType === 'review') {
          await axios.post('/api/reviews', data, config);
          await fetchReviews();
          alert('Review created successfully!');
        } else if (formType === 'feature') {
          await axios.post('/api/features', data, config);
          await fetchFeatures();
          alert('Feature created successfully!');
        }
      }

      setShowForm(false);
      setFormType(null);
      setEditingItem(null);
      await fetchStats();
    } catch (error) {
      console.error('Error saving:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Error saving item';
      alert(`Error: ${errorMessage}`);
      
      // If token is invalid, logout and redirect
      if (errorMessage.includes('token') || errorMessage.includes('Invalid') || error.response?.status === 401 || error.response?.status === 403) {
        logout();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  // Show loading or redirect if not authenticated
  if (authLoading) {
    return (
      <div className={styles.adminPage}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          height: '100vh',
          color: '#ffffff',
          fontFamily: 'Inter, sans-serif'
        }}>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return null; // Will redirect via useEffect
  }

  const currentData = activeTab === 'news' ? news : activeTab === 'reviews' ? reviews : features;

  return (
    <div className={styles.adminPage}>
      <div className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.logo}>Dashboard</h2>
          <p className={styles.adminTitle}>Content Management</p>
        </div>
        
        <nav className={styles.nav}>
          <button
            className={`${styles.navItem} ${activeTab === 'dashboard' ? styles.active : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <FaHome /> Dashboard
          </button>
          <button
            className={`${styles.navItem} ${activeTab === 'news' ? styles.active : ''}`}
            onClick={() => setActiveTab('news')}
          >
            <FaNewspaper /> Articles
          </button>
          <button
            className={`${styles.navItem} ${activeTab === 'reviews' ? styles.active : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            <FaStar /> Reviews
          </button>
          <button
            className={`${styles.navItem} ${activeTab === 'features' ? styles.active : ''}`}
            onClick={() => setActiveTab('features')}
          >
            <FaFileAlt /> Features
          </button>
          <button
            className={`${styles.navItem} ${activeTab === 'media' ? styles.active : ''}`}
            onClick={() => setActiveTab('media')}
          >
            <FaImages /> Media Library
          </button>
        </nav>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <h1 className={styles.pageTitle}>
              {activeTab === 'dashboard' && greeting}
              {activeTab === 'news' && 'Articles'}
              {activeTab === 'reviews' && 'Reviews'}
              {activeTab === 'features' && 'Features'}
              {activeTab === 'media' && 'Media Library'}
            </h1>
            {activeTab === 'dashboard' && (
              <p className={styles.welcomeText}>Welcome back! Here's what's happening with your blog.</p>
            )}
          </div>
          <div className={styles.headerActions}>
            {activeTab === 'dashboard' && (
              <button
                className={styles.logoutButton}
                onClick={handleLogout}
              >
                <FaSignOutAlt /> Logout
              </button>
            )}
            {activeTab !== 'dashboard' && activeTab !== 'media' && (
              <button
                className={styles.addButton}
                onClick={() => {
                  if (activeTab === 'news') handleCreate('news');
                  else if (activeTab === 'reviews') handleCreate('review');
                  else if (activeTab === 'features') handleCreate('feature');
                }}
              >
                <FaPlus /> Add New
              </button>
            )}
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className={styles.dashboard}>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statCardHeader}>
                  <FaNewspaper className={styles.statIcon} />
                </div>
                <div className={styles.statValue}>{stats.totalArticles}</div>
                <div className={styles.statLabel}>Total Articles</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statCardHeader}>
                  <FaEye className={styles.statIcon} />
                </div>
                <div className={styles.statValue}>
                  {stats.totalViews >= 1000000 
                    ? `${(stats.totalViews / 1000000).toFixed(1)}M`
                    : stats.totalViews >= 1000
                    ? `${(stats.totalViews / 1000).toFixed(1)}K`
                    : stats.totalViews.toLocaleString()}
                </div>
                <div className={styles.statLabel}>Total Views</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statCardHeader}>
                  <FaUsers className={styles.statIcon} />
                </div>
                <div className={styles.statValue}>{stats.activeAuthors}</div>
                <div className={styles.statLabel}>Active Authors</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statCardHeader}>
                  <FaComment className={styles.statIcon} />
                </div>
                <div className={styles.statValue}>{stats.totalComments.toLocaleString()}</div>
                <div className={styles.statLabel}>Comments</div>
              </div>
            </div>

            <div className={styles.twoColumnSection}>
              <div className={styles.section}>
                <div className={styles.sectionHeader}>
                  <FaNewspaper className={styles.sectionIcon} />
                  <h2 className={styles.sectionTitle}>Recent Articles</h2>
                </div>
                <div className={styles.recentArticlesList}>
                  {[...news, ...reviews, ...features].slice(0, 3).map((item, index) => (
                    <div key={item.id || index} className={styles.articleItem}>
                      <div className={styles.articleThumbnail} style={{ backgroundImage: item.image_url ? `url(${item.image_url})` : 'none' }} />
                      <div className={styles.articleInfo}>
                        <div className={styles.articleTitle}>{item.title}</div>
                        <div className={styles.articleMeta}>
                          <span>{item.author || 'Unknown'}</span>
                          <span className={`${styles.articleStatus} ${styles.published}`}>Published</span>
                          <span>{item.views || 0} views</span>
                          <span>{new Date(item.created_at || Date.now()).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {[...news, ...reviews, ...features].length === 0 && (
                    <div style={{ padding: '20px', textAlign: 'center', color: '#666666' }}>
                      No articles yet
                    </div>
                  )}
                </div>
              </div>

              <div className={styles.section}>
                <div className={styles.sectionHeader}>
                  <FaUsers className={styles.sectionIcon} />
                  <h2 className={styles.sectionTitle}>Top Community Active Users</h2>
                </div>
                <div className={styles.topAuthorsList}>
                  {topCommunityUsers.length > 0 ? (
                    topCommunityUsers.map((user, index) => (
                      <div key={index} className={styles.authorItem}>
                        <div className={styles.authorRank}>{index + 1}</div>
                        <div className={styles.authorName}>{user.username}</div>
                        <div className={styles.authorStats}>
                          {user.posts} posts • {user.views || 0} views
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={{ padding: '20px', textAlign: 'center', color: '#666666' }}>
                      No community activity yet
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Quick Actions</h2>
              </div>
              <div className={styles.quickActionsGrid}>
                <div className={styles.quickActionCard} onClick={() => handleCreate('news')}>
                  <FaNewspaper className={styles.quickActionIcon} />
                  <div className={styles.quickActionTitle}>Create Article</div>
                  <div className={styles.quickActionDesc}>Write a new blog post</div>
                </div>
                <div className={styles.quickActionCard} onClick={() => handleCreate('review')}>
                  <FaStar className={styles.quickActionIcon} />
                  <div className={styles.quickActionTitle}>Create Review</div>
                  <div className={styles.quickActionDesc}>Write a new review</div>
                </div>
                <div className={styles.quickActionCard} onClick={() => handleCreate('feature')}>
                  <FaFileAlt className={styles.quickActionIcon} />
                  <div className={styles.quickActionTitle}>Create Features</div>
                  <div className={styles.quickActionDesc}>Write a new feature</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'media' && (
          <div style={{ padding: '40px', textAlign: 'center', color: '#666666' }}>
            <p>This section is coming soon.</p>
          </div>
        )}

        {(activeTab === 'news' || activeTab === 'reviews' || activeTab === 'features') && (
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  {activeTab === 'reviews' && <th>Type</th>}
                  {activeTab === 'reviews' && <th>Rating</th>}
                  <th>Author</th>
                  <th>Views</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td className={styles.titleCell}>{item.title}</td>
                    {activeTab === 'reviews' && <td>{item.type}</td>}
                    {activeTab === 'reviews' && <td>{item.rating}/5.0</td>}
                    <td>{item.author}</td>
                    <td>{item.views || 0}</td>
                    <td>
                      <div className={styles.actions}>
                        <button
                          className={styles.viewBtn}
                          onClick={() => {
                            if (activeTab === 'news') navigate(`/news/${item.id}`);
                            else if (activeTab === 'reviews') navigate(`/reviews/${item.id}`);
                            else navigate(`/features/${item.id}`);
                          }}
                        >
                          <FaEye />
                        </button>
                        <button
                          className={styles.editBtn}
                          onClick={() => {
                            const type = activeTab === 'news' ? 'news' : activeTab.slice(0, -1);
                            handleEdit(item, type);
                          }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => {
                            const type = activeTab === 'news' ? 'news' : activeTab.slice(0, -1);
                            handleDelete(item.id, type);
                          }}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showForm && (
          <div 
            className={styles.modal}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setShowForm(false);
                setFormType(null);
                setEditingItem(null);
              }
            }}
          >
            <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <h2>{editingItem ? 'Edit' : 'Create'} {formType}</h2>
                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={() => {
                    setShowForm(false);
                    setFormType(null);
                    setEditingItem(null);
                  }}
                >
                  <FaTimes />
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label>Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                {(formType === 'review' || formType === 'feature') && (
                  <div className={styles.formGroup}>
                    <label>Excerpt</label>
                    <textarea
                      value={formData.excerpt}
                      onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                      rows="3"
                    />
                  </div>
                )}

                <div className={styles.formGroup}>
                  <label>Content</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    rows="8"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Image URL</label>
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  />
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Author</label>
                    <input
                      type="text"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      required
                    />
                  </div>

                  {formType === 'news' && (
                    <>
                      <div className={styles.formGroup}>
                        <label>Category</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                          <option value="Rock">Rock</option>
                          <option value="Metal">Metal</option>
                          <option value="Alternative">Alternative</option>
                        </select>
                      </div>
                      <div className={styles.formGroup}>
                        <label>Excerpt</label>
                        <textarea
                          value={formData.excerpt}
                          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                          rows="3"
                          placeholder="Short description for hero section"
                        />
                      </div>
                    </>
                  )}

                  {(formType === 'review' || formType === 'feature') && (
                    <div className={styles.formGroup}>
                      <label>Artist</label>
                      <input
                        type="text"
                        value={formData.artist}
                        onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                        required
                        placeholder="Artist name"
                      />
                    </div>
                  )}

                  {formType === 'review' && (
                    <>
                      <div className={styles.formGroup}>
                        <label>Type</label>
                        <select
                          value={formData.type}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        >
                          <option value="Album">Album</option>
                          <option value="Concert">Concert</option>
                          <option value="Single">Single</option>
                          <option value="EP">EP</option>
                        </select>
                      </div>
                      <div className={styles.formGroup}>
                        <label>Rating</label>
                        <input
                          type="number"
                          min="0"
                          max="5"
                          step="0.1"
                          value={formData.rating}
                          onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                          required
                        />
                      </div>
                    </>
                  )}

                  {formType === 'feature' && (
                    <div className={styles.formGroup}>
                      <label>Type</label>
                      <input
                        type="text"
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        placeholder="e.g., Interview, Documentary"
                        required
                      />
                    </div>
                  )}
                </div>

                {formType === 'news' && (
                  <div className={styles.formGroup}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                      />
                      <span>Featured (Show in Hero Section)</span>
                    </label>
                    <p style={{ fontSize: '12px', color: '#666', marginTop: '5px', marginLeft: '28px' }}>
                      When checked, this article will appear in the hero section on the News page
                    </p>
                  </div>
                )}

                <div className={styles.formActions}>
                  <button
                    type="button"
                    className={styles.cancelBtn}
                    onClick={() => {
                      setShowForm(false);
                      setFormType(null);
                      setEditingItem(null);
                    }}
                  >
                    Cancel
                  </button>
                  <button type="submit" className={styles.saveBtn} disabled={loading}>
                    {loading ? 'Saving...' : editingItem ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;

