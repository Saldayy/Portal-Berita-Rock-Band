import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaArrowLeft, FaPaperPlane } from 'react-icons/fa';
import styles from './ForgotPassword.module.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email) {
        setSuccess(true);
        setError('');
        // In real app, this would send reset link to email
        console.log('Password reset link sent to:', email);
      } else {
        setError('Please enter your email address');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className={styles.forgotPasswordPage}>
      <div className={`${styles.container} ${isPageLoaded ? styles.loaded : ''}`}>
        <Link to="/login" className={styles.backButton}>
          <FaArrowLeft className={styles.backIcon} />
          Back to Login
        </Link>
        <div className={styles.forgotPasswordCard}>
          <div className={styles.header}>
            <h1 className={styles.title}>Forgot Password</h1>
          </div>

          {error && (
            <div className={styles.errorMessage}>
              {error}
            </div>
          )}

          {success ? (
            <div className={styles.successContainer}>
              <div className={styles.successMessage}>
                <FaEnvelope className={styles.successIcon} />
                <h3 className={styles.successTitle}>Check Your Email</h3>
                <p className={styles.successText}>
                  We've sent a password reset link to <strong>{email}</strong>
                </p>
                <p className={styles.successSubtext}>
                  Please check your inbox and follow the instructions to reset your password.
                </p>
                <Link to="/login" className={styles.backToLoginButton}>
                  Back to Login
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  <FaEnvelope className={styles.labelIcon} />
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={styles.input}
                  placeholder="Enter your email address"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={styles.submitButton}
              >
                {loading ? (
                  'Sending...'
                ) : (
                  <>
                    <FaPaperPlane className={styles.submitIcon} />
                    Send Reset Link
                  </>
                )}
              </button>
            </form>
          )}

          <div className={styles.footer}>
            <p className={styles.footerText}>
              Remember your password?{' '}
              <Link to="/login" className={styles.link}>
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;

