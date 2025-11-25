import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaEdit, FaTag } from 'react-icons/fa';
import styles from './CommunityNew.module.css';

const CommunityNew = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [charCount, setCharCount] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (name === 'content') {
      setCharCount(value.length);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    // Validation
    if (formData.title.trim().length < 3) {
      setError('Title must be at least 3 characters long');
      return;
    }

    if (formData.content.trim().length < 10) {
      setError('Content must be at least 10 characters long');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/api/community/posts', {
        title: formData.title.trim(),
        content: formData.content.trim(),
        category: formData.category.trim() || null
      });
      navigate(`/community/${response.data.postId}`);
    } catch (error) {
      console.error('Error creating post:', error);
      setError(error.response?.data?.error || 'Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className={styles.communityNewPage}>
        <div className={styles.loginPrompt}>
          <p className={styles.loginPromptText}>You must be logged in to create a post</p>
          <button
            onClick={() => navigate('/login')}
            className={styles.loginButton}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.communityNewPage}>
      <div className={styles.container}>
        <div className={styles.formPanel}>
          <div className={styles.headerSection}>
            <h1 className={styles.formTitle}>Create New Post</h1>
            <p className={styles.formSubtitle}>Share your thoughts, questions, or experiences with the community</p>
          </div>

          {error && (
            <div className={styles.errorMessage}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.label}>
                <FaEdit className={styles.labelIcon} />
                Title <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="Enter a compelling title for your post..."
                maxLength={200}
              />
              <div className={styles.helperText}>
                {formData.title.length}/200 characters
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                <FaTag className={styles.labelIcon} />
                Category <span className={styles.optional}>(Optional)</span>
              </label>
              <div className={styles.selectWrapper}>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={styles.select}
                >
                  <option value="">Select a category...</option>
                  <option value="Discussion">Discussion</option>
                  <option value="Review">Review</option>
                  <option value="Recommendation">Recommendation</option>
                  <option value="Technical">Technical</option>
                </select>
              </div>
              <div className={styles.helperText}>
                Help others find your post by adding a category
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                <FaEdit className={styles.labelIcon} />
                Content <span className={styles.required}>*</span>
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                className={styles.textarea}
                placeholder="Write your post content here. Be clear, engaging, and respectful..."
                minLength={10}
                maxLength={5000}
              />
              <div className={styles.helperText}>
                {charCount}/5000 characters (minimum 10 characters)
              </div>
            </div>

            <div className={styles.buttonGroup}>
              <button
                type="submit"
                disabled={loading || formData.title.trim().length < 3 || formData.content.trim().length < 10}
                className={styles.submitButton}
              >
                {loading ? 'Publishing...' : 'Publish Post'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/community')}
                className={styles.cancelButton}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CommunityNew;

