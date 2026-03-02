import { useState } from 'react';
import styles from './Header.module.css';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <a href="#" className={styles.logo} aria-label="Shortly home">
        <img src="/images/logo.svg" alt="" aria-hidden />
      </a>

      <button
        type="button"
        className={styles.menuToggle}
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        aria-label="Toggle menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span className={styles.hamburger} aria-hidden />
        <span className={styles.hamburger} aria-hidden />
        <span className={styles.hamburger} aria-hidden />
      </button>

      <nav
        id="main-nav"
        className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
        aria-label="Main"
      >
        <ul className={styles.navList}>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <ul className={styles.authList}>
          <li>
            <a href="#login" onClick={() => setMenuOpen(false)}>Login</a>
          </li>
          <li>
            <a href="#signup" className={styles.signUp} onClick={() => setMenuOpen(false)}>
              Sign Up
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
