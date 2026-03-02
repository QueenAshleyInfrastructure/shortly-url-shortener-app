import { useState } from 'react';
import styles from './ShortenedLinkCard.module.css';

export default function ShortenedLinkCard({ originalUrl, shortUrl }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for older browsers
      const input = document.createElement('input');
      input.value = shortUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className={styles.card} aria-label="Shortened link">
      <p className={styles.original} title={originalUrl}>
        {originalUrl}
      </p>
      <div className={styles.shortRow}>
        <a
          href={shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shortLink}
        >
          {shortUrl}
        </a>
        <button
          type="button"
          className={`${styles.copyBtn} ${copied ? styles.copied : ''}`}
          onClick={handleCopy}
          aria-pressed={copied}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </article>
  );
}
