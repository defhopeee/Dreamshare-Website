import Button from './Button';
import styles from './Hero.module.css';

/**
 * Hero section with background image and CTA
 */
export default function Hero() {
  return (
    <section className={styles.hero} id="main-content">
      <div className={styles.overlay} />
      <div className="container">
        <div className={styles.content}>
          <h1 className={styles.title}>
            Share Your Holiday Dream
          </h1>
          <p className={styles.subtitle}>
            And find the perfect partner to fulfill it
          </p>
          <Button variant="primary" className={styles.cta}>
            Find your holiday partner
          </Button>
        </div>
      </div>
    </section>
  );
}
