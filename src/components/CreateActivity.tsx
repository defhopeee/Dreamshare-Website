'use client';

import { useState } from 'react';
import Button from './Button';
import styles from './CreateActivity.module.css';

/**
 * Create your holiday activity section
 */
export default function CreateActivity() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // This would normally trigger a search or navigation
  };
  
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.content}>
          <h2 className={styles.title}>
            Create your holiday activity
          </h2>
          <p className={styles.subtitle}>
            Hi! What are your holiday interests?
          </p>
          
          <form className={styles.searchForm} onSubmit={handleSearch}>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Enter activity or interest"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search for partners by activity"
            />
            <Button type="submit" variant="primary">
              Search partners
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
