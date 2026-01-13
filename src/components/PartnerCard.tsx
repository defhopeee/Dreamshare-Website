import Image from 'next/image';
import { PartnerCardProps } from '@/types';
import { getImageUrl } from '@/services/tmdb';
import styles from './PartnerCard.module.css';

/**
 * Partner/Celebrity card component for "Meet a Partner" section
 */
export default function PartnerCard({ person, iconType = 'heart' }: PartnerCardProps) {
  const imageUrl = getImageUrl(person.profile_path, 'w500');
  
  // Generate bio from known_for movies/shows
  const knownForTitles = person.known_for
    ?.slice(0, 2)
    .map(item => item.title || item.name)
    .filter(Boolean)
    .join(', ') || person.known_for_department;
  
  // Icon emojis based on type
  const icons = {
    music: '🎵',
    camera: '📷',
    plane: '✈️',
    heart: '❤️'
  };
  
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        {person.profile_path ? (
          <>
            <Image
              src={imageUrl}
              alt={person.name}
              fill
              sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={styles.image}
            />
            <div className={styles.iconBadge} aria-label={`${iconType} icon`}>
              {icons[iconType]}
            </div>
          </>
        ) : (
          <div className={styles.placeholderImage}>
            <span className={styles.placeholderText}>
              {person.name.charAt(0)}
            </span>
          </div>
        )}
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.name}>{person.name}</h3>
        <p className={styles.bio}>
          {knownForTitles.substring(0, 60)}
          {knownForTitles.length > 60 ? '...' : ''}
        </p>
      </div>
    </article>
  );
}
