import styles from './Statistics.module.css';

const STATS = [
  {
    id: 'brand',
    title: 'Brand Recognition',
    description:
      "Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content.",
    icon: '/images/icon-brand-recognition.svg',
    alt: '',
  },
  {
    id: 'records',
    title: 'Detailed Records',
    description:
      'Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.',
    icon: '/images/icon-detailed-records.svg',
    alt: '',
  },
  {
    id: 'custom',
    title: 'Fully Customizable',
    description:
      'Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.',
    icon: '/images/icon-fully-customizable.svg',
    alt: '',
  },
];

export default function Statistics() {
  return (
    <section id="features" className={styles.section} aria-labelledby="stats-heading">
      <div className="container">
        <h2 id="stats-heading" className={styles.title}>
          Advanced Statistics
        </h2>
        <p className={styles.subtitle}>
          Track how your links are performing across the web with our advanced
          statistics dashboard.
        </p>
        <ul className={styles.grid}>
          {STATS.map((item, index) => (
            <li key={item.id} className={styles.card}>
              <div className={styles.iconWrap} aria-hidden>
                <img src={item.icon} alt={item.alt} width="40" height="40" />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
