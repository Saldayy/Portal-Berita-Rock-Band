import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { FaCamera, FaUser, FaEye, FaEyeSlash } from 'react-icons/fa';
import styles from './Profile.module.css';

const Profile = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    full_name: '',
    first_name: '',
    last_name: '',
    password: '',
    profile_picture: ''
  });
  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  
  // Split full_name into first_name and last_name
  useEffect(() => {
    if (user) {
      const fullName = user.full_name || '';
      const nameParts = fullName.split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';
      
      setFormData({
        username: user.username || '',
        email: user.email || '',
        full_name: user.full_name || '',
        first_name: firstName,
        last_name: lastName,
        password: '',
        profile_picture: user.profile_picture || ''
      });
    }
  }, [user]);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (!authLoading && !user) {
      navigate('/login');
    }
    
    setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
  }, [user, authLoading, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
    setPasswordError('');
    setPasswordSuccess('');
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');
    setPasswordLoading(true);

    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      
      await axios.put('/api/auth/change-password', passwordData, config);
      
      setPasswordSuccess('Password changed successfully!');
      setPasswordData({
        current_password: '',
        new_password: '',
        confirm_password: ''
      });
      
      setTimeout(() => {
        setPasswordSuccess('');
      }, 3000);
    } catch (error) {
      console.error('Error changing password:', error);
      setPasswordError(error.response?.data?.error || 'Failed to change password. Please try again.');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Combine first_name and last_name into full_name
      const fullName = `${formData.first_name} ${formData.last_name}`.trim();
      
      // Prepare data to send
      const updateData = {
        username: formData.username,
        full_name: fullName || formData.full_name
      };
      
      // Include profile picture if changed
      if (formData.profile_picture) {
        updateData.profile_picture = formData.profile_picture;
      }
      
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      
      const response = await axios.put('/api/auth/profile', updateData, config);
      const updatedUser = response.data.user;
      
      // Update user in localStorage and context
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      const updatedUserData = { ...userData, ...updatedUser };
      localStorage.setItem('user', JSON.stringify(updatedUserData));
      
      // Update form data with new values
      const updatedFullName = updatedUser.full_name || '';
      const nameParts = updatedFullName.split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';
      
      setFormData({
        ...formData,
        username: updatedUser.username,
        full_name: updatedUser.full_name,
        first_name: firstName,
        last_name: lastName,
        profile_picture: updatedUser.profile_picture || ''
      });
      
      setSuccess('Profile updated successfully!');
      
      // Reload page to update context after a short delay
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error) {
      console.error('Error updating profile:', error);
      setError(error.response?.data?.error || 'Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className={styles.profilePage}>
      <div className={styles.loadingContainer}>
        <p>Loading...</p>
      </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className={`${styles.profilePage} ${isPageLoaded ? styles.loaded : ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>Edit profile</h1>
        </div>

        <div className={styles.profilePictureSection}>
          <div className={styles.profilePictureContainer}>
            <label htmlFor="profilePictureInput" className={styles.profilePicture}>
              {(formData.profile_picture || user?.profile_picture) ? (
                <img 
                  src={formData.profile_picture || user?.profile_picture}
                  alt="Profile"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || user?.username || 'User')}&background=random&color=fff&size=128`;
                  }}
                />
              ) : (
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || user?.username || 'User')}&background=random&color=fff&size=128`}
                  alt="Profile"
                />
              )}
              <div className={styles.profilePictureOverlay}>
                <div className={styles.profilePictureOverlayText}>
                  <FaCamera />
                  <span>Change Photo</span>
                </div>
              </div>
              <input
                type="file"
                id="profilePictureInput"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    if (file.size > 5 * 1024 * 1024) {
                      setError('Image size must be less than 5MB');
                      return;
                    }
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setFormData(prev => ({
                        ...prev,
                        profile_picture: reader.result
                      }));
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </label>
          </div>
        </div>

        <div className={styles.formPanel}>
          {error && (
            <div className={styles.errorMessage}>
              {error}
            </div>
          )}

          {success && (
            <div className={styles.successMessage}>
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>First Name</label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Enter first name"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Last Name</label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Enter last name"
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                disabled
                className={`${styles.input} ${styles.inputDisabled}`}
                placeholder="Enter your email"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Current Password</label>
              <div className={styles.passwordInputWrapper}>
                <input
                  type={showCurrentPassword ? 'text' : 'password'}
                  value="••••••••"
                  disabled
                  className={`${styles.input} ${styles.inputDisabled}`}
                  placeholder="Current password"
                />
                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              <p className={styles.passwordHint}>Password is encrypted and cannot be displayed</p>
            </div>

            <div className={styles.buttonGroup}>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className={styles.cancelButton}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className={styles.saveButton}
              >
                {loading ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>

          <div className={styles.passwordSection}>
            <h2 className={styles.sectionTitle}>Change Password</h2>
            
            {passwordError && (
              <div className={styles.errorMessage}>
                {passwordError}
              </div>
            )}

            {passwordSuccess && (
              <div className={styles.successMessage}>
                {passwordSuccess}
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Current Password</label>
                <div className={styles.passwordInputWrapper}>
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    name="current_password"
                    value={passwordData.current_password}
                    onChange={handlePasswordChange}
                    className={styles.input}
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  >
                    {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>New Password</label>
                <div className={styles.passwordInputWrapper}>
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    name="new_password"
                    value={passwordData.new_password}
                    onChange={handlePasswordChange}
                    className={styles.input}
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Confirm New Password</label>
                <div className={styles.passwordInputWrapper}>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirm_password"
                    value={passwordData.confirm_password}
                    onChange={handlePasswordChange}
                    className={styles.input}
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className={styles.buttonGroup}>
                <button
                  type="submit"
                  disabled={passwordLoading}
                  className={styles.saveButton}
                >
                  {passwordLoading ? 'Changing...' : 'Change Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

