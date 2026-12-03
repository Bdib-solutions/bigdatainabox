# /learnmore: the business-card landing page

The QR code on the Spider Ag business cards (first print run of 250, for the Iowa Organic Conference on Dec 7) points to **spiderag.com/learnmore**. This folder and three files in `public/` hold that page.

## Files

- `public/learnmore.html`: the whole page in one static file, with its styles and script inline. It has no build step and no dependencies. Vite copies it unchanged into `dist/`, so Cloudflare Pages serves it at `/learnmore`.
- `public/og.png`: the link-preview image (`og:image`).
- `public/bdib-logo.png`: the "Powered by BDiB Solutions" mark in the footer.
- `docs/learnmore/apps-script.gs`: an optional form backend (a Google Apps Script that writes to a Google Sheet). Setup steps are at the top of the file.

## What you need to do

1. **Serve it at spiderag.com/learnmore.** spiderag.com has no address record yet. If spiderag.com points at this Cloudflare Pages project, the page works as it is. If spiderag.com is served from somewhere else, that host needs to return `learnmore.html` at `/learnmore` and the two images at the site root. Any redirect must keep the query string, because a later card run will add `?src=<event>`.
2. **Indexing.** The page carries `<meta name="robots" content="noindex, nofollow">`. Remove that line when you want search engines to list it. Some link previews (LinkedIn, Slack, iMessage) need a full URL in `og:image`, so once the domain is live, change `/og.png` to `https://spiderag.com/og.png`.
3. **Optional settings, at the bottom of the page script:**
   - `FORM_ENDPOINT`: the web app URL of the Apps Script above, or any endpoint that accepts a form POST. While it is empty, the walkthrough form opens the visitor's own email app, addressed to info@bdibsolutions.com with the details filled in.
   - `BOOKING_URL`: a booking page (Zoho or Google Calendar). When it is set, the thank-you message links to it.
   - `track()`: today it calls `window.va` if that exists, so nothing is recorded. Point it at your analytics tool.

## Links out

The header, trial, and account buttons go to bdibsolutions.com/spider-ag and bdibsolutions.com/pricing-sign-up. Each link carries `utm_source=learnmore`, a `utm_medium` for where it sits on the page, and `utm_campaign` (the card's `src`). When the product site is live on spiderag.com, repoint the Spider Ag links there.
