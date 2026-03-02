import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <h2 id="cta-heading" className={styles.title}>
        Boost your links today
      </h2>
      <a href="#shorten" className={styles.btn}>
        Get Started
      </a>
    </section>
  );
}
