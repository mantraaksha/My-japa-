# My Japa Website

Static, zero-dependency website for **My Japa**, ready to publish for free on **Netlify**, **GitHub Pages**, **Cloudflare Pages**, or **Firebase Hosting**.

## Included files
- `index.html` — Landing page with interactive 108-bead Mala preview counter, features, Free vs Pro comparison, privacy overview, and FAQ
- `privacy.html` — Google Play–ready Privacy Policy matching all app permissions and Firebase SDKs
- `terms.html` — Terms of Use
- `delete-account.html` — Google Play–required Account & Data Deletion instructions and email request page
- `logo.png` & `favicon.png` — Branded obsidian & gold circular emblem and tab icon
- `robots.txt` — Search indexing configuration
- `styles.css` — Responsive obsidian & champagne-gold styling
- `script.js` — Interactive counter preview, optional chime toggle, mobile menu, and FAQ accordions

## URLs to paste in Google Play Console
Once hosted (replace `https://your-domain.com` with your live URL):
- **Website:** `https://your-domain.com/`
- **Privacy Policy:** `https://your-domain.com/privacy.html`
- **Account Deletion (Data Safety):** `https://your-domain.com/delete-account.html`
- **Terms of Use:** `https://your-domain.com/terms.html`

## Before publishing
1. Confirm `mantraaksha@gmail.com` is active (or replace it across the HTML files with another support email).
2. Once your Google Play listing is live, replace the `Coming Soon on Google Play` pill in `index.html` with your live Play Store link.

## Free hosting options (2 minutes)
- **Netlify Drop:** Go to `app.netlify.com/drop` and drag the `website/` folder onto the page.
- **GitHub Pages:** Push the `website/` folder to a GitHub repo and enable **Settings → Pages**.
- **Cloudflare Pages:** Connect your repo and set the build output directory to `website`.
- **Firebase Hosting:** Add `"hosting": { "public": "website" }` to `firebase.json` and run `firebase deploy --only hosting`.
