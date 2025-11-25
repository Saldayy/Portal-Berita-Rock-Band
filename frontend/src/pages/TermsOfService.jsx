import { useEffect, useState } from 'react';
import styles from './TermsOfService.module.css';

const TermsOfService = () => {
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
  }, []);

  return (
    <div className={`${styles.termsPage} ${isPageLoaded ? styles.loaded : ''}`}>
      <div className={styles.container}>
        <div className={styles.titleSection}>
          <div className={styles.titleBox}>
            <h1 className={styles.mainTitle}>TERMS OF SERVICE</h1>
          </div>
          <div className={styles.subtitleBox}>
            <h2 className={styles.subTitle}>LEGAL AGREEMENT</h2>
          </div>
        </div>

        <div className={styles.content}>
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>1. Acceptance of Terms</h3>
            <p className={styles.sectionText}>
              By accessing and using VORTEXA, you accept and agree to be bound by the terms and provision 
              of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>2. Use License</h3>
            <p className={styles.sectionText}>
              Permission is granted to temporarily access the materials on VORTEXA's website for personal, 
              non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, 
              and under this license you may not:
            </p>
            <ul className={styles.list}>
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to reverse engineer any software contained on VORTEXA's website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>3. User Accounts</h3>
            <p className={styles.sectionText}>
              When you create an account with us, you must provide information that is accurate, complete, 
              and current at all times. You are responsible for safeguarding the password and for all activities 
              that occur under your account.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>4. User Content</h3>
            <p className={styles.sectionText}>
              Our service allows you to post, link, store, share and otherwise make available certain 
              information, text, graphics, or other material. You are responsible for the content that you 
              post to the service, including its legality, reliability, and appropriateness.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>5. Prohibited Uses</h3>
            <p className={styles.sectionText}>
              You may not use our service:
            </p>
            <ul className={styles.list}>
              <li>In any way that violates any applicable national or international law or regulation</li>
              <li>To transmit, or procure the sending of, any advertising or promotional material</li>
              <li>To impersonate or attempt to impersonate the company, a company employee, another user, 
              or any other person or entity</li>
              <li>In any way that infringes upon the rights of others, or in any way is illegal, threatening, 
              fraudulent, or harmful</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>6. Intellectual Property</h3>
            <p className={styles.sectionText}>
              The service and its original content, features and functionality are and will remain the exclusive 
              property of VORTEXA and its licensors. The service is protected by copyright, trademark, and other 
              laws. Our trademarks may not be used in connection with any product or service without our prior 
              written consent.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>7. Termination</h3>
            <p className={styles.sectionText}>
              We may terminate or suspend your account and bar access to the service immediately, without prior 
              notice or liability, under our sole discretion, for any reason whatsoever and without limitation, 
              including but not limited to a breach of the Terms.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>8. Disclaimer</h3>
            <p className={styles.sectionText}>
              The information on this website is provided on an "as is" basis. To the fullest extent permitted 
              by law, VORTEXA excludes all representations, warranties, conditions and terms relating to our 
              website and the use of this website.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>9. Limitation of Liability</h3>
            <p className={styles.sectionText}>
              In no event shall VORTEXA, nor its directors, employees, partners, agents, suppliers, or affiliates, 
              be liable for any indirect, incidental, special, consequential, or punitive damages, including 
              without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting 
              from your use of the service.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>10. Governing Law</h3>
            <p className={styles.sectionText}>
              These Terms shall be interpreted and governed by the laws of the jurisdiction in which VORTEXA 
              operates, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>11. Contact Information</h3>
            <p className={styles.sectionText}>
              If you have any questions about these Terms of Service, please contact us at{' '}
              <a href="mailto:muhammadsaldy03@gmail.com" className={styles.link}>muhammadsaldy03@gmail.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;

