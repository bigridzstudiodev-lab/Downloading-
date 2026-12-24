# SocialDownloader

Responsive social-media downloader starter built with Node.js and Express.

## Run locally

1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Run `npm start`.
4. Open http://localhost:3000.

## Included

- Responsive landing page with light/dark theme toggle.
- Platform URL recognition for TikTok, Instagram, Facebook, YouTube, X/Twitter, and Pinterest.
- Express API with security headers, JSON size limits, and rate limiting.
- Health endpoint at `/api/health`.

## Important: download provider required

This repository is a working application starter, but media extraction is not enabled yet. The `/api/download` endpoint intentionally returns HTTP 501 until an official API or licensed provider is configured. It does not scrape sites or bypass private accounts, DRM, login walls, or platform restrictions. Configure only providers and content you are authorized to access and download.

## Deploy the full application

Deploy this repository to a Node.js hosting provider (for example, Railway, Fly.io, or a server you manage). Set the start command to `npm start`, use Node.js 18+, and enable HTTPS. Add any provider credentials as environment variables on the host; never commit secrets or put them in browser JavaScript.

GitHub stores the source code; GitHub Pages alone cannot run this Express backend.
