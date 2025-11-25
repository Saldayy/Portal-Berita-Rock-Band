import { useEffect, useState } from 'react';
import styles from './PrivacyPolicy.module.css';

const PrivacyPolicy = () => {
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
    <div className={`${styles.privacyPage} ${isPageLoaded ? styles.loaded : ''}`}>
      <div className={styles.container}>
        <div className={styles.titleSection}>
          <div className={styles.titleBox}>
            <h1 className={styles.mainTitle}>PRIVACY POLICY</h1>
          </div>
          <div className={styles.subtitleBox}>
            <h2 className={styles.subTitle}>DATA PRIVACY NOTICE</h2>
          </div>
        </div>

        <div className={styles.content}>
          <section className={styles.section}>
            <p className={styles.introText}>
              Welcome to <strong>VORTEXA</strong>, your ultimate destination for rock culture and music news. 
              We are committed to protecting your privacy and ensuring the security of your personal information. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, 
              participate in our community, or use any of our services related to rock music news, reviews, tours, 
              and community discussions. Our Data Protection Lead can be contacted at{' '}
              <a href="mailto:muhammadsaldy03@gmail.com" className={styles.link}>muhammadsaldy03@gmail.com</a>. 
              We have produced this privacy notice in order to keep you informed of how we handle your personal data. 
              All handling of your personal data is done in compliance with the General Data Protection Regulation (EU) 2016/679 
              ("Data Protection Legislation") and The California Consumer Privacy Act (CCPA) A.B. 375. The terms "Personal Data", 
              "Special Categories of Personal Data", "Personal Data Breach", "Data Protection Officer", "Data Controller", 
              "Data Processor", "Data Subject" and "process" (in the context of usage of Personal Data) shall have the meanings 
              given to them in the Data Protection Legislation. "Data Protection Lead" is the title given to the member of staff 
              leading our data protection compliance programme in lieu of a requirement for a Data Protection Officer.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>What are your rights?</h3>
            <p className={styles.sectionText}>
              When reading this notice, it might be helpful to understand that your rights arising under Data Protection Legislation include:
            </p>
            <ul className={styles.list}>
              <li>The right to be informed of how your Personal Data is used (through this notice);</li>
              <li>The right to access any personal data held about you;</li>
              <li>The right to rectify any inaccurate or incomplete personal data held about you;</li>
              <li>The right to erasure where it cannot be justified that the information held satisfies any of the criteria outlined in this policy;</li>
              <li>The right to prevent processing for direct marketing purposes, scientific/historical research or in any such way that is likely to cause substantial damage to you or another, including through profile building; and</li>
              <li>The right to object to processing that results in decisions being made about you by automated processes and prevent those decisions being enacted.</li>
            </ul>
            <p className={styles.sectionText}>
              You can exercise your right to access personal data held about you by emailing <a href="mailto:muhammadsaldy03@gmail.com" className={styles.link}>muhammadsaldy03@gmail.com</a> with the subject line: "Subject Access Request". 
              When you submit a 'subject access request', you will need to provide confirmation of your identity by contacting us using the email address associated with your profile. 
              This is provided free of charge and our response will be made within thirty (30) days unless our Data Protection Lead deems your request as being excessive or unfounded. 
              If this is the case, we will inform you of our reasonable administration costs in advance and/or any associated delays, giving you the opportunity to choose whether you would like to pursue your request.
            </p>
            <p className={styles.sectionText}>
              California residents are entitled to ask for a notice identifying the categories of Personal Information that we share with our affiliates and/or third parties for marketing purposes, 
              and providing contact information for such affiliates and/or third parties. If you are a California resident and would like a copy of this notice, please submit a written request to <a href="mailto:muhammadsaldy03@gmail.com" className={styles.link}>muhammadsaldy03@gmail.com</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>What data do we collect?</h3>
            <p className={styles.sectionText}>
              We collect information that you provide to us directly, such as when you:
            </p>
            <ul className={styles.list}>
              <li>Create an account or register for our services</li>
              <li>Subscribe to our newsletter for rock music news and updates</li>
              <li>Contact us for support or inquiries</li>
              <li>Participate in our community discussions, post content, or interact with other rock fans</li>
              <li>Browse our rock news, music reviews, tour information, or Top 100 Rock songs</li>
              <li>Participate in surveys, contests, or promotions related to rock music</li>
            </ul>
            <p className={styles.sectionText}>
              The types of personal data we may collect include:
            </p>
            <ul className={styles.list}>
              <li><strong>Identity Data:</strong> Name, username, date of birth</li>
              <li><strong>Contact Data:</strong> Email address, phone number</li>
              <li><strong>Technical Data:</strong> IP address, browser type, device information, cookies</li>
              <li><strong>Usage Data:</strong> Information about how you use our website and services</li>
              <li><strong>Marketing and Communications Data:</strong> Your preferences for receiving marketing communications</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>How do we use your data?</h3>
            <p className={styles.sectionText}>
              We use your personal data for the following purposes:
            </p>
            <ul className={styles.list}>
              <li>To manage your account and provide support for inquiries</li>
              <li>To deliver rock music news, reviews, tour information, and community content tailored to your interests</li>
              <li>To send you marketing communications about rock events and special offers (with your consent where required)</li>
              <li>To facilitate community interactions, discussions, and content sharing among rock fans</li>
              <li>To improve our website and services based on your usage and feedback</li>
              <li>To detect and prevent fraud, abuse, and unauthorized access</li>
              <li>To comply with legal obligations and protect our rights and interests</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Cookies</h3>
            <p className={styles.sectionText}>
              Our website uses cookies to distinguish you from other users of our website. This helps us to provide you with a good experience 
              when you browse our site, for example by storing your preferences and maintaining your session. They also help us to improve the site. 
              Please note that information gathered by the cookies on our site is anonymous and cannot be used to identify you personally.
            </p>
            <p className={styles.sectionText}>
              You can block cookies by activating settings on the website browser that you are using. However, if you use the settings to block all cookies 
              (including essential cookies) you may not be able to fully access all areas of our website.
            </p>
            <p className={styles.sectionText}>
              To find out more about cookies, including how to see what cookies have been set and how to manage and delete them, visit{' '}
              <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className={styles.link}>www.allaboutcookies.org</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>What profiling or automated decision making does VORTEXA perform?</h3>
            <p className={styles.sectionText}>
              VORTEXA does not perform any profiling or automated decision making based on your personal data.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>How long will your personal data be kept?</h3>
            <p className={styles.sectionText}>
              VORTEXA holds different categories of personal data for different periods of time. Wherever possible, we will endeavour to minimise 
              the amount of personal data that we hold and the length of time for which it is held.
            </p>
            <ul className={styles.list}>
              <li>If we process your data on the basis of 'legitimate interests', we will retain your data for as long as the purpose for which it is processed remains active. 
              We review the status of our legitimate interests every twelve (12) months and will update this notice whenever we determine that either a legitimate interest 
              no longer exists or that a new one has been found.</li>
              <li>All categories of personal data that are held by us because they are essential for the performance of a contract, will be held for a period of two (2) years, 
              as determined by statute of limitations for the purposes of exercising or defending legal claims.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Who else will receive your personal data?</h3>
            <p className={styles.sectionText}>
              VORTEXA passes your data to the third parties listed in the section 'Third Party Interests' below.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Where does your data go?</h3>
            <p className={styles.sectionText}>
              Personal data we collect from you may be transferred to and stored at a destination outside of your country. 
              Details are included in the section 'Third Party Interests' below.
            </p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Third Party Interests</h3>
            
            <h4 className={styles.subSectionTitle}>Data Controllers</h4>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name/Category of Third Party Controller</th>
                    <th>What processing are we performing for them?</th>
                    <th>If applicable - who is their representative within the EU?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Community Services</td>
                    <td>We provide rock music news and content, community platform for rock fans, and support services.</td>
                    <td>N/A</td>
                  </tr>
                  <tr>
                    <td>Regulatory authorities</td>
                    <td>We are joint Controller with these authorities who require reporting of processing in some situations, such as compliance with data protection regulations.</td>
                    <td>N/A</td>
                  </tr>
                  <tr>
                    <td>Concert and Tour Information Partners</td>
                    <td>We may share information with concert venues and tour organizers when you express interest in rock events or tours featured on our platform. We will always keep you informed at the point where your data is being shared with another company.</td>
                    <td>N/A</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className={styles.subSectionTitle}>Our Data Processors</h4>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name/Category of Third Party Processor</th>
                    <th>Purposes for carrying out processing</th>
                    <th>If applicable – where does data leaving the EEA go and what safeguards are in place?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Web hosting providers</td>
                    <td>Website hosting, including the storage of data forming the website content and processing your Technical Data (and Profile Data, where applicable) in order to provide you with access to our websites.</td>
                    <td>In the interests of providing a quality service, we use providers located in the United States. These providers are bound by the contractual provisions of the EU Commission's model clauses.</td>
                  </tr>
                  <tr>
                    <td>Internal technology providers</td>
                    <td>Software providers, whose services we use in order to manage our business with you. Telephony providers. Office software providers, such as email clients.</td>
                    <td>In the interests of providing a quality service, we use providers located in the United States. These providers are bound by the contractual provisions of the EU Commission's model clauses.</td>
                  </tr>
                  <tr>
                    <td>Marketing technology providers</td>
                    <td>Providers who enable us to send you our marketing emails and push targeted web advertising.</td>
                    <td>In the interests of providing a quality service, we use providers located in the United States. These providers are bound by the contractual provisions of the EU Commission's model clauses.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Who can you complain to?</h3>
            <p className={styles.sectionText}>
              In addition to sending us your complaints directly to <a href="mailto:muhammadsaldy03@gmail.com" className={styles.link}>muhammadsaldy03@gmail.com</a>, you can send complaints to any relevant supervisory authority. 
              If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at{' '}
              <a href="mailto:muhammadsaldy03@gmail.com" className={styles.link}>muhammadsaldy03@gmail.com</a> or through our Contact page. 
              In relation to GDPR compliance, if you are located in the European Economic Area (EEA), you can find the appropriate supervisory authority at{' '}
              <a href="https://edpb.europa.eu/about-edpb/about-edpb/members_en" target="_blank" rel="noopener noreferrer" className={styles.link}>https://edpb.europa.eu/about-edpb/about-edpb/members_en</a>. 
              If you believe that we have failed in our compliance with data protection legislation, complaints to the UK Information Commissioner's Office can be made by visiting{' '}
              <a href="https://ico.org.uk/concerns/" target="_blank" rel="noopener noreferrer" className={styles.link}>https://ico.org.uk/concerns/</a>. 
              In relation to CCPA, California residents can file a complaint with the State of California Department of Justice Attorney Generals Office by visiting{' '}
              <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener noreferrer" className={styles.link}>https://oag.ca.gov/privacy/ccpa</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
