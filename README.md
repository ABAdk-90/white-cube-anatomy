# White Cube Anatomy — partner website

Static, responsive website prepared for **GitHub Pages**. This version updates the previous WCA landing page for commercial partners while preserving the complete end-user journey.

## Included

- `index.html` — the website, with B2B messaging, user journey, experience levels, image gallery and meeting/quote enquiry.
- `assets/style.css` — responsive design, using the WCA neon-lime, black and pink visual language.
- `assets/main.js` — navigation, gallery modal, enquiry form, hero film loading.
- `assets/site-config.js` — the three settings to change before publishing.
- `assets/images/` — optimised WebP images derived from the supplied WCA designs. Event-date and partner-credit areas have been cropped from published visual assets.
- `assets/video/wca-journey.mp4` — the supplied 31.6-second hero film.
- `assets/video/README.txt` — notes about the video folder.
- `.nojekyll` — lets GitHub Pages serve the static website as-is.

## IMPORTANT — configure before sharing the site

Open `assets/site-config.js` and change:

```js
window.WCA_CONFIG = {
  contactEmail: "", // Insert an actual inbox you control
  meetingUrl: "",   // Optional, reserved for a future scheduling integration
  heroVideoUrl: "assets/video/wca-journey.mp4"  // Supplied hero film
};
```

**Meeting and quote requests:** The header and page buttons open a pre-filled enquiry form. The form does **not** transmit information to a server; when `contactEmail` is configured it opens the visitor's own email client with an email draft addressed to the configured mailbox. The visitor must then send it. If no email address is set, the form offers to copy the text to the clipboard. No invented WCA email address is included.

**Hero film:** The supplied MP4 is included at `assets/video/wca-journey.mp4`. The site is configured to play it muted and on a loop in the hero area. The poster remains available as a fallback if a browser cannot autoplay the video.

**Gallery:** Artwork is based on the supplied illustrative images. The site explicitly labels these as concept visualisations, not evidence of existing commercial collaborations. Keep that disclaimer unless permission and confirmed partnerships are in place.

**Commercial statements:** The website presents user-generated content, sharing and organic visibility as potential benefits, not guaranteed marketing results. Testimonials, reach statistics and real partner logos have intentionally not been invented.

## Deploy on GitHub Pages

1. Create a new GitHub repository (for example `wca-website`).
2. Upload the **contents of this ZIP** to the repository's root. `index.html` must be at repository root, not inside another folder.
3. Update `assets/site-config.js` with the correct enquiry email. The hero video path is already configured.
4. In GitHub: **Settings → Pages → Build and deployment**.
5. Choose **Deploy from a branch**, branch **main**, folder **/(root)** and save.
6. GitHub will show the published Pages URL. Assets use relative URLs, so the site works from a repository subpath as well as a custom domain.

A custom domain can be configured in Settings → Pages. Update DNS according to GitHub's own instructions if you own a domain.

## Local preview

Open `index.html` in a browser, or run a local server from the project folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. On local `file://` pages, clipboard permissions can vary; use the local server to test them.

## Technical notes

- Pure HTML, CSS and JavaScript; no build step, npm dependencies, analytics or external font requests.
- Images are hosted locally inside the repository.
- Accessible button labels, keyboard-focus styles, dialog and alt text are included.
- Includes mobile layouts and `prefers-reduced-motion` support.
- The contact form is mailto-based, not a backend form processor or CRM.
- Production-ready publication still requires your actual contact address, final brand review and the 30-second MP4 if you want it live on launch.


Hero video: `assets/video/wca-journey.mp4` plays automatically without sound and loops. The web-optimized file has no audio track. Some browsers or devices may restrict autoplay; the poster image remains as a fallback if the video cannot load.

### Hero video colour treatment
The hero video uses a subtle cinematic colour grade (increased saturation and contrast, slightly lowered brightness, and a restrained lime/pink overlay) to match the WCA visual identity. The treatment is CSS-only and does not modify the original MP4.
