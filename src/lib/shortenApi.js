/**
 * Shorten a URL using the Bitly API (v4).
 * Requires VITE_BITLY_TOKEN in .env for production.
 * Falls back to a demo shortened URL when no token is set.
 */

const BITLY_API = 'https://api-ssl.bitly.com/v4/shorten';

export async function shortenUrl(longUrl) {
  const token = import.meta.env.VITE_BITLY_TOKEN;

  if (!token) {
    // Demo mode: return a fake short URL so the UI works without a token
    const slug = Math.random().toString(36).slice(2, 8);
    return { link: `https://shortly.demo/${slug}`, long_url: longUrl };
  }

  const res = await fetch(BITLY_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ long_url: longUrl, domain: 'bit.ly' }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.description || err.message || `Request failed (${res.status})`);
  }

  const data = await res.json();
  return { link: data.link, long_url: data.long_url || longUrl };
}
