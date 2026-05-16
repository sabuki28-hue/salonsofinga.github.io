# Sofinga Beauty Salon — Website

Free, fast, trilingual (EN / KA / RU), SEO-optimised single-page website for
**Sofinga Beauty Salon, Gorgiladze 40/1, Batumi**.

It's a plain static site — no databases, no servers, no monthly fees. Host it
for free on GitHub Pages and Google will be able to crawl and index it.

---

## What's in this folder

| File           | What it does                                                       |
|----------------|--------------------------------------------------------------------|
| `index.html`   | The website itself. Includes SEO meta tags + Schema.org markup.   |
| `styles.css`   | All styling (navy + brass + mustard glam palette).                |
| `script.js`    | Language switcher (EN/KA/RU) and small helpers.                   |
| `robots.txt`   | Tells search engines they can crawl everything.                   |
| `sitemap.xml`  | Map of pages for Google to discover faster.                       |
| `.nojekyll`    | Tells GitHub Pages to serve files as-is (no Jekyll processing).   |

---

## Design notes

The site is **photo-free by design**. Instead of photos it uses:
- A custom art-deco emblem in the About section (inline SVG — scales perfectly, never breaks).
- A typography-driven hero with a navy + brass-glow background.
- "The Sofinga Experience" — four numbered cards walking visitors through what a visit feels like.

Palette: deep navy `#18406A`, brass gold `#B8924B`, mustard `#C19534`, marble cream `#F1EDE6`. Logo mark: italic brass "Si" inside a navy circle, with "SOFINGA" wordmark — matching your real brand.

Want to add photos later? Just drop a `hero.jpg` into the folder and uncomment the `hero-bg.has-photo` rule in `styles.css` — but the site looks polished as-is without any.

---

## Part 1 — Put the site on GitHub Pages (15 minutes, totally free)

> ✅ End result: your site will live at **`https://YOUR-USERNAME.github.io`**
> (or a custom domain like `sofinga.ge` if you buy one — optional).

### Step 1. Create a free GitHub account
1. Go to <https://github.com/signup>
2. Sign up with your email. The free plan is enough.

### Step 2. Create a new repository
1. Click the **+** button (top right) → **New repository**.
2. Repository name: **`YOUR-USERNAME.github.io`** — replace `YOUR-USERNAME`
   with the exact username you just chose. *This naming is the magic that
   makes GitHub Pages work for free.* Example: if your username is
   `salonsofinga`, the repo is `salonsofinga.github.io`.
3. Set it to **Public**.
4. Leave everything else unchecked. Click **Create repository**.

### Step 3. Upload the website files
On the new repo page:
1. Click **uploading an existing file** (the link in the empty repo).
2. Drag **all** the files from this folder into the upload box:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `robots.txt`
   - `sitemap.xml`
   - `.nojekyll`
   - (`README.md` is optional — fine to upload too.)
3. Scroll down → **Commit changes**.

### Step 4. Turn on GitHub Pages
1. In the repo, click **Settings** (top tab).
2. Left sidebar → **Pages**.
3. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
4. Branch: **`main`** · Folder: **`/ (root)`** → **Save**.
5. Wait ~1 minute. Refresh. You'll see a green box saying:
   > Your site is live at `https://YOUR-USERNAME.github.io/`

That's it — the site is live on the internet.

### Step 5. Update the URLs in two files
The site has placeholder URLs (`https://salonsofinga.github.io/`). Replace them
with your actual URL so SEO works correctly.

- In `index.html` — search for `salonsofinga.github.io` and replace every
  occurrence with your real GitHub Pages URL (e.g. `YOUR-USERNAME.github.io`).
- In `sitemap.xml` — same thing.
- In `robots.txt` — same thing.

After editing, re-upload those files to GitHub (same drag-and-drop method),
or edit them directly on the GitHub website (click the file → pencil icon).

---

## Part 2 — Get found on Google (the actual SEO part)

GitHub Pages serves your site to crawlers like any normal website. To speed
up Google indexing, do these once:

### A. Submit your site to Google Search Console
1. Go to <https://search.google.com/search-console>
2. Add a property → **URL prefix** → enter `https://YOUR-USERNAME.github.io/`
3. Verify ownership using the **HTML tag** method:
   - Google gives you a `<meta name="google-site-verification" content="..."/>`
     tag.
   - Open `index.html`, paste that tag into the `<head>` section (right after
     the existing meta tags), save, re-upload to GitHub.
   - Back in Search Console → click **Verify**.
4. Once verified, go to **Sitemaps** → enter `sitemap.xml` → **Submit**.

Google will start crawling within a few days. Search results may take 1–2 weeks
to appear for new sites.

### B. Submit to Bing (covers Yandex too — many people in Batumi use Yandex)
1. Go to <https://www.bing.com/webmasters>
2. Sign in with Microsoft → **Add a site** → paste your URL.
3. Easiest: choose **Import from Google Search Console** (it copies the
   verification automatically).
4. Submit your sitemap: `https://YOUR-USERNAME.github.io/sitemap.xml`.

### C. Update your business profiles (most important for local SEO!)
Add your new website URL everywhere your salon already appears:
- **Google Business Profile** (create one if you don't have one!):
  <https://business.google.com> → search for "Sofinga Batumi" → claim it →
  add the website URL. *This alone will get you on Google Maps and the
  local 3-pack — by far the most valuable thing you can do.*
- **Instagram** → edit profile → website field.
- **Facebook** → page → About → Website.
- **Yandex Business** → <https://yandex.com/sprav> → claim the
  Sofinga listing → add website.
- **Madloba.info** — update your profile there too.

The more reputable sites link to your new website, the faster Google trusts it.

---

## Part 3 — Optional: custom domain (e.g. `sofinga.ge`)

If you want `sofinga.ge` instead of `username.github.io`:

1. Buy the domain. For `.ge` domains: <https://nic.ge> (Georgian registrar,
   GEL ~30/year). For `.com`: any registrar like Namecheap or Cloudflare.
2. In your repo: **Settings → Pages → Custom domain** → enter `sofinga.ge`.
3. At your domain registrar's DNS panel, add these records:
   ```
   A     @     185.199.108.153
   A     @     185.199.109.153
   A     @     185.199.110.153
   A     @     185.199.111.153
   CNAME www   YOUR-USERNAME.github.io
   ```
4. Back in **Settings → Pages**, tick **Enforce HTTPS** (wait ~10 min first).
5. Update the URLs in `index.html`, `sitemap.xml`, `robots.txt` to the new
   domain.

---

## Editing the website later

You don't need any special software. To make changes:

1. Go to your repo on github.com.
2. Click on a file (e.g. `index.html`).
3. Click the **pencil** icon (Edit).
4. Make changes → scroll down → **Commit changes**.
5. Your live site updates in ~30 seconds.

**Common things to update yourself:**
- **Phone number**: search/replace `+995557209191` and `557 20 91 91`.
- **Address**: search for `Gorgiladze 40/1`.
- **Opening hours**: edit the `<table class="hours">` block + the
  `openingHoursSpecification` block in the JSON-LD script.
- **Add a photo**: upload an image to the repo, then in `index.html` add
  `<img src="your-photo.jpg" alt="...">` where you want it.
- **Change translations**: edit the `I18N` object near the top of `script.js`.

---

## Testing locally before you publish

You can preview the site on your own computer with no extra software:
- Just double-click `index.html` — it opens in your browser.
- For a more accurate preview (so the language switcher saves your choice),
  run a quick local server:
  ```bash
  cd sofinga-website
  python3 -m http.server 8000
  ```
  Then visit <http://localhost:8000>.

---

## SEO checklist (already done for you ✅)

- ✅ Mobile-friendly responsive design
- ✅ Fast — pure HTML/CSS/JS, no heavy frameworks
- ✅ `<title>` + `<meta description>` per language
- ✅ Open Graph + Twitter Card tags (nice link previews on social)
- ✅ Schema.org `BeautySalon` JSON-LD structured data
- ✅ Geo meta tags (Adjara, Batumi, lat/long)
- ✅ `hreflang` tags for EN / KA / RU
- ✅ `robots.txt` + `sitemap.xml`
- ✅ Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`)
- ✅ Accessible (ARIA labels, keyboard navigation, reduced-motion support)
- ✅ HTTPS automatically via GitHub Pages

---

## Need help?

If something doesn't work, the most common issues are:

| Problem                                    | Fix                                                   |
|--------------------------------------------|-------------------------------------------------------|
| "404 — There isn't a GitHub Pages site"    | Wait 2 minutes after enabling Pages. Refresh.         |
| Site shows but CSS is broken               | Make sure `styles.css` was uploaded with the same name. |
| Language switch doesn't work               | Make sure `script.js` was uploaded.                   |
| Not appearing in Google after 2 weeks      | Check Search Console → Coverage. Make sure sitemap is submitted. |

Good luck with Sofinga! 💖
