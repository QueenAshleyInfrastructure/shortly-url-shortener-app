import styles from './Footer.module.css';

const FOOTER_LINKS = [
  {
    heading: 'Features',
    links: [
      { label: 'Link Shortening', href: '#' },
      { label: 'Branded Links', href: '#' },
      { label: 'Analytics', href: '#' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Blog', href: '#' },
      { label: 'Developers', href: '#' },
      { label: 'Support', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Our Team', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
];

const SOCIAL = [
  { name: 'Facebook', href: '#', icon: '/images/icon-facebook.svg' },
  { name: 'Twitter', href: '#', icon: '/images/icon-twitter.svg' },
  { name: 'Pinterest', href: '#', icon: '/images/icon-pinterest.svg' },
  { name: 'Instagram', href: '#', icon: '/images/icon-instagram.svg' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <a href="#" className={styles.logo} aria-label="Shortly home">
          <img src="/images/logo.svg" alt="" aria-hidden />
        </a>
        <nav className={styles.nav} aria-label="Footer">
          {FOOTER_LINKS.map(({ heading, links }) => (
            <div key={heading} className={styles.column}>
              <h3 className={styles.heading}>{heading}</h3>
              <ul className={styles.list}>
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className={styles.social}>
          {SOCIAL.map(({ name, href, icon }) => (
            <a
              key={name}
              href={href}
              className={styles.socialLink}
              aria-label={name}
            >
              <img src={icon} alt="" aria-hidden width="24" height="24" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
