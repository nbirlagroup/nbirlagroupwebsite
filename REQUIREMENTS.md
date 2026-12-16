# Content, images & media checklist (send these to the developer / add to the repo)

## 1. Company details → `js/data.js` (CFG)
- [ ] WhatsApp number (with country code), phone, email
- [ ] Full office address + Google Maps *embed* link (Maps → Share → Embed a map → copy src)
- [ ] Instagram link (@nbirlagroup) — confirm handle; any Facebook/YouTube/LinkedIn links
- [ ] Domain name (for sitemap.xml / robots.txt)
- [ ] Formspree (or other) form URL to receive leads by email

## 2. Per project (Sunder Nagar Sirali, Govinda Green, Venkatesh Villa, Shri Sukhdev Residency, Dhyan Singh Solanki Residency, next launch)
- [ ] Exact status (ongoing / upcoming / completed), type, city/location, launch date
- [ ] 4–5 line overview, 3–6 highlights, amenities list
- [ ] Location advantages with real distances (highway, schools, hospital, market, airport/railway)
- [ ] Project Google Maps pin/link
- [ ] Brochure PDF → `assets/brochures/<project-id>.pdf`
- [ ] Site plan: plot number, size (sq ft) and status (available/booked/reserved) for every plot (Excel/CSV) + site-plan drawing/CAD/PDF
- [ ] Before/after photos (aerial) for progress slider

## 3. Images (JPG, landscape, 1920×1080 or larger, under 500 KB each — compress at squoosh.app)
| File (assets/img/) | Use |
|---|---|
| `logo.png`, `logo-stacked.png`, `favicon.png` | Done (green background) |
| `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` | Home hero slides (1920×1080) |
| `about.jpg` | About / home about image |
| `<project-id>.jpg` | Project card (1200×800) |
| `<project-id>-1.jpg`, `-2.jpg`, `-3.jpg` | Project gallery slider (1920×1080) |
| `<project-id>-before.jpg`, `-after.jpg` | Progress slider (set `ba:1` in data.js) |
| `news-1.jpg`, `news-2.jpg`, `news-3.jpg` | News cards |
Project ids: `sunder-nagar-sirali`, `govinda-green`, `venkatesh-villa`, `shri-sukhdev-residency`, `dhyan-singh-solanki-residency`.

## 4. Media files
- [ ] Brand film (MP4, H.264, under 30 MB) → `assets/media/film.mp4` (powers “Watch Film”)
- [ ] `assets/brochure.pdf` (company brochure) and `assets/investor-brief.pdf`

## 5. Text content
- [ ] Confirm company numbers: 14+ years, 50+ developments, locations (Indore, Bhopal, Sirali, Sanawad, Omkareshwar)
- [ ] Real Mission & Vision, company story, any milestones/timeline
- [ ] 3+ client testimonials (name, city, quote) → `testimonials` in data.js
- [ ] Verified Madhya Pradesh growth figures for the Investors chart → `growth`
- [ ] News/blog posts: title, tag, short text, image
- [ ] Legal: RERA registration numbers, privacy policy & terms text, any disclaimers
- [ ] Agatho font files (licensed web fonts, .woff2) if the exact heading font is required

## 6. Added after the project sheet (still needed)
- [ ] For EVERY project: total **area (acres/sq ft)**, **number of plots**, **plot size range** (only Govinda Green, Dhyan Singh Solanki and Sunder Nagar have sizes in the sheet) — shown on the map cards and project pages
- [ ] Exact **Google Maps pin** for each project (only Dhyan Singh Solanki has one) and exact coordinates for **Dudgaon** (Sukhnivas Residency) so its pin can show
- [ ] RERA numbers for projects not yet listed (Om Meadows, Sunder Nagar, Dhyan Singh Solanki, Narendra Heritage, Vistara Valley, Govinda Green, Sukhnivas, Maharaja Bhanu Prakash)
- [ ] Real images for the 5 new projects (Om Meadows, Narendra Heritage, Vistara Valley, Sukhnivas, Maharaja Bhanu Prakash) — current ones are placeholders
- [ ] Om Meadows: launch date, plot sizes, USPs, brochure, RERA, distances
- [ ] Contact number per project / site-visit details (empty in the sheet)
- [ ] Exact site coordinates (lat/lon) or full Google Maps link for each project, so each site gets its own exact pin
- [ ] Google Sheet + Apps Script URL for enquiries (see backend/SETUP.md) and the email that should receive alerts
