# White Cube Anatomy — partner website

Static, responsive website published with GitHub Pages.

## Repository structure

The current repository is intentionally organized as follows:

- `index.html` — website content and page structure
- `style.css` — responsive styling and WCA visual identity
- `main.js` — navigation, gallery, enquiry form and hero film behavior
- `site-config.js` — contact and video settings
- `favicon.svg` — browser icon
- `images/` — optimized WebP images used by the site
- `video/wca-journey.mp4` — hero video
- `video/README.txt` — video notes

## Before sharing the website

Open `site-config.js` and add a real contact inbox:

```js
window.WCA_CONFIG = {
  contactEmail: "",
  meetingUrl: "",
  heroVideoUrl: "video/wca-journey.mp4"
};
```

The contact form does not send information to a server. When `contactEmail` is configured, the form opens the visitor's own email client with a prepared message. The visitor reviews and sends the email themselves. If no address is configured, the form offers to copy the enquiry text instead.

## GitHub Pages

The site is deployed from the `main` branch and the repository root:

**Settings → Pages → Deploy from a branch → main → /(root)**

The site uses relative file paths, so it works from the GitHub Pages project URL.

## Notes

- The hero film plays muted and loops when the browser allows autoplay.
- The gallery artwork is illustrative concept imagery, not documentation of completed events or partnerships.
- Organic reach and sharing are potential benefits, not guaranteed results.
- The hero video's colour treatment is CSS-only; the MP4 itself is not modified.
- There is no build step, npm dependency, analytics, or backend form processor.
