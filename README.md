# Shortly — URL Shortening API Landing Page

A React landing page that shortens URLs via the Bitly API, built for the Per Scholas React Development project (Option 2: URL Shortening API Landing Page).

## Features

- **Shorten URLs** — Enter a link and get a shortened version (Bitly API or demo mode).
- **Persistent list** — Shortened links are stored in `localStorage` and survive page refresh.
- **Copy to clipboard** — One-click copy of the shortened link.
- **Form validation** — Empty or invalid URL shows an error message.
- **Responsive layout** — Mobile-first design for 375px up to desktop.
- **Accessibility** — Semantic HTML, skip link, ARIA where needed, keyboard-friendly.

## Tech Stack

- React 19
- Vite 7
- CSS (no framework) — variables from the Frontend Mentor style guide (Poppins, colors).

## Getting Started

### Prerequisites

- Node.js 18+

### Install and run

Run each command on its own line (do not paste comments like `# ...` on the same line as a command, or npm may error):

```bash
cd mod-10/url-shortener
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Bitly API (optional)

For real shortening, add a [Bitly](https://bitly.com) access token.

1. Create a Bitly account and get an access token from the API settings.
2. In the project root, create a `.env` file:
   ```env
   VITE_BITLY_TOKEN=your_bitly_access_token
   ```
3. Restart the dev server.

Without `VITE_BITLY_TOKEN`, the app runs in **demo mode**: it still shortens links using a fake `https://shortly.demo/...` URL so you can use the UI and test the flow.

## Project Structure

```
mod-10/url-shortener/
├── public/
│   └── images/          # Logo, icons, illustrations, backgrounds
├── src/
│   ├── components/     # Header, Hero, ShortenSection, etc.
│   ├── hooks/          # useLocalStorage
│   ├── lib/             # shortenApi (Bitly)
│   ├── App.jsx
│   ├── App.css
│   ├── index.css        # Globals and CSS variables
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Deployment

Build the app and deploy the `dist` folder to any static host (e.g. Vercel, Netlify, GitHub Pages). For Bitly in production, set `VITE_BITLY_TOKEN` in the host’s environment variables so the build uses it.

## License

MIT.
