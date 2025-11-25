import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaEye, FaMicrophone, FaVideo, FaUser, FaFilm, FaGuitar, FaCog, FaNewspaper, FaStar, FaAd, FaComments, FaPaperPlane } from 'react-icons/fa';

const FeatureDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [feature, setFeature] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedFeatures, setRelatedFeatures] = useState([]);
  const [latestNews, setLatestNews] = useState([]);
  const [latestReviews, setLatestReviews] = useState([]);
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/features/${id}`);
        const featureData = response.data;
        setFeature(featureData);
        setComments(featureData?.comments || []);

        const [featuresRes, newsRes, reviewsRes] = await Promise.all([
          axios.get('/api/features'),
          axios.get('/api/news'),
          axios.get('/api/reviews')
        ]);

        // Get related features by type
        const relatedFeaturesData = (featuresRes.data || [])
          .filter(item => item.id !== parseInt(id) && item.type === featureData?.type)
          .slice(0, 3);
        setRelatedFeatures(relatedFeaturesData);

        // Get latest news
        const latestNewsData = (newsRes.data || [])
          .sort((a, b) => new Date(b.created_at || b.date) - new Date(a.created_at || a.date))
          .slice(0, 3);
        setLatestNews(latestNewsData);

        // Get latest reviews
        const latestReviewsData = (reviewsRes.data || [])
          .sort((a, b) => new Date(b.created_at || b.date) - new Date(a.created_at || a.date))
          .slice(0, 3);
        setLatestReviews(latestReviewsData);
      } catch (error) {
        console.error('Error fetching data:', error);
        if (error.response?.status === 404) {
          setFeature(null);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Interview':
        return <FaMicrophone />;
      case 'Behind the Scenes':
        return <FaVideo />;
      case 'Documentary':
        return <FaFilm />;
      case 'Artist Spotlight':
      case 'Profile':
        return <FaUser />;
      case 'Gear Review':
        return <FaGuitar />;
      case 'Technical':
        return <FaCog />;
      default:
        return <FaVideo />;
    }
  };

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

  const formatShortDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatCommentDate = (dateString) => {
    if (!dateString) return 'Just now';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getUserInitials = (name) => {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (!commentContent.trim()) return;

    try {
      setSubmitting(true);
      const response = await axios.post(`/api/features/${id}/comments`, {
        content: commentContent.trim()
      });

      const newComment = {
        id: response.data.commentId,
        content: commentContent.trim(),
        username: user.username,
        full_name: user.full_name,
        created_at: new Date().toISOString()
      };

      setComments([...comments, newComment]);
      setCommentContent('');
    } catch (error) {
      console.error('Error posting comment:', error);
      alert('Failed to post comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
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
        <p>Loading feature...</p>
      </div>
    );
  }

  if (!feature) {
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
        <p style={{ fontSize: '20px' }}>Feature not found</p>
        <Link 
          to="/features" 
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
          Back to Features
        </Link>
      </div>
    );
  }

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
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: '2px solid var(--theme-border)'
                }}>
                  {getTypeIcon(feature.type)}
                  <span>{feature.type}</span>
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
                {feature.title}
              </h1>
              
              <div style={{
                fontSize: '24px',
                fontWeight: '500',
                color: 'var(--theme-text-secondary)',
                marginBottom: '24px',
                fontFamily: 'Inter, sans-serif'
              }}>
                {feature.artist}
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: 'var(--theme-text-secondary)',
                marginBottom: '40px',
                fontSize: '14px',
                fontFamily: 'Inter, sans-serif'
              }}>
                <span>By {feature.author || 'Unknown'}</span>
                <span>•</span>
                <span>{formatDate(feature.date || feature.created_at)}</span>
                <span>•</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FaEye />
                  <span>{feature.views || 0} views</span>
                </span>
              </div>

              {feature.image_url && (
                <div style={{ marginBottom: '40px' }}>
                  <img
                    src={feature.image_url}
                    alt={feature.title}
                    style={{
                      width: '100%',
                      height: '500px',
                      objectFit: 'cover',
                      border: '2px solid var(--theme-border)'
                    }}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
                      e.target.onerror = null;
                    }}
                  />
                </div>
              )}

              {feature.excerpt && (
                <div style={{
                  fontSize: '20px',
                  fontWeight: '500',
                  color: 'var(--theme-text-primary)',
                  lineHeight: '1.6',
                  marginBottom: '40px',
                  padding: '24px',
                  background: 'var(--theme-bg-tertiary)',
                  borderLeft: '4px solid var(--theme-text-primary)',
                  fontStyle: 'italic'
                }}>
                  {feature.excerpt}
                </div>
              )}

              <div style={{
                color: 'var(--theme-text-primary)',
                lineHeight: '1.8',
                fontSize: '18px',
                fontFamily: 'Inter, sans-serif',
                whiteSpace: 'pre-line'
              }}>
                {feature.content ? (
                  <div>
                    {feature.content.split('\n').map((paragraph, index) => (
                      <p key={index} style={{ marginBottom: '20px' }}>{paragraph}</p>
                    ))}
                  </div>
                ) : (
                  <p style={{ fontStyle: 'italic', color: 'var(--theme-text-secondary)' }}>No content available.</p>
                )}
              </div>

              {/* Comments Section */}
              <section style={{ marginTop: '60px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                  <FaComments />
                  <h2 style={{ fontSize: '24px', margin: 0 }}>Comments</h2>
                  <span style={{ color: 'var(--theme-text-secondary)' }}>({comments.length})</span>
                </div>

                {user ? (
                  <form onSubmit={handleSubmitComment} style={{ marginBottom: '30px' }}>
                    <textarea
                      value={commentContent}
                      onChange={(e) => setCommentContent(e.target.value)}
                      placeholder="Share your thoughts about this feature..."
                      style={{
                        width: '100%',
                        minHeight: '120px',
                        padding: '16px',
                        border: '1px solid var(--theme-border)',
                        borderRadius: '6px',
                        background: 'var(--theme-bg-tertiary)',
                        color: 'var(--theme-text-primary)',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '15px',
                        marginBottom: '12px',
                        resize: 'vertical'
                      }}
                    />
                    <button
                      type="submit"
                      disabled={submitting || !commentContent.trim()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'var(--theme-text-primary)',
                        color: 'var(--theme-bg-primary)',
                        border: 'none',
                        padding: '12px 24px',
                        cursor: submitting ? 'not-allowed' : 'pointer',
                        opacity: submitting || !commentContent.trim() ? 0.7 : 1,
                        borderRadius: '4px',
                        fontWeight: '600',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <FaPaperPlane />
                      {submitting ? 'Posting...' : 'Post Comment'}
                    </button>
                  </form>
                ) : (
                  <div style={{
                    border: '1px solid var(--theme-border)',
                    padding: '20px',
                    borderRadius: '6px',
                    background: 'var(--theme-bg-tertiary)',
                    marginBottom: '30px'
                  }}>
                    <p style={{ margin: 0, color: 'var(--theme-text-secondary)' }}>
                      You need to{' '}
                      <span
                        style={{ color: 'var(--theme-accent, var(--theme-text-primary))', cursor: 'pointer', textDecoration: 'underline' }}
                        onClick={() => navigate('/login')}
                      >
                        log in
                      </span>{' '}
                      to post a comment.
                    </p>
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {comments.length === 0 ? (
                    <p style={{ color: 'var(--theme-text-secondary)', fontStyle: 'italic' }}>
                      No comments yet. Be the first to share your thoughts!
                    </p>
                  ) : (
                    comments.map((comment) => (
                      <div
                        key={comment.id}
                        style={{
                          border: '1px solid var(--theme-border)',
                          borderRadius: '6px',
                          padding: '16px',
                          background: 'var(--theme-bg-tertiary)'
                        }}
                      >
                        <div style={{ display: 'flex', gap: '12px' }}>
                          <div style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '50%',
                            background: 'var(--theme-bg-secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: '700',
                            color: 'var(--theme-text-primary)',
                            flexShrink: 0
                          }}>
                            {getUserInitials(comment.full_name || comment.username)}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                              <div>
                                <strong>{comment.full_name || comment.username || 'User'}</strong>
                                {comment.username && (
                                  <span style={{ marginLeft: '6px', color: 'var(--theme-text-secondary)', fontSize: '13px' }}>
                                    @{comment.username}
                                  </span>
                                )}
                              </div>
                              <span style={{ color: 'var(--theme-text-secondary)', fontSize: '12px' }}>
                                {formatCommentDate(comment.created_at)}
                              </span>
                            </div>
                            <p style={{ marginTop: '10px', marginBottom: 0, lineHeight: 1.6 }}>
                              {comment.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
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

            {/* Related Features */}
            {relatedFeatures.length > 0 && (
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
                  <span>Related Features</span>
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}>
                  {relatedFeatures.map((item) => (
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

            {/* Latest News */}
            {latestNews.length > 0 && (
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
                  <span>Latest News</span>
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}>
                  {latestNews.map((item) => (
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
                          <span>{formatShortDate(item.created_at || item.date)}</span>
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
            {latestReviews.length > 0 && (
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
                  {latestReviews.map((item) => (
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
      </div>
    </div>
  );
};

export default FeatureDetail;
