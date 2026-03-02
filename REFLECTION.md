# Project Reflection: Shortly URL Shortening Landing Page

## Development Process

This project was built as a React single-page application using Vite. The structure follows the Frontend Mentor design for the Shortly URL shortener: a hero section, a shorten form with persisted results, an “Advanced Statistics” section, a call-to-action block, and a footer. Components were kept small and focused (Header, Hero, ShortenSection, ShortenedLinkCard, Statistics, CTA, Footer), with shared styles via CSS variables and a single global stylesheet plus component-level CSS modules.

## Challenges and Solutions

**API integration:** The assignment specifies the Bitly API. Bitly requires an API token and can have CORS implications when called from the browser. The app uses Bitly’s v4 shorten endpoint when `VITE_BITLY_TOKEN` is set. To keep the project runnable without a token (e.g. for grading or demo), a fallback “demo” mode was added that returns a fake short URL (`https://shortly.demo/...`) so the full flow—submit, list, copy—works without configuration.

**Persistence:** Shortened links are stored in `localStorage` via a small `useLocalStorage` hook so the list survives refresh, as required.

**Form validation:** The form checks for empty input and valid URL format (e.g. `https://example.com`) and shows inline error messages so users get clear feedback.

## Potential Improvements

Future improvements could include: using a backend or serverless function to call Bitly (avoiding CORS and hiding the token), adding loading skeletons, supporting custom short slugs, and adding simple analytics or link management (e.g. delete from list). The UI could also be extended with a theme switcher (e.g. Context API) to align with other project rubrics that mention global state.
