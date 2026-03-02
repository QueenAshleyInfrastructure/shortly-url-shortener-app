import { useState } from 'react';
import { shortenUrl } from '../lib/shortenApi';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ShortenedLinkCard from './ShortenedLinkCard';
import styles from './ShortenSection.module.css';

const STORAGE_KEY = 'shortly-links';

export default function ShortenSection() {
  const [links, setLinks] = useLocalStorage(STORAGE_KEY, []);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isValidUrl = (str) => {
    try {
      const url = new URL(str);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const trimmed = inputValue.trim();

    if (!trimmed) {
      setError('Please add a link');
      return;
    }

    if (!isValidUrl(trimmed)) {
      setError('Please add a valid URL (e.g. https://example.com)');
      return;
    }

    setLoading(true);
    try {
      const result = await shortenUrl(trimmed);
      setLinks((prev) => [
        { id: crypto.randomUUID?.() ?? Date.now(), original: result.long_url, short: result.link },
        ...prev,
      ]);
      setInputValue('');
    } catch (err) {
      setError(err.message || 'Failed to shorten link. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="shorten" className={styles.section} aria-labelledby="shorten-heading">
      <div className={styles.wrapper}>
        <form
          className={styles.form}
          onSubmit={handleSubmit}
          noValidate
          aria-describedby={error ? 'shorten-error' : undefined}
        >
          <div className={styles.inputWrap}>
            <input
              type="url"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setError('');
              }}
              placeholder="Shorten a link here..."
              className={`${styles.input} ${error ? styles.inputError : ''}`}
              disabled={loading}
              aria-invalid={!!error}
              aria-describedby={error ? 'shorten-error' : undefined}
              autoComplete="url"
            />
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? 'Shortening…' : 'Shorten It!'}
            </button>
          </div>
          {error && (
            <p id="shorten-error" className={styles.error} role="alert">
              {error}
            </p>
          )}
        </form>
      </div>

      <div className="container">
        <ul className={styles.list} aria-label="Shortened links">
          {links.map((item) => (
            <li key={item.id}>
              <ShortenedLinkCard originalUrl={item.original} shortUrl={item.short} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
