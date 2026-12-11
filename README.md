# MOTORLOO website

The one-page website for **MOTORLOO**, the University of Waterloo's motorcycle club (WUSA-registered).

It's a plain static site: HTML, CSS and JavaScript, with no build step and no dependencies to install. The spinning chrome logo uses [three.js](https://threejs.org/) r160, loaded from the jsDelivr CDN.

## Run it locally

From this folder, start any static server and open the address it prints:

```
python -m http.server 8000      # then open http://localhost:8000
# or
npx serve .
```

Use a server rather than double-clicking `index.html`. Browsers block the 3D logo's script on pages opened from disk, so you'd only see the flat fallback logo.

## Files

```
index.html            all the page's content and copy
css/styles.css        all styling
js/main.js            ticker, masthead sizing, scroll-reveal animations, 3D fallback timer
js/hero3d.js          the spinning chrome logo (three.js)
assets/               logo, round favicon, iOS home-screen icon and the four photos
docs/                 the original handover spec (MOTORLOO-website-spec.md)
```

## Updating content

All the text is in `index.html`. Search for these to find each part:

| To change | Search `index.html` for | Notes |
|---|---|---|
| The white notice pill in the hero | `class="notice"` | **Update this after Dec 28**, when the "applications open" date has passed. |
| Upcoming events | the first `class="log"` under `<!-- EVENTS -->` | One `<div class="row reveal">` per event: date, name (`h4`), detail with a `<small>` line, then a tag. Use `class="d tbc"` for a grey date such as "TBA". |
| The featured past event (Bike Night card) | `class="feature` | Photo, title, location, paragraph and button. |
| Past events list | the second `class="log"` | Same row format as upcoming events. Newest first. |
| FAQ | `<details>` | One `<details><summary>Question</summary><p>Answer</p></details>` per question. |
| Links | `linktr.ee`, `instagram.com`, `linkedin.com`, `clubs.wusa.ca` | Every "Discord" button goes to the Linktree **on purpose**. |
| Link-preview card (Discord, iMessage, etc.) | `og:` in `<head>` | `og:url` and `og:image` must be full URLs. **Update them if the site's address changes** (repo rename or custom domain). |

**Photos:** add the colour original to `assets/`. The black-and-white look comes from CSS, and photos turn colour on hover.

## Deploying (GitHub Pages)

1. On a free GitHub plan, Pages needs the repo to be **public**: Settings → General → Danger zone → Change visibility.
2. Settings → Pages → Build and deployment → **Deploy from a branch** → `main` / `(root)` → Save.
3. After a minute or so, the site is live at **https://motorloo.github.io/website-test/**. Every merge to `main` redeploys it.

`.nojekyll` tells Pages to serve the files as they are, without running Jekyll.

## Differences from the handover spec

`docs/MOTORLOO-website-spec.md` is the original handover. The site follows it exactly, except for these deliberate changes:

- **Removed the Desktop/Mobile preview switch** and its phone-frame overlay. It was a tool for reviewers in the demo; this is the public site.
- **Smaller hero on desktop:** the MOTORLOO masthead and the spinning logo are 80% of the spec's size on screens 820px and wider. Phones keep the original size. Change `MAST_SIZE` in `js/main.js` and `LOGO_SIZE` in `js/hero3d.js` together.
- **Reduced motion now stops everything.** The spec promised this, but the scroll-cue drip and the fallback-logo flip still animated.
- **No more double logo on slow connections.** If three.js took more than 4 seconds to load, the flat fallback logo and the chrome logo both showed. The chrome logo now replaces the fallback when it arrives.
- **No blank gap in the ticker on wide screens.** The words were repeated only once (about 1,400px), which left an empty strip at the end of each loop on any screen wider than that. They now repeat to fill the screen, at the same speed.
- **Added** a round favicon (the logo in a white circle, like the header, so it shows on dark browser tabs), a square iOS home-screen icon (`assets/apple-touch-icon.png`; iOS rounds the corners itself), a meta description and link-preview (Open Graph) tags.
- **Faster loading:** the minified three.js build (same code, about a third smaller), preconnects to the font and three.js servers, and lazy-loaded photos.

Known behaviour that follows the original design: on phones narrower than 390px (such as the iPhone SE), the notice pill wraps to 3 lines instead of 2. On touch devices the photos stay black and white, because there's no hover.
