import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import styles from './FAQ.module.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  const faqs = [
    {
      question: 'What is VORTEXA?',
      answer: 'VORTEXA is your ultimate destination for rock culture. We provide the latest rock news, music reviews, exclusive features, tour information, and a vibrant community for rock fans worldwide.'
    },
    {
      question: 'How do I create an account?',
      answer: 'You can create an account by clicking the "Sign Up" button in the top right corner of the page. Fill in your username, email, full name, and password to get started.'
    },
    {
      question: 'How do I reset my password?',
      answer: 'If you forgot your password, click on "Forgot Password?" on the login page. Enter your email address and we\'ll send you a link to reset your password.'
    },
    {
      question: 'How can I submit news or content?',
      answer: 'Currently, content is curated by our editorial team. However, you can share your thoughts and engage with the community through our Community section where you can create posts and discussions.'
    },
    {
      question: 'How do I contact VORTEXA?',
      answer: 'You can reach us through our Contact page, where you\'ll find our email address, phone number, and physical address. We typically respond within 24-48 hours.'
    },
    {
      question: 'Is VORTEXA free to use?',
      answer: 'Yes! VORTEXA is completely free to use. You can browse all news, reviews, features, tours, and community content without any subscription fees.'
    },
    {
      question: 'How do I report inappropriate content?',
      answer: 'If you encounter any inappropriate content, please contact us immediately through our Contact page with details about the content and we will review it promptly.'
    },
    {
      question: 'Can I contribute articles or reviews?',
      answer: 'We welcome contributions from passionate rock fans! Please contact us through our Contact page with your writing samples and we\'ll review your submission.'
    },
    {
      question: 'How often is content updated?',
      answer: 'We update our content regularly with the latest rock news, reviews, and features. New content is typically published daily, so check back often for fresh updates!'
    },
    {
      question: 'Do you have a mobile app?',
      answer: 'Currently, VORTEXA is available as a web application that is fully responsive and works great on mobile devices. We are working on native mobile apps for iOS and Android.'
    }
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

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={`${styles.faqPage} ${isPageLoaded ? styles.loaded : ''}`}>
      <div className={styles.container}>
        <div className={styles.titleSection}>
          <div className={styles.titleBox}>
            <h1 className={styles.mainTitle}>FAQ</h1>
          </div>
          <div className={styles.subtitleBox}>
            <h2 className={styles.subTitle}>FREQUENTLY ASKED QUESTIONS</h2>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`${styles.faqItem} ${openIndex === index ? styles.open : ''}`}
            >
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span className={styles.questionText}>{faq.question}</span>
                {openIndex === index ? (
                  <FaChevronUp className={styles.chevronIcon} />
                ) : (
                  <FaChevronDown className={styles.chevronIcon} />
                )}
              </button>
              {openIndex === index && (
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
          </div>

          <div className={styles.contactSection}>
            <p className={styles.contactText}>
              Still have questions?{' '}
              <Link to="/contact" className={styles.contactLink}>
                Contact us
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

