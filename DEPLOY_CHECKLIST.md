# Deployment Checklist — Sagar Wellness Center

This static zero-build site uses relative asset paths (`assets/...`, `images/...`, `privacy-policy.html`, `disclaimer.html`), so it works cleanly on both **GitHub Pages** (`https://sagarwelness.github.io/sagarwellness/`) and **Cloudflare Pages**.

## 1. Before Deploying
- [ ] Replace `[DRAFT: ASSOCIATE ID]` / `[DRAFT — INSERT HERBALIFE ASSOCIATE ID]` with your official **Herbalife Associate ID** across `index.html`, `privacy-policy.html`, `terms-and-conditions.html`, and `disclaimer.html`.
- [ ] Replace `[DRAFT — INSERT 14-DIGIT FSSAI NUMBER]` with your official **14-digit FSSAI License/Registration Number** across `index.html`, `privacy-policy.html`, `terms-and-conditions.html`, and `disclaimer.html`.
- [ ] Replace `[DRAFT — INSERT OFFICIAL MYHERBALIFE INDIA STATEMENT LINK / PDF]` in `index.html` and `disclaimer.html` with the latest official Herbalife India **Statement of Typical Average Gross Compensation** link/document from MyHerbalife India.
- [ ] Optional asset review: confirm whether to keep `images/successstories4.jpg` (large weight delta without timeframe printed on image) and `images/profile-en.jpg` (lapel pin text), and update `images/AboutMe.jpg` poster spelling (`Centre` -> `Center`) with your Associate ID when convenient.
- [ ] Complete [`google-apps-script/SHEETS_SETUP.md`](google-apps-script/SHEETS_SETUP.md) and paste your deployed Google Apps Script `/exec` URL into `assets/js/main.js`.
- [ ] If you deploy on Cloudflare Pages or a custom domain instead of `https://sagarwelness.github.io/sagarwellness/`, update the canonical/OG URLs in `index.html`, `privacy-policy.html`, `terms-and-conditions.html`, `disclaimer.html`, `robots.txt`, and `sitemap.xml`.

## 2. Push to GitHub
Run these commands from `c:\AI\HerbalLifeCampion\SagarWellness`:

```bash
git init
git add .
git commit -m "Upgrade Sagar Wellness Center website"
git branch -M main
git remote add origin https://github.com/sagarwelness/sagarwellness.git
git push -u origin main
```

## 3. Hosting Option A — GitHub Pages
1. Open your repository on GitHub: `https://github.com/sagarwelness/sagarwellness`
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Your site will go live at `https://sagarwelness.github.io/sagarwellness/`.

## 4. Hosting Option B — Cloudflare Pages
1. Sign in to the Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select **`sagarwelness/sagarwellness`**.
3. Build settings:
   - **Production branch**: `main`
   - **Framework preset**: `None`
   - **Build command**: *(leave blank)*
   - **Build output directory**: `/` (or `.`)
4. Click **Save and Deploy**. Future pushes to `main` redeploy automatically.
5. *(Optional)* Add a custom domain under **Custom domains → Set up a custom domain**.

## 5. Post-Launch Verification
- [ ] Check mobile widths (`320px–390px`) for clean header wrapping, hero carousel captions, language tabs (`मराठी` / `हिंदी` / `English`), and floating WhatsApp/Call clearance.
- [ ] Tap a service card to confirm spotlight highlighting and crisp SVG icons (no blank hover state).
- [ ] Verify the Success Stories conveyor belt scrolls smoothly, pauses on hover/tap, and shows the results-vary note.
- [ ] Click a Coach Message card to confirm lazy YouTube playback.
- [ ] Confirm phone (`+91 94201 13721`), WhatsApp link, email (`sagarwelness@gmail.com`), address (`Behind NS Highschool, Parola, Maharashtra - 425111`), hours (`9:00 AM – 9:00 PM`), and Google Map pin.
- [ ] Submit one live test enquiry and confirm the row appears in Google Sheets.
- [ ] Check `privacy-policy.html`, `terms-and-conditions.html`, and `disclaimer.html` links in the footer, and verify the entry splash pop-up displays on first visit (`sessionStorage`).
