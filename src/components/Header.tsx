'use client';

import { useState } from 'react';
import Button from './Button';
import styles from './Header.module.css';

/**
 * Responsive navigation header component
 */
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <div className="container">
          <div className={styles.navContent}>
            {/* Logo */}
            <a href="/" className={styles.logo} aria-label="Dreamshare homepage">
              DREAMSHARE
            </a>
            
            {/* Desktop Navigation */}
            <div className={styles.navActions}>
              <Button variant="outline" className={styles.loginBtn}>
                Log in
              </Button>
              <Button variant="primary">
                Sign up
              </Button>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className={styles.mobileMenuBtn}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className={styles.hamburger} />
            </button>
          </div>
          
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className={styles.mobileMenu}>
              <Button variant="outline" className={styles.mobileBtn}>
                Log in
              </Button>
              <Button variant="primary" className={styles.mobileBtn}>
                Sign up
              </Button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
