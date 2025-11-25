import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaHeart, FaEye, FaPaperPlane, FaUser } from 'react-icons/fa';

const CommunityPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await axios.get(`/api/community/posts/${id}`);
        setPost(response.data);
        setComments(response.data.comments || []);
      } catch (error) {
        console.error('Error fetching post:', error);
        if (error.response?.status === 404) {
          setPost(null);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (!commentContent.trim()) return;

    try {
      const response = await axios.post(`/api/community/posts/${id}/comments`, {
        content: commentContent
      });
      setComments([...comments, {
        id: response.data.commentId,
        content: commentContent,
        username: user.username,
        full_name: user.full_name,
        created_at: new Date().toISOString()
      }]);
      setCommentContent('');
    } catch (error) {
      console.error('Error posting comment:', error);
      alert('Gagal mengirim komentar');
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
    return date.toLocaleDateString('id-ID', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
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
        fontFamily: 'Inter, sans-serif',
        paddingTop: '120px'
      }}>
        <p style={{ fontSize: '18px' }}>Memuat post...</p>
      </div>
    );
  }

  if (!post) {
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
        gap: '20px',
        paddingTop: '120px'
      }}>
        <p style={{ fontSize: '20px' }}>Post tidak ditemukan</p>
        <button
          onClick={() => navigate('/community')}
          style={{
            color: 'var(--theme-text-primary)',
            padding: '10px 20px',
            border: '2px solid var(--theme-border)',
            background: 'transparent',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontFamily: 'Inter, sans-serif'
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
          Kembali ke Community
        </button>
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
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 40px' }}>
        <article style={{
          background: 'var(--theme-bg-tertiary)',
          border: '1px solid var(--theme-border)',
          borderRadius: '8px',
          padding: '40px',
          marginBottom: '30px'
        }}>
          <div style={{ marginBottom: '20px' }}>
            {post.category && (
              <span style={{
                background: '#dc2626',
                color: '#ffffff',
                padding: '6px 16px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                display: 'inline-block'
              }}>
                {post.category}
              </span>
            )}
          </div>
          
          <h1 style={{
            fontSize: '36px',
            fontWeight: '700',
            color: 'var(--theme-text-primary)',
            marginBottom: '20px',
            lineHeight: '1.3',
            fontFamily: 'Inter, sans-serif'
          }}>
            {post.title}
          </h1>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            color: 'var(--theme-text-secondary)',
            marginBottom: '30px',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
            flexWrap: 'wrap'
          }}>
            <span>Oleh: {post.username || post.full_name || 'Anonymous'}</span>
            <span>•</span>
            <span>{new Date(post.created_at).toLocaleDateString('id-ID', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FaEye />
              <span>{post.views || 0} views</span>
            </span>
          </div>

          <div style={{
            color: 'var(--theme-text-primary)',
            lineHeight: '1.8',
            fontSize: '18px',
            fontFamily: 'Inter, sans-serif',
            whiteSpace: 'pre-line',
            marginBottom: '30px'
          }}>
            {post.content}
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            paddingTop: '20px',
            borderTop: '1px solid var(--theme-border)'
          }}>
            <button style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              color: 'var(--theme-text-secondary)',
              cursor: 'pointer',
              fontSize: '16px',
              fontFamily: 'Inter, sans-serif',
              transition: 'all 0.3s ease',
              padding: '8px 12px',
              borderRadius: '4px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#dc2626';
              e.currentTarget.style.background = 'var(--theme-bg-secondary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--theme-text-secondary)';
              e.currentTarget.style.background = 'transparent';
            }}
            >
              <FaHeart />
              <span>{post.likes || 0}</span>
            </button>
          </div>
        </article>

        {/* Comments Section */}
        <div style={{
          background: 'var(--theme-bg-tertiary)',
          border: '1px solid var(--theme-border)',
          borderRadius: '8px',
          padding: '40px'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: '700',
            color: 'var(--theme-text-primary)',
            marginBottom: '30px',
            fontFamily: 'Inter, sans-serif'
          }}>
            Komentar ({comments.length})
          </h2>

          {user ? (
            <form onSubmit={handleSubmitComment} style={{ marginBottom: '30px' }}>
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder="Tulis komentar..."
                style={{
                  width: '100%',
                  background: 'var(--theme-bg-secondary)',
                  color: 'var(--theme-text-primary)',
                  padding: '16px',
                  borderRadius: '8px',
                  border: '1px solid var(--theme-border)',
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontFamily: 'Inter, sans-serif',
                  resize: 'vertical',
                  minHeight: '120px',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#dc2626';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--theme-border)';
                }}
                rows="4"
              />
              <button
                type="submit"
                style={{
                  background: '#dc2626',
                  color: '#ffffff',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#b91c1c';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#dc2626';
                }}
              >
                <FaPaperPlane />
                <span>Kirim Komentar</span>
              </button>
            </form>
          ) : (
            <div style={{
              background: 'var(--theme-bg-secondary)',
              border: '1px solid var(--theme-border)',
              borderRadius: '8px',
              padding: '30px',
              marginBottom: '30px',
              textAlign: 'center'
            }}>
              <p style={{
                color: 'var(--theme-text-secondary)',
                marginBottom: '20px',
                fontSize: '16px',
                fontFamily: 'Inter, sans-serif'
              }}>
                Login untuk menulis komentar
              </p>
              <button
                onClick={() => navigate('/login')}
                style={{
                  background: '#dc2626',
                  color: '#ffffff',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#b91c1c';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#dc2626';
                }}
              >
                Login
              </button>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {comments.map((comment) => (
              <div
                key={comment.id}
                style={{
                  background: 'var(--theme-bg-secondary)',
                  border: '1px solid var(--theme-border)',
                  borderRadius: '8px',
                  padding: '20px'
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '12px'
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
                    fontSize: '14px',
                    fontFamily: 'Inter, sans-serif',
                    flexShrink: 0
                  }}>
                    {getUserInitials(comment.full_name || comment.username)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      flexWrap: 'wrap',
                      gap: '8px'
                    }}>
                      <div>
                        <strong style={{
                          color: 'var(--theme-text-primary)',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          {comment.full_name || comment.username || 'Anonymous'}
                        </strong>
                        {comment.username && (
                          <span style={{
                            marginLeft: '6px',
                            color: 'var(--theme-text-secondary)',
                            fontSize: '13px'
                          }}>
                            @{comment.username}
                          </span>
                        )}
                      </div>
                      <span style={{
                        color: 'var(--theme-text-secondary)',
                        fontSize: '12px',
                        fontFamily: 'Inter, sans-serif'
                      }}>
                        {formatCommentDate(comment.created_at)}
                      </span>
                    </div>
                  </div>
                </div>
                <p style={{
                  color: 'var(--theme-text-primary)',
                  lineHeight: '1.6',
                  margin: 0,
                  fontFamily: 'Inter, sans-serif',
                  whiteSpace: 'pre-line'
                }}>
                  {comment.content}
                </p>
              </div>
            ))}
          </div>

          {comments.length === 0 && (
            <p style={{
              color: 'var(--theme-text-secondary)',
              textAlign: 'center',
              padding: '40px 0',
              fontSize: '16px',
              fontFamily: 'Inter, sans-serif'
            }}>
              Belum ada komentar. Jadilah yang pertama!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityPost;
