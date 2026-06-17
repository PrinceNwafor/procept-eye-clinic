# Procept Eye Clinic — Demo / Preview Website

A fast, mobile-first single-page website built for **Procept Eye Clinic** (Lagos).
Pure **HTML + CSS + vanilla JS** — no build step, no frameworks, no dependencies.

> _“The professional concept of eye care.”_

This is a **preview/demo** the clinic can view, own and customize. Every photo, price,
HMO, doctor name and address is an editable placeholder.

---

## ▶ Run it locally

It's a static site, so any of these work:

```bash
# Option A — just open the file
#   double-click index.html  (or open it in your browser)

# Option B — run a tiny local server (recommended, so videos/iframe behave)
#   from inside this folder:
python -m http.server 8000
#   then visit  http://localhost:8000

# Option C — if you have Node installed
npx serve .
```

## 🏗 “Build” command

There is **no build step** — the site ships exactly as written.
To deploy, upload this whole folder to any static host (GitHub Pages, Netlify,
Vercel, cPanel, etc.). It's already live on GitHub Pages (see the repo's Pages URL).

---

## 🎨 Where to replace assets & content

| What | Where |
|------|-------|
| **Logo** | `assets/img/logo.jpg` — replace with the final logo (keep the same filename, or update the `<img src>` in the nav, drawer & footer). A transparent **PNG** will look best on the white footer chip. |
| **Eyewear photos** | `assets/img/eyewear-1..4.jpg` — swap for real in-store frame photos. |
| **Eye-health images** | `assets/img/tip-*.jpg` — the gallery / education images. |
| **Videos** | `assets/video/*.mp4` — replace with your own clips (keep filenames or update `<source src>` in `index.html`). |
| **Phone / WhatsApp** | Search `index.html` for `2348103033210` and `+234 810 303 3210`. Also update `WHATSAPP` at the top of `js/main.js`. |
| **Email** | Search for `Info.procepteyeclinic@gmail.com`. |
| **Instagram** | Search for `procepteyeclinic`. |
| **Address & map** | In the **Location** section: update the address text and the `<iframe>` map `src` (paste a Google Maps "embed" link for your exact pin). |
| **Opening hours** | In the **Location** section + the booking aside + the top bar. |
| **Services, prices, FAQ** | Edit the text directly in `index.html` (clearly labelled sections). |
| **HMO list** | The `#hmo` section — replace with your confirmed HMO partners. |
| **Testimonials** | The testimonials section — swap for real reviews. |
| **Brand colours** | `css/style.css` → the `:root { … }` tokens (`--brand`, `--hot`, `--green`). Change once, restyles everywhere. |
| **SEO title/description** | Top of `index.html` `<head>` (already targeted at “eye clinic in Lagos”). |

---

## 📱 Notes
- Mobile-first; no horizontal scroll/overflow on phones.
- Videos use `preload="none"` so the page loads fast — they only download on tap.
- The booking form doesn't need a backend: it composes a pre-filled **WhatsApp** message.
- A dismissible “preview demo” ribbon sits at the very top — remove the `.demo-ribbon`
  block in `index.html` when the clinic is happy to go live.
