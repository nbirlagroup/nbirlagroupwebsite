# N Birla Group Website
Static site: HTML + CSS + vanilla JavaScript. **No framework, no build step, no database.**
External resource: Google Fonts only (Cormorant Garamond ≈ Agatho, Montserrat).

## Folders
```
*.html            index, projects, project (?id=…), about, why, presence, investors, news, contact, 404
css/style.css     styling (single green brand theme)
js/mp.js          Madhya Pradesh outline + map helper
js/fx.js          animated background, 3D ring & card effects
backend/          Code.gs + SETUP.md — enquiry backend (Google Sheet)
js/data.js        ★ ALL content & settings (edit this file)
js/main.js        header/footer, loader, theme, sliders, maps, plot map, forms
assets/img/       images & logos      assets/media/film.mp4   brochure/video files
assets/brochures/<project-id>.pdf     assets/brochure.pdf  assets/investor-brief.pdf
robots.txt, sitemap.xml  (replace YOURDOMAIN.com)
```
Logos (green background) are already in `assets/img/`. Images from the concept PDF are **low-resolution placeholders** — replace them with the same file names (see REQUIREMENTS.md).

## Test locally
```
cd n-birla-website
python3 -m http.server 8000      # open http://localhost:8000
```

## Push to GitHub and go live (GitHub Pages)
1. Create an account at github.com, click **New repository** → name it e.g. `n-birla-website` → **Create** (leave it empty, public).
2. Install Git (git-scm.com). In a terminal, inside the project folder:
```
git init
git add .
git commit -m "N Birla Group website"
git branch -M main
git remote add origin https://github.com/<your-username>/n-birla-website.git
git push -u origin main
```
3. On GitHub: repo → **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After ~1 minute the site is live at `https://<your-username>.github.io/n-birla-website/`.
5. Custom domain (optional): Settings → Pages → *Custom domain* → `nbirlagroup.com`; at your domain registrar add a CNAME record `www → <your-username>.github.io` (and A records `185.199.108.153`, `.109.153`, `.110.153`, `.111.153` for the bare domain). Tick **Enforce HTTPS**.
6. Updating later: edit files → `git add . && git commit -m "update" && git push`.

## Enquiry backend
Follow `backend/SETUP.md` (10 min): every enquiry / site-visit request is saved to a Google Sheet and emailed to you. Paste the Apps Script URL into `formEndpoint` in `js/data.js`. Until then, forms open WhatsApp.

## Madhya Pradesh border
The map automatically loads the official Madhya Pradesh GeoJSON (with district lines) from the jsDelivr CDN. To make the site independent of the CDN, save a copy once (run inside the project folder):
```
mkdir -p assets/data
curl -L -o assets/data/madhya-pradesh.geojson https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@2884453/geojson/states/madhya-pradesh.geojson
```
then commit and push it. If neither file loads, an approximate outline is shown.

## Map pins
Edit `places` (town lat/lon) in `js/data.js`. For the exact spot of a project add `lat:` and `lon:` to that project — a small pin appears when you zoom in. Dudgaon needs its coordinates (right-click the spot in Google Maps → copy the lat, lon).
