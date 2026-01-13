import styles from './Footer.module.css';

/**
 * Footer component with navigation links and branding
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          {/* Logo */}
          <div className={styles.logoSection}>
            <a href="/" className={styles.logo} aria-label="Dreamshare homepage">
              DREAMSHARE
            </a>
          </div>
          
          {/* Company Links */}
          <nav className={styles.linkSection} aria-label="Company links">
            <h4 className={styles.linkTitle}>Company</h4>
            <ul className={styles.linkList}>
              <li><a href="/about">About</a></li>
              <li><a href="/contacts">Contacts</a></li>
              <li><a href="/press">Press</a></li>
              <li><a href="/blog">Blog</a></li>
            </ul>
          </nav>
          
          {/* Partners Links */}
          <nav className={styles.linkSection} aria-label="Partner links">
            <h4 className={styles.linkTitle}>Partners</h4>
            <ul className={styles.linkList}>
              <li><a href="/support">Support</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/guide">How to use</a></li>
              <li><a href="/terms">Terms</a></li>
            </ul>
          </nav>
        </div>
        
        {/* Design Credit */}
        <div className={styles.credit}>
          <p>
            Design by <a href="https://hopenyambura.co.ke/" target="_blank" rel="noopener noreferrer">Hope Nyambura</a>
          </p>
          <p>© {currentYear} Dreamshare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
