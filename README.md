# Rosemol Hillariose — Personal Site

Site of Rosemol Hillariose — AI safety, RLHF and content strategy & management.

## Pages
- `index.html` — home: hero, featured project (AI Visibility Checker), services, experience timeline, skills, contact
- `resume.html` — resume with projects, print-friendly styles; PDF: `assets/Rosemol-Hillariose-Resume.pdf`
- `404.html` — error page

## Stack
- Static HTML + vanilla CSS/JS (one stylesheet, two small scripts) — no frameworks, no build step
- Fonts: Space Grotesk (display) and Inter (body) via Google Fonts
- All internal paths are relative

## Portfolio removed
- The former `portfolio.html` page (8 pieces, category filters, lightbox) was removed on **2026-12-18**, along with its data script (`assets/js/portfolio.js`) and the 13 now-unused piece images.
- Requests to `/portfolio.html` now land on the 404 page; `sitemap.xml` no longer lists it. Please update any external links pointing there.
- The site's featured-work slot on the home page now showcases the **AI Visibility Checker** project instead.

## Deploy
- Hosted on **GitHub Pages** (user site), published from `main` at the root
- Every push to `main` redeploys automatically