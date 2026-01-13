import Image from 'next/image';
import { MovieCardProps } from '@/types';
import { getImageUrl } from '@/services/tmdb';
import styles from './MovieCard.module.css';

/**
 * Movie card component for "How Dreamshare Works" section
 */
export default function MovieCard({ movie, stepNumber }: MovieCardProps) {
  const imageUrl = getImageUrl(movie.backdrop_path || movie.poster_path, 'w780');
  
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={imageUrl}
          alt={movie.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={styles.image}
        />
        <div className={styles.overlay} />
      </div>
      
      <div className={styles.content}>
        <div className={styles.stepBadge}>
          STEP {stepNumber}
        </div>
        <h3 className={styles.title}>
          {movie.title}
        </h3>
        <p className={styles.description}>
          {movie.overview.substring(0, 120)}...
        </p>
      </div>
    </article>
  );
}
