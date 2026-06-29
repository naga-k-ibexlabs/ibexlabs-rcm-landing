# IbexLabs RCM Landing Page

A static single-page site for IbexLabs: a credibility asset for RCM workflow automation discovery conversations.

## Preview locally

From the `site/` directory:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Configuration

Booking URL and sales email are defined in one place:

```
site/js/config.js
```

Edit `window.SITE_CONFIG.bookingUrl` to swap the calendar link, and `window.SITE_CONFIG.salesEmail` to change the contact address.

## Styling

Visual styling is owned by the frontend-design pass (a later task). The markup is intentionally minimal and semantic. Tailwind CSS is loaded via CDN; no build step is required.

## Deployment

Drop the `site/` directory contents onto any static host (GitHub Pages, Netlify, S3, etc.). No backend or build process is needed.
