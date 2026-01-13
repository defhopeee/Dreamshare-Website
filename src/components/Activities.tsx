import Image from 'next/image';
import styles from './Activities.module.css';

/**
 * Activities masonry grid section
 */
export default function Activities() {
  const activities = [
    { id: 1, title: 'Sports and Activity', image: '/images/sports.png', span: 'span1' },
    { id: 2, title: 'Wellness and Health', image: '/images/wellness.png', span: 'span2' },
    { id: 3, title: 'Extreme Sports and Expeditions', image: '/images/extreme.png', span: 'span3' },
    { id: 4, title: 'Games', image: '/images/games.png', span: 'span4' },
    { id: 5, title: 'Culture and Education', image: '/images/culture.png', span: 'span5' },
    { id: 6, title: 'Enjoyment and Relaxation', image: '/images/relaxation.png', span: 'span6' },
    { id: 7, title: 'Travelling', image: '/images/travelling.jpg', span: 'span7' },
  ];
  
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <h2 className="section-title">
          Discover holiday activity ideas
        </h2>
        
        <div className={styles.grid}>
          {activities.map(activity => (
            <a 
              key={activity.id} 
              href={`/activities/${activity.id}`}
              className={`${styles.activityCard} ${styles[activity.span]}`}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.image}
                />
                <div className={styles.overlay} />
              </div>
              <h3 className={styles.title}>{activity.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
