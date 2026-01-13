'use client';

import { useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import Button from './Button';
import { Movie } from '@/types';
import { getPopularMovies } from '@/services/tmdb';
import { trackLoadMore } from '@/lib/gtm';
import styles from './HowItWorks.module.css';

/**
 * "How Dreamshare Works?" section displaying popular movies
 */
export default function HowItWorks() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  
  // Fetch initial movies
  useEffect(() => {
    fetchMovies(1);
  }, []);
  
  const fetchMovies = async (pageNum: number) => {
    try {
      setLoading(true);
      const response = await getPopularMovies(pageNum);
      
      if (pageNum === 1) {
        // Initial load - show first 3 movies
        setMovies(response.results.slice(0, 3));
      } else {
        // Load more - add next 3 movies
        const newMovies = response.results.slice(0, 3);
        setMovies(prev => [...prev, ...newMovies]);
      }
      
      setHasMore(pageNum < response.total_pages);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMovies(nextPage);
    trackLoadMore('how_it_works', nextPage);
  };
  
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <h2 className={`section-title ${styles.title}`}>
          How Dreamshare works?
        </h2>
        
        <div className={styles.grid}>
          {movies.map((movie, index) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              stepNumber={index + 1}
            />
          ))}
        </div>
        
        {hasMore && (
          <div className={styles.loadMoreContainer}>
            <Button 
              variant="outline" 
              onClick={handleLoadMore}
              className={styles.loadMoreBtn}
            >
              {loading ? (
                <>
                  <span className="loading" />
                  <span style={{ marginLeft: '8px' }}>Loading...</span>
                </>
              ) : (
                'Load more movies'
              )}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
