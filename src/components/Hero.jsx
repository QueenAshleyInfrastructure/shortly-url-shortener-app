import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.content}>
        <h1 id="hero-heading" className={styles.title}>
          More than just shorter links
        </h1>
        <p className={styles.subtitle}>
          Build your brand's recognition and get detailed insights on how your
          links are performing.
        </p>
        <a href="#shorten" className={styles.cta}>
          Get Started
        </a>
      </div>
      <div className={styles.illustration} aria-hidden>
        <img
          src="/images/illustration-working.svg"
          alt=""
          width="733"
          height="482"
        />
      </div>
    </section>
  );
}
