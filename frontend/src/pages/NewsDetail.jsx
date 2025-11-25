import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaEye, FaComments, FaPaperPlane, FaUser, FaNewspaper, FaVideo, FaStar, FaAd } from 'react-icons/fa';

const NewsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [news, setNews] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [relatedNews, setRelatedNews] = useState([]);
  const [features, setFeatures] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Body background is handled by ThemeContext
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch current news
        const newsResponse = await axios.get(`/api/news/${id}`);
        setNews(newsResponse.data);
        setComments(newsResponse.data.comments || []);

        // Fetch related data
        const [newsList, featuresList, reviewsList] = await Promise.all([
          axios.get('/api/news'),
          axios.get('/api/features'),
          axios.get('/api/reviews')
        ]);

        // Get related news (exclude current news) - sorted by date
        const allNews = (newsList.data || [])
          .filter(item => item.id !== parseInt(id))
          .sort((a, b) => new Date(b.created_at || b.date) - new Date(a.created_at || a.date))
          .slice(0, 5);
        setRelatedNews(allNews);

        // Get related news by category
        const relatedNewsData = (newsList.data || [])
          .filter(item => item.id !== parseInt(id) && item.category === newsResponse.data.category)
          .slice(0, 3);
        setRelatedNews(relatedNewsData);

        // Get latest features and reviews
        const latestFeatures = (featuresList.data || [])
          .sort((a, b) => new Date(b.created_at || b.date) - new Date(a.created_at || a.date))
          .slice(0, 3);
        setFeatures(latestFeatures);

        const latestReviews = (reviewsList.data || [])
          .sort((a, b) => new Date(b.created_at || b.date) - new Date(a.created_at || a.date))
          .slice(0, 3);
        setReviews(latestReviews);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (!commentContent.trim()) return;

    try {
      const response = await axios.post(`/api/news/${id}/comments`, {
        content: commentContent
      });
      
      // Add new comment to the list
      const newComment = {
        id: response.data.commentId,
        content: commentContent,
        username: user.username,
        full_name: user.full_name,
        created_at: new Date().toISOString()
      };
      setComments([...comments, newComment]);
      setCommentContent('');
    } catch (error) {
      console.error('Error posting comment:', error);
      alert('Failed to post comment. Please try again.');
    }
  };

  const formatCommentDate = (dateString) => {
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
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatShortDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'var(--theme-bg-secondary)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        color: 'var(--theme-text-primary)',
        fontFamily: 'Inter, sans-serif'
      }}>
        <p>Loading news...</p>
      </div>
    );
  }

  if (!news) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'var(--theme-bg-secondary)', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center',
        color: 'var(--theme-text-primary)',
        fontFamily: 'Inter, sans-serif',
        gap: '20px'
      }}>
        <p style={{ fontSize: '20px' }}>News not found</p>
        <Link 
          to="/news" 
          style={{ 
            color: 'var(--theme-text-primary)', 
            textDecoration: 'underline',
            padding: '10px 20px',
            border: '2px solid var(--theme-border)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'var(--theme-text-primary)';
            e.target.style.color = 'var(--theme-bg-primary)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'transparent';
            e.target.style.color = 'var(--theme-text-primary)';
          }}
        >
          Back to News
        </Link>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--theme-bg-secondary)',
      color: 'var(--theme-text-primary)',
      fontFamily: 'Inter, sans-serif',
      paddingTop: '120px',
      paddingBottom: '80px'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 380px',
          gap: '50px',
          marginBottom: '60px'
        }}>
          {/* Main Content */}
          <div>
            <article>
          <div style={{ marginBottom: '20px' }}>
            <span style={{
              background: 'var(--theme-text-primary)',
              color: 'var(--theme-bg-primary)',
              padding: '6px 16px',
              fontSize: '11px',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              display: 'inline-block',
              border: '2px solid var(--theme-border)'
            }}>
              {news.category || 'News'}
            </span>
          </div>
          
          <h1 style={{
            fontSize: '48px',
            fontWeight: '700',
            color: 'var(--theme-text-primary)',
            marginBottom: '24px',
            lineHeight: '1.2',
            fontFamily: 'Inter, sans-serif'
          }}>
            {news.title}
          </h1>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            color: 'var(--theme-text-secondary)',
            marginBottom: '40px',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif'
          }}>
            <span>By {news.author || 'Admin Vortexa'}</span>
            <span>•</span>
            <span>{formatDate(news.created_at)}</span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FaEye />
              <span>{news.views || 0} views</span>
            </span>
          </div>

          {news.image_url && (
            <div style={{ marginBottom: '40px' }}>
              <img
                src={news.image_url}
                alt={news.title}
                style={{
                  width: '100%',
                  height: '500px',
                  objectFit: 'cover',
                  border: '2px solid var(--theme-border)'
                }}
              />
            </div>
          )}

          <div style={{
            color: 'var(--theme-text-primary)',
            lineHeight: '1.8',
            fontSize: '18px',
            fontFamily: 'Inter, sans-serif',
            whiteSpace: 'pre-line'
          }}>
            {news.content || 'No content available.'}
          </div>
        </article>
          </div>

          {/* Sidebar */}
          <aside style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '30px',
            position: 'sticky',
            top: '140px',
            height: 'fit-content'
          }}>
            {/* Ads Section */}
            <div style={{
              background: 'var(--theme-bg-tertiary)',
              border: '2px solid var(--theme-border)',
              padding: '20px',
              borderRadius: '4px',
              textAlign: 'center'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginBottom: '12px',
                color: 'var(--theme-text-secondary)',
                fontSize: '12px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                <FaAd />
                <span>Advertisement</span>
              </div>
              <div style={{
                width: '100%',
                height: '250px',
                background: 'var(--theme-bg-secondary)',
                border: '1px dashed var(--theme-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--theme-text-secondary)',
                fontSize: '14px',
                borderRadius: '4px'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>300x250</div>
                  <div>Ad Space</div>
                </div>
              </div>
            </div>

            {/* Related News */}
            {relatedNews.length > 0 && (
              <div style={{
                background: 'var(--theme-bg-tertiary)',
                border: '1px solid var(--theme-border)',
                padding: '20px',
                borderRadius: '4px'
              }}>
                <h3 style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '18px',
                  fontWeight: '700',
                  color: 'var(--theme-text-primary)',
                  marginBottom: '20px',
                  fontFamily: 'Inter, sans-serif'
                }}>
                  <FaNewspaper />
                  <span>Related News</span>
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}>
                  {relatedNews.map((item) => (
                    <Link
                      key={item.id}
                      to={`/news/${item.id}`}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        textDecoration: 'none',
                        color: 'var(--theme-text-primary)',
                        transition: 'all 0.3s ease',
                        padding: '12px',
                        borderRadius: '4px',
                        borderBottom: '1px solid var(--theme-border)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--theme-bg-secondary)';
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}
                    >
                      {item.image_url && (
                        <img
                          src={item.image_url}
                          alt={item.title}
                          style={{
                            width: '100px',
                            height: '100px',
                            objectFit: 'cover',
                            border: '1px solid var(--theme-border)',
                            flexShrink: 0,
                            borderRadius: '4px'
                          }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
                            e.target.onerror = null;
                          }}
                        />
                      )}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{
                          fontSize: '15px',
                          fontWeight: '600',
                          color: 'var(--theme-text-primary)',
                          marginBottom: '8px',
                          lineHeight: '1.4',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          {item.title}
                        </h4>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px',
                          color: 'var(--theme-text-secondary)',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          <span>{new Date(item.created_at || item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                          <span>•</span>
                          <span>{item.views || 0} views</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Latest Features */}
            {features.length > 0 && (
              <div style={{
                background: 'var(--theme-bg-tertiary)',
                border: '1px solid var(--theme-border)',
                padding: '20px',
                borderRadius: '4px'
              }}>
                <h3 style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '18px',
                  fontWeight: '700',
                  color: 'var(--theme-text-primary)',
                  marginBottom: '20px',
                  fontFamily: 'Inter, sans-serif'
                }}>
                  <FaVideo />
                  <span>Latest Features</span>
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}>
                  {features.map((item) => (
                    <Link
                      key={item.id}
                      to={`/features/${item.id}`}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        textDecoration: 'none',
                        color: 'var(--theme-text-primary)',
                        transition: 'all 0.3s ease',
                        padding: '12px',
                        borderRadius: '4px',
                        borderBottom: '1px solid var(--theme-border)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--theme-bg-secondary)';
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}
                    >
                      {item.image_url && (
                        <img
                          src={item.image_url}
                          alt={item.title}
                          style={{
                            width: '100px',
                            height: '100px',
                            objectFit: 'cover',
                            border: '1px solid var(--theme-border)',
                            flexShrink: 0,
                            borderRadius: '4px'
                          }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
                            e.target.onerror = null;
                          }}
                        />
                      )}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{
                          fontSize: '15px',
                          fontWeight: '600',
                          color: 'var(--theme-text-primary)',
                          marginBottom: '8px',
                          lineHeight: '1.4',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          {item.title}
                        </h4>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px',
                          color: 'var(--theme-text-secondary)',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          <span>{item.artist}</span>
                          <span>•</span>
                          <span>{item.views || 0} views</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Latest Reviews */}
            {reviews.length > 0 && (
              <div style={{
                background: 'var(--theme-bg-tertiary)',
                border: '1px solid var(--theme-border)',
                padding: '20px',
                borderRadius: '4px'
              }}>
                <h3 style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '18px',
                  fontWeight: '700',
                  color: 'var(--theme-text-primary)',
                  marginBottom: '20px',
                  fontFamily: 'Inter, sans-serif'
                }}>
                  <FaStar />
                  <span>Latest Reviews</span>
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}>
                  {reviews.map((item) => (
                    <Link
                      key={item.id}
                      to={`/reviews/${item.id}`}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        textDecoration: 'none',
                        color: 'var(--theme-text-primary)',
                        transition: 'all 0.3s ease',
                        padding: '12px',
                        borderRadius: '4px',
                        borderBottom: '1px solid var(--theme-border)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--theme-bg-secondary)';
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}
                    >
                      {item.image_url && (
                        <img
                          src={item.image_url}
                          alt={item.title}
                          style={{
                            width: '100px',
                            height: '100px',
                            objectFit: 'cover',
                            border: '1px solid var(--theme-border)',
                            flexShrink: 0,
                            borderRadius: '4px'
                          }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
                            e.target.onerror = null;
                          }}
                        />
                      )}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{
                          fontSize: '15px',
                          fontWeight: '600',
                          color: 'var(--theme-text-primary)',
                          marginBottom: '8px',
                          lineHeight: '1.4',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          {item.title}
                        </h4>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px',
                          color: 'var(--theme-text-secondary)',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          <span>{item.artist}</span>
                          <span>•</span>
                          <span>{parseFloat(item.rating || 0).toFixed(1)}★</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Ads Section 2 */}
            <div style={{
              background: 'var(--theme-bg-tertiary)',
              border: '2px solid var(--theme-border)',
              padding: '20px',
              borderRadius: '4px',
              textAlign: 'center'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginBottom: '12px',
                color: 'var(--theme-text-secondary)',
                fontSize: '12px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                <FaAd />
                <span>Advertisement</span>
              </div>
              <div style={{
                width: '100%',
                height: '300px',
                background: 'var(--theme-bg-secondary)',
                border: '1px dashed var(--theme-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--theme-text-secondary)',
                fontSize: '14px',
                borderRadius: '4px'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>300x300</div>
                  <div>Ad Space</div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Comments Section */}
        <div style={{
          marginTop: '60px',
          paddingTop: '40px',
          borderTop: '2px solid var(--theme-border)'
        }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            color: 'var(--theme-text-primary)',
            marginBottom: '30px',
            fontFamily: 'Inter, sans-serif',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <FaComments />
            <span>Comments ({comments.length})</span>
          </h2>

          {/* Comment Form */}
          {user ? (
            <form onSubmit={handleSubmitComment} style={{
              marginBottom: '40px',
              padding: '24px',
              background: 'var(--theme-bg-tertiary)',
              border: '2px solid var(--theme-border)',
              borderRadius: '4px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '16px'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'var(--theme-text-primary)',
                  color: 'var(--theme-bg-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '600',
                  fontSize: '16px'
                }}>
                  {user.username ? user.username.charAt(0).toUpperCase() : <FaUser />}
                </div>
                <div>
                  <div style={{
                    fontWeight: '600',
                    color: 'var(--theme-text-primary)',
                    fontSize: '16px'
                  }}>
                    {user.full_name || user.username}
                  </div>
                </div>
              </div>
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder="Write your comment..."
                style={{
                  width: '100%',
                  minHeight: '120px',
                  padding: '16px',
                  background: 'var(--theme-bg-secondary)',
                  border: '2px solid var(--theme-border)',
                  borderRadius: '4px',
                  color: 'var(--theme-text-primary)',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '16px',
                  resize: 'vertical',
                  marginBottom: '16px'
                }}
                required
              />
              <button
                type="submit"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--theme-text-primary)',
                  color: 'var(--theme-bg-primary)',
                  border: '2px solid var(--theme-text-primary)',
                  padding: '12px 24px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '16px',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.opacity = '0.9';
                }}
                onMouseLeave={(e) => {
                  e.target.style.opacity = '1';
                }}
              >
                <FaPaperPlane />
                <span>Post Comment</span>
              </button>
            </form>
          ) : (
            <div style={{
              marginBottom: '40px',
              padding: '24px',
              background: 'var(--theme-bg-tertiary)',
              border: '2px solid var(--theme-border)',
              borderRadius: '4px',
              textAlign: 'center'
            }}>
              <p style={{
                color: 'var(--theme-text-secondary)',
                marginBottom: '16px',
                fontSize: '16px'
              }}>
                Please <Link to="/login" style={{ color: 'var(--theme-text-primary)', textDecoration: 'underline' }}>login</Link> to post a comment.
              </p>
            </div>
          )}

          {/* Comments List */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          }}>
            {comments.length === 0 ? (
              <p style={{
                color: 'var(--theme-text-secondary)',
                textAlign: 'center',
                padding: '40px',
                fontStyle: 'italic'
              }}>
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((comment) => (
                <div
                  key={comment.id}
                  style={{
                    padding: '20px',
                    background: 'var(--theme-bg-tertiary)',
                    border: '1px solid var(--theme-border)',
                    borderRadius: '4px'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px'
                  }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: 'var(--theme-text-primary)',
                      color: 'var(--theme-bg-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '600',
                      fontSize: '18px',
                      flexShrink: 0
                    }}>
                      {comment.username ? comment.username.charAt(0).toUpperCase() : <FaUser />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '8px'
                      }}>
                        <span style={{
                          fontWeight: '600',
                          color: 'var(--theme-text-primary)',
                          fontSize: '16px'
                        }}>
                          {comment.full_name || comment.username || 'Anonymous'}
                        </span>
                        <span style={{
                          color: 'var(--theme-text-secondary)',
                          fontSize: '14px'
                        }}>
                          {formatCommentDate(comment.created_at)}
                        </span>
                      </div>
                      <p style={{
                        color: 'var(--theme-text-primary)',
                        lineHeight: '1.6',
                        fontSize: '16px',
                        margin: 0,
                        whiteSpace: 'pre-wrap'
                      }}>
                        {comment.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;

