# blines Group — Website

Static bilingual (English / العربية) single-page corporate website, fully responsive.

## Structure
```
index.html          Home (hero, about, services, products, how we work)
contact.html        Contact page (form → thank-you)
work.html           Our Work (password-protected)
thank-you.html      Message received confirmation
assets/
  css/style.css     All styling
  js/app.js         All behavior (language toggle, nav, smooth scroll,
                    reveal, counters, contact form, work-page lock)
  img/stamp-navy.svg  Animated circular seal (brand logo)
```
Only external dependency: Alexandria font from Google Fonts (loaded via a `<link>` in each page).

## Deploy to GitHub Pages (for browser testing)
1. Create a new **public** repository on GitHub.
2. Upload **everything** keeping the folder structure — `index.html`, the other 3 pages, and the whole `assets/` folder — at the repository root.
3. Repo → **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After ~1 minute you get a link like `https://<username>.github.io/<repo>/`.

## Notes before going live
- **Work page password:** currently `blines2026`, set in `assets/js/app.js` (`var PASS=`). This is client-side only (can be bypassed via dev tools). Change it, and for real protection a server/back end is needed.
- **Contact form:** opens the visitor's email app with a ready message to `info@blinesgroup.com`, then shows `thank-you.html`. To send directly (without the visitor's email app), connect a form service after hosting is purchased.
- **Default language:** English, with an EN/AR toggle (choice is remembered per visitor).

## Editing
- Text / sections: edit the `.html` files.
- Colors, spacing, layout: `assets/css/style.css` (brand tokens at the top under `:root`).
- Behavior: `assets/js/app.js`.
