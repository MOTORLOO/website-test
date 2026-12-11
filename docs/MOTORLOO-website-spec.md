# MOTORLOO website: build spec and handover

**For:** Claude Code (or any developer)
**Goal:** Rebuild the MOTORLOO website as a standalone demo site that matches the current Claude artifact exactly, on desktop and mobile. Every section, every line of copy, every colour, font, image, animation and breakpoint below must be carried over. Nothing is optional unless it is marked as optional.
**Source of truth:** Live artifact "MOTORLOO", version `1796965942-b22d` (11 Dec 2026). Appendices A–C hold the exact CSS, HTML and JavaScript from that version. `reference-index.html` in this package is the same page with its images moved into `assets/`. Open it in a browser to see the target.

---

## 0. Instructions for Claude Code

1. Build a **static site with no build step**: `index.html`, `css/styles.css`, `js/main.js`, `js/hero3d.js` (ES module), `js/preview.js` and the `assets/` folder from this package. three.js loads from a CDN through an import map, exactly as in Appendix C.
2. Split the single-file reference into those files without changing any value. Every selector, number, string and timing in Appendices A–C has to survive unchanged.
3. Use the images in `assets/` exactly as provided. Don't re-crop or re-colour them: the black-and-white look is done in CSS, and the files themselves are in colour.
4. Copy must match character for character, including curly apostrophes, the middle dot `·`, the en dash in `Bikes A–Z`, the `✦` ticker separator, the `↗` arrows and the `🤍` emoji.
5. When you're done, test against the acceptance checklist in section 12 at 1440 × 900, 1100 × 700, 390 × 844 and 360 × 780.
6. Serve it locally with any static server (`npx serve .` or `python3 -m http.server`). Opening `index.html` directly from disk works too, except for the mobile preview iframe in some browsers.

---

## 1. What the site is

A one-page scrolling site for **MOTORLOO**, the University of Waterloo's motorcycle club (WUSA-registered). The look is monochrome magazine-cover style: pure black and white, a heavy tightly-spaced serif for headlines, a clean sans-serif for body text, wide-spaced uppercase labels, and real photos of members' bikes in black and white that turn to colour on hover.

Page order, top to bottom:

1. Fixed header (logo, desktop/mobile preview switch, nav, Join button)
2. Hero: masthead "MOTORLOO" with a **3D chrome version of the club logo spinning in front of it**, plus a gently swaying "applications open" pill
3. Scrolling word ticker
4. About the club (two columns)
5. Photo gallery (three photos)
6. Three pillars (white section)
7. Events: Upcoming events, Past events subheading, featured Bike Night card, past-events log
8. Frequently Asked Questions (white section, accordion)
9. Join: "Pull up." call to action and four link tiles
10. Footer
11. Desktop-only mobile preview overlay (phone frame with the site inside)

---

## 2. File structure

```
motorloo/
├── index.html
├── css/
│   └── styles.css          ← Appendix A, verbatim
├── js/
│   ├── main.js             ← Appendix C, part 1 (ticker, masthead fit, reveal, 3D fallback timer)
│   ├── hero3d.js           ← Appendix C, part 2 (type="module", three.js logo)
│   └── preview.js          ← Appendix C, part 3 (desktop/mobile preview switch)
└── assets/
    ├── logo.png
    ├── photo-pse-closeup.jpg
    ├── photo-solar-canopy.jpg
    ├── photo-members-lineup.jpg
    └── photo-bike-night-group.jpg
```

In `index.html`, keep the same order as the reference:

- In `<head>`: the inline `document.documentElement.classList.add('js')` script, then the import map.
- At the end of `<body>`: `main.js`, then `hero3d.js` as `type="module"`, then the phone-preview markup, then `preview.js`.

The inline `js` class script has to stay inline in `<head>`. It runs before first paint, so the reveal animations start hidden instead of flashing.

---

## 3. Assets

All images live in `assets/`. They're the exact files the artifact uses. Larger originals of three photos exist on the club's phones (IMG_9621, IMG_5796, IMG_8446) if higher resolution is ever wanted.

| File | Size | Where it's used | Alt text | Treatment |
|---|---|---|---|---|
| `logo.png` | 512 × 512, PNG with transparency | Header brand mark (36 × 36 circle); hero fallback image (when WebGL fails) | Header: `""` (decorative). Fallback: `MOTORLOO logo` | Shown in a white circle: `border-radius:50%; background:#fff` |
| `photo-pse-closeup.jpg` | 1800 × 1350 | Gallery, large left tile | `A row of members' motorcycles parked inside the engineering building, by the Student Design Centre` | `filter: grayscale(1) contrast(1.05)`; colour on hover |
| `photo-solar-canopy.jpg` | 1206 × 795 | Gallery, top-right tile | `Members' motorcycles parked at night under the solar-panel canopy on campus` | same |
| `photo-members-lineup.jpg` | 1400 × 1050 | Gallery, bottom-right tile | `Members' motorcycles lined up in a row inside the engineering building` | same, plus inline `object-position:50% 58%` |
| `photo-bike-night-group.jpg` | 1600 × 1200 | Featured Bike Night card | `Members standing behind a long row of their motorcycles inside the engineering building at Bike Night` | `object-position:50% 32%`, grayscale, colour on hover |

**The logo** is a single continuous black stroke on white: a left wheel loop, a diagonal rising to a long top line, and a right wheel loop (a minimal motorcycle silhouette). The 3D hero version is built from 83 traced points of this stroke (section 7). It doesn't load a model file.

---

## 4. Design tokens

### 4.1 Colours

| Token | Value | Use |
|---|---|---|
| `--black` | `#000` | Page background, text on white sections |
| `--white` | `#fff` | Main text on black, white sections, solid buttons, pill backgrounds |
| `--mute` | `#9a9a9a` | Labels (`.tag`), secondary text, footer text, inactive switch buttons |
| `--mute-d` | `#5c5c5c` | Labels on white sections, "TBA" and "Earlier" dates in the event log |
| `--line` | `#2a2a2a` | Hairlines and borders on black |
| `--line-l` | `#d6d6d6` | Hairlines on white sections |
| (literal) | `#cfcfcf` | Body paragraphs on black (About, Bike Night card, event-log venue, Join subline) |
| (literal) | `#333` | FAQ answer text |
| (literal) | `#111` | Gallery tile backing; link-tile hover background |
| (literal) | `#444`, `#1a1a1a`, `#3a3a3a`, `rgba(10,10,10,.92)` | Preview switch border, phone body, phone border, preview overlay |
| Header glass | `rgba(0,0,0,.72)` + `backdrop-filter: blur(10px)` | Fixed header |

There is no accent colour. The only colour on the page comes from the photos on hover.

### 4.2 Fonts

Load them from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Playfair+Display:wght@900&display=swap" rel="stylesheet">
```

| Role | Family | Weights | Stack |
|---|---|---|---|
| Headlines, masthead, ticker, pillar names, event names, FAQ "+" icon | **Playfair Display** | 900 (Black) | `'Playfair Display', Georgia, serif` |
| Everything else | **Open Sans** | 400, 600, 700 | `'Open Sans','Helvetica Neue',Helvetica,sans-serif` |

The serif headlines are always weight 900 with **negative letter-spacing**: about −0.04em to −0.075em depending on the element. That tight spacing is the signature look; don't drop it.

### 4.3 Type scale

| Element | Size | Other |
|---|---|---|
| Masthead `MOTORLOO` | Set by JavaScript so the word fills 94% of the viewport width, max 330px. Starts at `18vw` | Playfair 900, `letter-spacing:-.075em`, `line-height:.9` |
| Section headline `.h2` | `clamp(44px,7vw,96px)` | Playfair 900, `-.06em`, `line-height:.95` |
| About headline `.about-title` | `clamp(38px,5.2vw,80px)` | `-.045em`, `line-height:1.02`, always two lines |
| FAQ headline | `clamp(40px,5vw,72px)` | three lines (`Frequently / Asked / Questions.`) |
| "Pull up." | `clamp(72px,16vw,240px)` | `line-height:.85`; "up." is outlined |
| Feature title "Bike Night" | `clamp(48px,6vw,84px)` | |
| Pillar names | `clamp(40px,4.4vw,60px)` | `-.05em` |
| "Past events" subhead | `clamp(34px,4.4vw,60px)` | |
| Event-log names | `clamp(24px,2.6vw,32px)` | `-.04em` |
| Ticker words | `clamp(28px,4vw,48px)` | `-.04em` |
| Body | 16px / 1.6 | Open Sans 400 |
| About lede | `clamp(19px,1.8vw,23px)` / 1.5 | |
| Labels `.tag` | 11px, weight 600, `letter-spacing:.3em`, uppercase | `--mute` on black, `--mute-d` on white |
| Buttons | 16px, weight 700 | |
| Nav links | 14px, weight 600 | |

### 4.4 Layout and spacing

- Content width: `--max: 1240px`, centred. Side padding `--pad: clamp(20px,4vw,48px)`.
- Header height: 64px, plus the iOS safe-area inset.
- Anchor offset: `section{scroll-margin-top:72px}` so the fixed header doesn't cover section headings.
- Smooth scrolling: `html{scroll-behavior:smooth}`, turned off when the visitor prefers reduced motion.

### 4.5 Breakpoints (all `max-width`)

| Width | What changes |
|---|---|
| **1000px** | Join link tiles go from 4 across to 2 × 2 |
| **900px** | The desktop/mobile preview switch hides. Bike Night card body stacks, and its photo zooms in (`scale(1.4)`, origin `50% 30%`) |
| **820px** | Main mobile layout: hero footer centres and stacks, scroll cue hides, right meta label hides, masthead moves up (`top:40%`), notice pill gets smaller with softer corners, About goes to one column and centres, FAQ goes to one column with a centred heading, pillars stack, 3D logo stops responding to touch and drag |
| **760px** | Gallery becomes one big photo with two squares under it. Event-log rows rearrange. Join link tiles stack into one column |
| **720px** | Nav hides About, Events and FAQ; only the **Join** button stays |
| `(pointer:coarse)` | Any touch device: 3D logo can't be dragged and the preview switch hides, whatever the width |

---

## 5. Shared components

- **`.tag`**: small uppercase label. 11px, weight 600, letter-spacing .3em, `--mute`. On white sections it's `--mute-d`.
- **`.serif`**: Playfair 900, `letter-spacing:-.06em`, `line-height:.95`, no margin.
- **Buttons `.btn`**: inline-flex, `min-height:52px`, `padding:0 24px`, weight 700, no underline, `border:2px solid currentColor`, square corners, `transition: background .2s, color .2s`.
  - **Outline** (default): transparent with a white border. On hover it fills white with black text.
  - **Solid** `.btn.solid`: white background, black text. On hover it becomes transparent with white text.
  - Inside white sections (`.light`) the colours flip.
- **`.note`**: inline-block box, `1px solid --line` border, `10px 14px` padding, 13px, `--mute`.
- **`.inline-link`**: white text with a 1px underline offset 4px, thickening to 2px on hover.
- **Scroll reveal `.reveal`**: when JavaScript is on, these start at `opacity:0; translateY(28px)` and animate in over `.8s` (`cubic-bezier(.2,.7,.2,1)`) once 12% is on screen. Sibling `.reveal` elements stagger by 80ms each, cycling every 4. Reduced motion shows them immediately.
- **Focus**: `:focus-visible{outline:3px solid currentColor; outline-offset:3px}`.

---

## 6. Sections, top to bottom

Each part gives the exact copy, the structure, the desktop layout, the mobile layout and any behaviour.

### 6.1 Header (fixed)

- Fixed to the top, full width, z-index 50. Black glass background (`rgba(0,0,0,.72)` with 10px blur), 1px `--line` bottom border, 64px tall.
- **Left, brand link** (`href="#top"`, aria-label `MOTORLOO, back to top`): `logo.png` at 36 × 36 in a white circle, 10px gap, then the text **MOTORLOO** (weight 700, letter-spacing .04em).
- **Right, nav** (gap 26px, 14px, weight 600), in this order:
  1. **Desktop / Mobile** preview switch: two square buttons with a 1px `#444` border. Labels are uppercase, 11px, weight 700, letter-spacing .14em. The active one is white with black text; the inactive one is `--mute` on transparent. It's hidden at ≤ 900px or on touch devices (section 6.12).
  2. **About** → `#about`
  3. **Events** → `#events`
  4. **FAQ** → `#faq`
  5. **Join**: solid white button (`.cta`, padding `9px 16px`, black text) → `https://linktr.ee/uw.motorloo`
- Nav links sit at 80% opacity, go to 100% on hover and get an underline offset 6px.
- **≤ 720px:** only the logo, "MOTORLOO" and the **Join** button show.

### 6.2 Hero (`#top`)

Full viewport height (`100vh`, with `100svh` as the override), at least 600px tall. The top padding clears the header.

Layers, from back to front:

1. **Masthead**: an `<h1>` reading **MOTORLOO**. Playfair 900, white, centred, one line, behind everything. Vertically at `top:50%; translateY(-56%)`. JavaScript sizes it to exactly 94% of the viewport width (max 330px font size), then reveals it by adding `.fit`. Until then it's hidden, so you never see the wrong size. It refits on resize, when fonts finish loading, and again after 1.5 seconds. It can't be selected and doesn't catch clicks.
2. **3D stage** `#stage`: a full-size transparent WebGL canvas showing the chrome logo spinning in front of the masthead (section 7). `role="img"`, aria-label `The MOTORLOO logo in chrome, spinning.` The cursor is `grab`, and `grabbing` while dragging. On desktop you can drag to spin it.
3. **Fallback**: if WebGL fails, or hasn't started after 4 seconds, the page adds `.no3d` to `<body>`. That shows `logo.png` in a white circle (`width:min(40vw,320px)`), centred and flipping around the Y axis every 8 seconds.

Content on top:

- **Meta row** (inside `.wrap`, 14px from the top): left label **University of Waterloo**, right label **Learn · Connect · Explore** (both `.tag`). The right one hides at ≤ 820px.
- **Notice pill**, centred, 20px under the meta row:
  > Interested in joining our team? Applications for the Winter term open December 28th.
  - White pill, black text, 15px weight 600, line-height 1.4, padding `10px 18px 10px 16px`, `border-radius:999px`, soft white glow `0 8px 28px rgba(255,255,255,.14)`. Its max width is the viewport minus the side padding.
  - A **small black dot** (8px) before the text, 10px gap, **blinking** in a 1.6s loop (opacity 1 → .25 → 1).
  - The whole pill **sways gently and never stops**: `rotate(-.7deg)` ↔ `rotate(.7deg)`, 2.6s ease-in-out, infinite, alternating.
  - **≤ 820px:** 14px text, 14px top margin, `border-radius:24px` (it wraps to two lines), padding `10px 18px`.
  - Reduced motion turns off both the sway and the blink.
- **Hero footer**, pinned to the bottom with a 28px bottom padding. On desktop it's a 3-column grid (`1fr auto 1fr`), aligned to the bottom, 24px gap:
  - **Left** (max 340px): label **Riders, aspiring riders & enthusiasts**, then 15px text, 10px below:
    > Waterloo's motorcycle community. Licensing help, maintenance workshops, bike nights, and people who get it.
  - **Centre, scroll cue** (link to `#about`): label **Scroll** above a 1px × 44px white-to-transparent line that **drips** in a 2s loop (grows down from the top, then shrinks toward the bottom).
  - **Right, buttons** (right-aligned, 10px gap, wrap if needed), in this order:
    1. **Instagram**: outline → `https://www.instagram.com/uw.motorloo/`
    2. **LinkedIn**: outline → `https://www.linkedin.com/company/motorloo`
    3. **Join our Discord**: solid → `https://linktr.ee/uw.motorloo` (it goes to the Linktree on purpose, for now)
  - **≤ 820px:** one column, everything centred. The scroll cue hides. The buttons centre and wrap: Instagram and LinkedIn side by side, with **Join our Discord** on its own row underneath at 390px wide.

### 6.3 Ticker

A full-width band with 1px `--line` borders top and bottom and 18px vertical padding. Hidden from screen readers (`aria-hidden`). One line of Playfair 900 words scrolls left forever (28s per loop, linear). JavaScript duplicates the contents once so the loop has no seam. It stops for reduced motion.

Contents, in order (each word is followed by an outlined `✦`):

**Learn** ✦ **Connect** ✦ **Explore** ✦ **Bike nights** ✦ **Workshops** ✦

- Words are solid white. The `✦` uses class `.o`: transparent fill with a 1px white outline (`-webkit-text-stroke`).
- Size `clamp(28px,4vw,48px)`, letter-spacing −.04em, `padding-right:.6em` on every item.

### 6.4 About (`#about`)

Padding `clamp(72px,9vw,128px)` on top and `clamp(56px,7vw,88px)` on the bottom.

**Desktop:** a 2-column grid (`1.3fr 1fr`), gap `clamp(32px,6vw,96px)`, **both columns aligned to the top**.

- **Left column** (`.reveal`):
  - Label: **About the club**
  - Headline (20px below), always exactly two lines. Each phrase is a block-level span that never wraps:
    - **Two wheels.**
    - **One community.**
  - Note box (`.about-note`, 28px below the headline): **Appreciation and education. The club itself doesn't organize rides.**
- **Right column** (`.reveal`):
  - Lede, white-ish, `clamp(19px,1.8vw,23px)`:
    > MOTORLOO gives University of Waterloo students the space, support, and community to explore the world of motorcycles safely and responsibly.
  - Paragraph (`#cfcfcf`), where **WUSA-registered club** is an `.inline-link` to `https://clubs.wusa.ca/club/474`:
    > Whether you've ridden for years, you're working toward your licence, or you just like bikes, you belong here. We're a WUSA-registered club, founded by students who wanted somewhere to learn, wrench, and hang out with other people who love motorcycles.
  - A second copy of the same note box sits here. It's **hidden on desktop and shown on mobile**, so on phones the note comes after the paragraph.

**≤ 820px:** one column, **all text centred**. The left note hides and the right note shows. The headline still stays on two lines, checked down to 360px wide.

### 6.5 Gallery (after About)

It sits inside `.wrap`, with a bottom margin of `clamp(40px,6vw,80px)`. Marked `.reveal`, aria-label `Photos of members' bikes`.

**Desktop:** a grid 2:1 in aspect ratio (`aspect-ratio:2/1`), columns `1.55fr 1fr`, two equal rows, 10px gaps.

| Tile | Image | Caption (`.tag`, white) |
|---|---|---|
| Left, spans both rows (`.g-main`) | `photo-pse-closeup.jpg` | **Bike Night · PSE** |
| Top right | `photo-solar-canopy.jpg` | **Solar canopy, after dark** |
| Bottom right | `photo-members-lineup.jpg` (`object-position:50% 58%`) | **Members' bikes** |

- Each tile is a `<figure>` with a `#111` background and hidden overflow. The image fills it (`object-fit:cover`).
- Images are **black and white by default**: `filter:grayscale(1) contrast(1.05)`. On **hover**, the filter clears to full colour (0.6s) and the photo zooms to `scale(1.03)` (1.2s, `cubic-bezier(.2,.7,.2,1)`).
- A gradient overlay runs from transparent at 60% to `rgba(0,0,0,.55)` at the bottom. It doesn't block clicks.
- The caption sits 14px from the left and 12px from the bottom, forced white, with `text-shadow:0 1px 8px rgba(0,0,0,.8)`.

**≤ 760px:** two columns. The main photo spans both columns at 4:3, and the two smaller photos sit side by side underneath as squares (1:1).

Touch devices have no hover, so photos stay black and white on phones. That's intended.

### 6.6 Three pillars (`#pillars`, white section)

White background, black text, padding `clamp(80px,10vw,140px)` top and bottom.

- **Heading row** (flex, space-between, aligned to the bottom, wraps, 56px below): headline **Three pillars.** on the left, label **Everything we do fits one of these** on the right.
- **Grid**: 3 equal columns with a 2px black top border. Each column has a 1px `--line-l` right border (none on the last), padding `28px 28px 8px 0`, plus 28px of left padding on columns 2 and 3. Each column is `.reveal`.

| Number (13px, 700, letter-spacing .2em) | Name (Playfair) | List items (15px, 10px vertical padding, 1px `--line-l` bottom border) |
|---|---|---|
| **01** | **Learn** | Licensing help · Safety education · Gear guidance · Maintenance workshops |
| **02** | **Connect** | Socials and bike nights · Mentorship · An inclusive community |
| **03** | **Explore** | A safe space to talk bikes · Financial help to learn more about the moto scene · Knowledge sharing |

**≤ 820px:** columns stack. Each pillar gets `28px 0 8px` padding and a bottom border instead of a right border, and the last list item in each loses its border.

### 6.7 Events (`#events`)

Black, padding `clamp(80px,10vw,140px)` top and bottom.

**a) Heading row** (same pattern as pillars, 48px below): **Upcoming events.** with the label **What's next**.

**b) Upcoming log** (`.log`, 2px white top border). Each row is a 4-column grid (`140px 1fr 1fr 110px`), 20px gap, aligned on the text baseline, 22px vertical padding, 1px `--line` bottom border. On hover a row slides 10px right (`padding-left`, .25s).

| Date (`.d`, 14px 700 uppercase, letter-spacing .06em) | Name (`h4`, Playfair) | Detail (15px `#cfcfcf`) + small line (13px `--mute`) | Tag (`.p`: 11px 700 uppercase, letter-spacing .24em, 1px `--line` border, `6px 10px`, right-aligned) |
|---|---|---|---|
| **Dec 28** | **Team applications open** | Winter term / *Join the MOTORLOO team* | **Club** |
| **TBA** (class `tbc`, `--mute-d`) | **Winter term events** | Dates coming soon / *Announced on Discord and Instagram first* | **Soon** |

**c) Past events subheading** (`.subhead`: flex, space-between, aligned to the bottom, top margin `clamp(72px,9vw,120px)`, 32px below): Playfair `h3` **Past events** (size `clamp(34px,4.4vw,60px)`) with the label **What we've been up to**.

**d) Featured card: Bike Night** (`article.feature`, 1px `--line` border, 56px bottom margin)

- **Photo** across the full card width. Height `clamp(260px,46vw,580px)`. `photo-bike-night-group.jpg` fills it (`object-fit:cover; object-position:50% 32%`), black and white by default, **colour on hover** over the photo, and a gentle zoom to `scale(1.04)` when you hover anywhere on the card.
- **Body** below it, padding `clamp(28px,4vw,52px)`. On desktop it's a 2-column grid (`1fr 1.2fr`), column gap `clamp(28px,5vw,72px)`, row gap 18px:
  - **Left column**, stacked:
    1. Pill **Just happened**: white background, black 11px, weight 700, uppercase, letter-spacing .24em, padding `7px 12px`, only as wide as its text.
    2. Title **Bike Night** (Playfair, `clamp(48px,6vw,84px)`).
    3. Location block: label **Where** (11px, letter-spacing .3em, uppercase, `--mute`, on its own line), then **PSE, Engineering (formerly E7)** at 18px.
  - **Right column:** the paragraph spans rows 1–3 and sits at the bottom of them; the button sits in row 4.
    > UW's first-ever on-campus bike meet. Our latest bike night brought members and their bikes into the engineering building for a night of hanging out, checking out each other's rides, and talking bikes. Thanks to everyone who came out. Watch Discord and Instagram for the next one.
  - Button: **See it on Instagram**, solid → `https://www.instagram.com/uw.motorloo/`
- **≤ 900px:** the body stacks in source order (pill, title, location, paragraph, button), and the photo zooms in to `scale(1.4)` from origin `50% 30%` so the bikes and people fill the frame.

**e) Past log** (same row design as b):

| Date | Name | Detail / small line | Tag |
|---|---|---|---|
| **Nov 2026** | **Bike Night** | PSE, Engineering / *Formerly E7* | **Connect** |
| **Jul 23** | **Chain Cleaning Workshop** | With Zdeno Cycle / *1495 Victoria St N, Kitchener* | **Learn** |
| **Mar 27** | **Szn Opener** | Our first-ever social / *Games, food and drinks* | **Connect** |
| **Earlier** (`tbc`) | **Bikes & BBQ** | Columbia Lake fire pit / *Social meetup* | **Connect** |
| **Earlier** (`tbc`) | **Bikes A–Z** | Beginner intro workshop / *Start here if you're new* | **Learn** |
| **Earlier** (`tbc`) | **Club Fair** | Recruitment booth / *Come say hi next term* | **Connect** |

**≤ 760px**, both logs: each row becomes 2 columns (`1fr auto`, gap `6px 16px`). The date and tag share the first line (tag on the right), then the name and the detail each run the full width underneath.

### 6.8 FAQ (`#faq`, white section)

White, padding `clamp(80px,10vw,140px)` top and bottom. On desktop it's 2 columns (`1fr 1.4fr`), gap `clamp(32px,6vw,96px)`.

- **Left:** headline, three lines with `<br>`: **Frequently / Asked / Questions.** (size `clamp(40px,5vw,72px)`).
- **Right:** three native `<details>` accordions. The first has a 2px black top border; every one has a 1px `--line-l` bottom border.
  - Question (`summary`): 18px weight 700, 22px vertical padding, the question on the left and a Playfair **+** (28px) on the right. The default browser marker is hidden. When open, the + rotates 45° into an × (.25s).
  - Answer: `#333` text, max width 60ch, 22px below.

| Question | Answer |
|---|---|
| **Do I need a motorcycle?** | No. MOTORLOO is open to riders, aspiring riders, and anyone who's into bikes. Plenty of members don't own one yet. |
| **Do I need a licence?** | No. If you're working toward one, that's exactly what our Learn pillar is for: licensing help, safety education, and gear guidance. |
| **How do I hear about events?** | Join the Discord and follow @uw.motorloo on Instagram. Events get announced on both, usually on Instagram stories too. |

(There used to be a fourth question about rides. It was removed on purpose; don't add it back.)

**≤ 820px:** one column, with the **headline centred**. The questions stay left-aligned so they line up with their + icons.

### 6.9 Join (`#join`)

Black, centred text, padding `clamp(100px,14vw,200px)` on top and `clamp(60px,8vw,100px)` on the bottom.

1. Giant headline (`.reveal`): **Pull** in solid white, then **up.** outlined (transparent fill, 2px white stroke). Size `clamp(72px,16vw,240px)`, `line-height:.85`, `padding-bottom:.14em` so descenders don't touch the line below.
2. Subline (`.reveal`, max 520px, 18px `#cfcfcf`, margin `28px auto 36px`):
   > Next bike night, next workshop, next late-night parking-lot hangout. It all gets announced on Discord first.
3. Buttons (centred, `.reveal`): **Join our Discord** (solid → `https://linktr.ee/uw.motorloo`), then **Follow on Instagram** (outline → `https://www.instagram.com/uw.motorloo/`).
4. **Link tiles** (`.links`, `.reveal`): top margin `clamp(64px,8vw,110px)`, 1px `--line` top border, left-aligned text. **4 across on desktop**, each with a 1px `--line` right border (none on the last). Each tile is a link with padding `28px 24px`, a 20px bold title and a 14px `--mute` line below (6px gap). On hover the background turns `#111`.

| Title | Line below | Link |
|---|---|---|
| **Discord ↗** | Announcements, chat and event sign-ups | `https://linktr.ee/uw.motorloo` |
| **Instagram ↗** | @uw.motorloo | `https://www.instagram.com/uw.motorloo/` |
| **WUSA ↗** | Our official club page | `https://clubs.wusa.ca/club/474` |
| **LinkedIn ↗** | Team news and exec roles | `https://www.linkedin.com/company/motorloo` |

- **≤ 1000px:** a 2 × 2 grid. Every tile gets a bottom border, and every second tile loses its right border.
- **≤ 760px:** one column, with no right borders and a bottom border on every tile.

### 6.10 Footer

A 1px `--line` top border. Padding is 28px top and 28px plus the safe-area inset at the bottom. Inside `.wrap`: flex, space-between, centred vertically, 20px gap, wraps, 13px `--mute`.

- Left: **MOTORLOO · University of Waterloo's Motorcycle Club · WUSA**
- Right: **made with 🤍 and tokens**

On narrow screens the two lines wrap, with "made with 🤍 and tokens" under the club line. (An older version had a barcode graphic here. It was removed on purpose; don't add it back.)

### 6.11 Things that must *not* be in the build

- No "Wrench AI" section, nav link or ticker item (removed on purpose).
- No barcode graphic anywhere.
- No FAQ question about rides.
- No controls to switch the 3D object, finish or title style. The site always shows the **logo**, in **chrome**, with a **solid** masthead.

### 6.12 Desktop-only mobile preview (keep it for the demo)

A tool for reviewers. It's part of the current artifact, so it's in the demo too.

- The **Desktop / Mobile** switch in the header (section 6.1) shows only above 900px wide and with a fine pointer such as a mouse.
- Clicking **Mobile** opens a full-screen overlay (`.phonebox`, z-index 45, under the header so the switch stays clickable, `padding-top:64px`, background `rgba(10,10,10,.92)` with a 6px blur). It also stops the page behind it from scrolling.
- In the centre there's a **phone frame**: 414 × 868, 12px padding, `border-radius:52px`, `#1a1a1a` body, 1px `#3a3a3a` border, a large soft shadow. Inside it is a 390 × 844 `<iframe>` with `border-radius:40px`, loading this same page with the hash `#mobile-preview`. The iframe is only created the first time someone opens the preview.
- The frame shrinks to fit: `scale = min(1, (innerHeight−104)/868, (innerWidth−40)/414)`, recalculated on resize.
- A label in the bottom-left reads **Mobile preview · 390 × 844 · scroll inside the phone**.
- **To close:** click **Desktop**, click the dark area outside the phone, or press **Esc**.
- Inside the iframe, the `#mobile-preview` hash adds `.preview-mode` to `<html>`, which hides the switch. Because the iframe is 390px wide, every ≤ 820px rule applies, so the 3D logo just spins and can't be dragged.

---

## 7. The 3D chrome logo (hero)

Built with **three.js r160** (`0.160.0`) from jsDelivr through an import map, with `OrbitControls` and `RoomEnvironment` from `examples/jsm`. The full code is Appendix C, part 2. Here's what it does:

- **Renderer:** WebGL, antialiased, transparent background. Pixel ratio capped at 2. `ACESFilmicToneMapping`, `SRGBColorSpace` output. The canvas fills `#stage`.
- **Lighting and reflections:** `RoomEnvironment` processed by `PMREMGenerator` (blur 0.04) as the scene's environment, which gives the chrome its reflections. Two directional lights: a key light (white, intensity 2.2, at (4, 5, 6)) and a rim light (white, 1.6, at (−5, 2, −5)).
- **Camera:** perspective, 32° field of view, at (0, 0.4, 10).
- **Shape:** 83 traced 2D points of the logo stroke (the `LOGO` array in Appendix C). Units are scaled so the logo is about 4.26 wide and centred at the origin.
  - Smoothing: 5 passes, each point = 0.5 × itself + 0.25 × each neighbour, with the endpoints fixed.
  - Then a `CatmullRomCurve3` (centripetal), and a `TubeGeometry` with 600 segments, radius **0.15** and 40 radial segments. Spheres of the same radius cap both ends.
- **Material:** `MeshPhysicalMaterial({color:0xffffff, metalness:1, roughness:0.08})`, which is mirror-like chrome.
- **Motion:**
  - It spins on its own: `OrbitControls.autoRotate` at speed 3.2, with damping. Zoom and pan are off, and the vertical orbit is limited to between 0.3π and 0.62π.
  - On desktop you can drag to spin it. On mobile and touch devices the canvas has `pointer-events:none`, so it just spins and swipes scroll the page.
  - It eases in on load (scale goes from 0 to 1).
  - It bobs gently: `y += sin(t·1.2)·0.08`.
  - Scrolling links to it. With `sp = min(1, scrollY/innerHeight)`: the scale shrinks by up to 25%, it tilts toward the viewer (`rotation.x = sp·0.9`), and it rises (`y += sp·1.2`).
  - Below 820px it sits 0.6 higher and is sized to 90% of the view width (62% on desktop), capped at 1.1 × the view height, and divided by 4.6.
- **Performance:** an `IntersectionObserver` pauses rendering while the hero is off screen.
- **Reduced motion:** no auto-spin and no bob.
- **Fallback:** if creating the WebGL renderer throws, or `window.__3dok` isn't set after 4 seconds, `body.no3d` shows the flat logo flipping (section 6.2).

---

## 8. JavaScript behaviour summary

| Script | Does |
|---|---|
| Inline in `<head>` | Adds the `js` class to `<html>` so `.reveal` elements start hidden |
| Ticker | Duplicates `#track` so the loop is seamless |
| `fitMast()` | Measures "MOTORLOO" at 100px, sets its size so it's 94% of the viewport width (max 330px), and adds `.fit`. Runs after fonts load, on resize, and after 1.5s |
| Reveal | `IntersectionObserver` (threshold .12, rootMargin `0px 0px -6% 0px`) adds `.in` once. Staggers siblings by 80ms (cycling every 4) when a parent has more than one `.reveal`. If `IntersectionObserver` is missing, it shows everything |
| 3D fallback timer | After 4s, adds `no3d` to `<body>` unless `window.__3dok` is set |
| `hero3d.js` | Section 7 |
| `preview.js` | Section 6.12 |

---

## 9. Accessibility

- Proper landmarks: `header`, `nav` (aria-label `Main`), `main`, `section`s with ids, `footer`.
- There's one `h1` (the masthead). Section headlines are `h2`. The pillar names, feature title and "Past events" are `h3`, and event names are `h4`.
- The ticker is `aria-hidden`. The 3D stage is `role="img"` with a label. The header logo image is decorative (`alt=""`) because the link has an aria-label.
- `prefers-reduced-motion: reduce` turns off smooth scrolling, the reveal animations, the ticker, the notice sway and blink, the 3D auto-spin and the bob, and the fallback flip.
- Every interactive element has a visible `:focus-visible` outline.
- The site respects iOS safe-area insets (`viewport-fit=cover` plus `env(safe-area-inset-*)` on the header, hero and footer).

---

## 10. Every link on the page

| Where | Label | URL |
|---|---|---|
| Header | Join | https://linktr.ee/uw.motorloo |
| Hero | Instagram | https://www.instagram.com/uw.motorloo/ |
| Hero | LinkedIn | https://www.linkedin.com/company/motorloo |
| Hero | Join our Discord | https://linktr.ee/uw.motorloo |
| About | WUSA-registered club | https://clubs.wusa.ca/club/474 |
| Bike Night card | See it on Instagram | https://www.instagram.com/uw.motorloo/ |
| Join | Join our Discord | https://linktr.ee/uw.motorloo |
| Join | Follow on Instagram | https://www.instagram.com/uw.motorloo/ |
| Join tiles | Discord ↗ | https://linktr.ee/uw.motorloo |
| Join tiles | Instagram ↗ | https://www.instagram.com/uw.motorloo/ |
| Join tiles | WUSA ↗ | https://clubs.wusa.ca/club/474 |
| Join tiles | LinkedIn ↗ | https://www.linkedin.com/company/motorloo |
| Internal | About / Events / FAQ / Scroll / brand | `#about`, `#events`, `#faq`, `#about`, `#top` |

The original Discord invite (`https://discord.com/invite/vAcrX2A7Tb`) is **not** used right now. Every "Discord" link goes to the Linktree on purpose.

---

## 11. Page metadata

- `<html lang="en">`, `<meta charset="utf-8">`
- `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`
- `<title>MOTORLOO</title>`
- Optional for the demo, and not in the artifact: a favicon made from `logo.png`, and Open Graph tags (title "MOTORLOO", description = the About lede, image = `photo-bike-night-group.jpg`).

---

## 12. Acceptance checklist

Compare the build side by side with `reference-index.html`.

**Desktop (1440 × 900):**
- [ ] The fixed glass header shows the logo and MOTORLOO, the Desktop/Mobile switch, About, Events, FAQ and a white Join button
- [ ] "MOTORLOO" fills about 94% of the width behind a spinning chrome logo that you can drag
- [ ] The white notice pill is rounded, sways slightly and nonstop, and its dot blinks
- [ ] Hero footer: the copy on the left, a dripping "Scroll" cue in the centre, and Instagram, LinkedIn and Join our Discord on the right
- [ ] The ticker scrolls with no visible seam, and the ✦ separators are outlined
- [ ] About: two top-aligned columns, the headline on exactly 2 lines, and the note under the headline
- [ ] Gallery: one big photo with two stacked photos, black and white with white captions, and colour plus a slight zoom on hover
- [ ] White pillars section with 01, 02 and 03 and the hairline dividers
- [ ] Events: an Upcoming log with 2 rows, the "Past events" subhead, the Bike Night card with a full-width photo above a 2-column body, then 6 past rows
- [ ] White FAQ with 3 questions, and the + turns into × when a question opens
- [ ] "Pull **up.**" with "up." outlined, 2 buttons, and 4 link tiles in one row
- [ ] Footer: the club line on the left, "made with 🤍 and tokens" on the right
- [ ] Clicking Mobile opens the phone frame, and Esc, Desktop or clicking outside closes it

**1100 × 700:** About still shows no empty space above the headline. The Join tiles show 4 across (2 × 2 only at 1000px or below).

**Mobile (390 × 844 and 360 × 780):**
- [ ] The header shows only the logo, MOTORLOO and Join, with no preview switch
- [ ] The logo spins on its own, can't be dragged, and swiping over it scrolls the page
- [ ] The notice pill wraps to 2 lines with 24px corners
- [ ] Hero footer is centred, with Instagram and LinkedIn side by side and Join our Discord underneath, and no scroll cue
- [ ] About is centred, the headline stays on 2 lines, and the note sits after the paragraph
- [ ] Gallery: the big photo at 4:3, then two squares
- [ ] Pillars are stacked
- [ ] Bike Night photo is zoomed in, and the body stacks
- [ ] Event rows show the date and tag on one line, with the name and detail below
- [ ] FAQ heading centred, questions left-aligned
- [ ] Join tiles in a single column
- [ ] No horizontal scrolling anywhere

**General:**
- [ ] With reduced motion on, nothing animates and everything is visible
- [ ] With WebGL off, the flat logo shows and flips
- [ ] No errors in the browser console
- [ ] Every link in section 10 goes where the table says

---

## 13. Content notes for the club (don't change these in the build)

These are open content questions. Build exactly what's written above, and change them only if the club asks:

- The "Join our Discord" buttons and the Discord tile go to the Linktree.
- The Bike Night date shows as "Nov 2026" (no exact day). Three past events show "Earlier" because their dates aren't confirmed.
- "UW's first-ever on-campus bike meet" is a public claim. The club should confirm it.
- The About note says the club doesn't organize rides. The rides FAQ was removed, so the club may want this note changed too.

---

# Appendices: exact source

These appendices are the exact code from the live artifact, with image data swapped for `assets/` paths. When the prose above and the code disagree, **the code wins**.

## Appendix A: `css/styles.css` (verbatim)

```css
:root{
  --black:#000; --white:#fff; --mute:#9a9a9a; --mute-d:#5c5c5c; --line:#2a2a2a; --line-l:#d6d6d6;
  --serif:'Playfair Display',Georgia,serif;
  --sans:'Open Sans','Helvetica Neue',Helvetica,sans-serif;
  --pad:clamp(20px,4vw,48px); --max:1240px;
}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--black);color:var(--white);font-family:var(--sans);font-size:16px;line-height:1.6;
  padding-bottom:env(safe-area-inset-bottom,0px);overflow-x:hidden}
img{display:block;max-width:100%}
a{color:inherit}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0}
:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.wrap{max-width:var(--max);margin:0 auto;padding:0 var(--pad)}
.tag{font-size:11px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:var(--mute);margin:0}
.serif{font-family:var(--serif);font-weight:900;letter-spacing:-.06em;line-height:.95;margin:0}
.h2{font-size:clamp(44px,7vw,96px)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 24px;font-weight:700;text-decoration:none;border:2px solid currentColor;transition:background .2s,color .2s}
.btn.solid{background:var(--white);color:var(--black);border-color:var(--white)}
.btn:hover{background:var(--white);color:var(--black)}
.btn.solid:hover{background:transparent;color:var(--white)}
.light .btn.solid{background:var(--black);color:var(--white);border-color:var(--black)}
.light .btn:hover{background:var(--black);color:var(--white)}

/* reveal on scroll */
.js .reveal{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
.js .reveal.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.js .reveal{opacity:1;transform:none;transition:none}}

/* header */
.top{position:fixed;top:0;left:0;right:0;z-index:50;padding-top:env(safe-area-inset-top,0px);background:rgba(0,0,0,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;height:64px}
.brand{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.04em;text-decoration:none}
.brand img{width:36px;height:36px;border-radius:50%;background:#fff}
.nav{display:flex;align-items:center;gap:26px;font-weight:600;font-size:14px}
.nav a{text-decoration:none;opacity:.8}
.nav a:hover{opacity:1;text-decoration:underline;text-underline-offset:6px}
.nav .cta{opacity:1;background:var(--white);color:var(--black);padding:9px 16px}
.nav .cta:hover{text-decoration:none}
@media (max-width:720px){.nav a:not(.cta){display:none}}

/* ---------- hero ---------- */
.hero{position:relative;height:100vh;height:100svh;min-height:600px;display:flex;flex-direction:column;overflow:hidden;padding-top:calc(64px + env(safe-area-inset-top,0px))}
.hero > .wrap{width:100%}
.meta{position:relative;z-index:4;display:flex;justify-content:space-between;padding-top:14px}
.notice{position:relative;z-index:4;display:table;margin:20px auto 0;padding:10px 18px 10px 16px;max-width:calc(100% - 2 * var(--pad));
  text-align:center;font-size:15px;font-weight:600;line-height:1.4;color:var(--black);background:var(--white);
  border-radius:999px;box-shadow:0 8px 28px rgba(255,255,255,.14);transform-origin:50% 50%;animation:jiggle 2.6s ease-in-out infinite alternate}
.notice::before{content:"";display:inline-block;width:8px;height:8px;margin-right:10px;border-radius:50%;background:var(--black);vertical-align:1px;animation:blink 1.6s ease-in-out infinite}
@keyframes jiggle{from{transform:rotate(-.7deg)}to{transform:rotate(.7deg)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.notice,.notice::before{animation:none}}
@media (max-width:820px){.notice{font-size:14px;margin-top:14px;border-radius:24px;padding:10px 18px}}
.mast{position:absolute;left:0;right:0;top:50%;transform:translateY(-56%);z-index:1;margin:0;text-align:center;
  font-family:var(--serif);font-weight:900;letter-spacing:-.075em;line-height:.9;white-space:nowrap;font-size:18vw;
  user-select:none;pointer-events:none;visibility:hidden}
.mast.fit{visibility:visible}
#stage{position:absolute;inset:0;z-index:2;cursor:grab;touch-action:pan-y}
#stage:active{cursor:grabbing}
/* phones and tablets: the logo just spins, touches pass straight through to the page */
@media (max-width:820px),(pointer:coarse){#stage{pointer-events:none;cursor:auto}}
#stage canvas{display:block;width:100%!important;height:100%!important}
.fallback{position:absolute;inset:0;z-index:2;display:none;align-items:center;justify-content:center}
.fallback img{width:min(40vw,320px);border-radius:50%;background:#fff;animation:flip 8s linear infinite}
@keyframes flip{to{transform:rotateY(360deg)}}
.no3d .fallback{display:flex}
.hero-foot{position:relative;z-index:4;margin-top:auto;display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:24px;padding-bottom:28px}
.hero-foot .copy{max-width:340px}
.hero-foot .copy p:last-child{margin:10px 0 0;font-size:15px}
.ctas{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}
.cue{display:flex;flex-direction:column;align-items:center;gap:10px;text-decoration:none}
.cue .line{width:1px;height:44px;background:linear-gradient(var(--white),transparent);animation:drip 2s ease-in-out infinite}
@keyframes drip{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
@media (max-width:820px){
  .hero-foot{grid-template-columns:1fr;justify-items:center;text-align:center}
  .hero-foot .cue{display:none}.ctas{justify-content:center}
  .meta span+span{display:none}
  .mast{top:40%;transform:translateY(-50%)}
}

/* ticker */
.ticker{border-block:1px solid var(--line);overflow:hidden;white-space:nowrap;padding:18px 0}
.ticker .track{display:inline-flex;animation:tick 28s linear infinite}
.ticker span{font-family:var(--serif);font-weight:900;letter-spacing:-.04em;font-size:clamp(28px,4vw,48px);padding-right:.6em}
.ticker span.o{color:transparent;-webkit-text-stroke:1px var(--white)}
@keyframes tick{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.ticker .track{animation:none}}

/* about */
section{scroll-margin-top:72px}
.about{padding:clamp(72px,9vw,128px) 0 clamp(56px,7vw,88px)}
.about .grid{display:grid;grid-template-columns:1.3fr 1fr;gap:clamp(32px,6vw,96px);align-items:start}
.about .lede{font-size:clamp(19px,1.8vw,23px);line-height:1.5;margin:0 0 18px}
.about p{color:#cfcfcf;margin:0 0 14px}
.inline-link{color:var(--white);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;transition:text-decoration-thickness .2s}
.inline-link:hover{text-decoration-thickness:2px}
.note{display:inline-block;margin-top:10px;border:1px solid var(--line);padding:10px 14px;font-size:13px;color:var(--mute)}
@media (max-width:820px){.about .grid{grid-template-columns:1fr}}
.about-title{font-size:clamp(38px,5.2vw,80px);line-height:1.02;letter-spacing:-.045em}
.about-title span{display:block;white-space:nowrap}
.about-note{margin-top:28px}
@media (max-width:820px){.about-note{display:none}}
.about .grid > div:last-child .note{display:none}
@media (max-width:820px){.about .grid > div:last-child .note{display:inline-block}}

.gallery{display:grid;grid-template-columns:1.55fr 1fr;grid-template-rows:1fr 1fr;gap:10px;aspect-ratio:2 / 1;margin-bottom:clamp(40px,6vw,80px)}
.gallery figure{position:relative;margin:0;overflow:hidden;background:#111}
.gallery .g-main{grid-row:1 / span 2}
.gallery img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05);transition:filter .6s ease,transform 1.2s cubic-bezier(.2,.7,.2,1)}
.gallery figure:hover img{filter:none;transform:scale(1.03)}
.gallery figcaption{position:absolute;left:14px;bottom:12px;z-index:1;color:#fff!important;text-shadow:0 1px 8px rgba(0,0,0,.8)}
.gallery figure::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 60%,rgba(0,0,0,.55));pointer-events:none}
@media (max-width:760px){.gallery{grid-template-columns:1fr 1fr;grid-template-rows:auto auto;aspect-ratio:auto}.gallery .g-main{grid-row:auto;grid-column:1 / -1;aspect-ratio:4 / 3}.gallery figure:not(.g-main){aspect-ratio:1 / 1}}

/* pillars (light section) */
.light{background:var(--white);color:var(--black)}
.light .tag{color:var(--mute-d)}
.pillars{padding:clamp(80px,10vw,140px) 0}
.pillars .head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:56px;flex-wrap:wrap}
.pgrid{display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid var(--black)}
.pillar{padding:28px 28px 8px 0;border-right:1px solid var(--line-l)}
.pillar+.pillar{padding-left:28px}
.pillar:last-child{border-right:0}
.pillar .num{font-size:13px;font-weight:700;letter-spacing:.2em}
.pillar h3{font-family:var(--serif);font-weight:900;letter-spacing:-.05em;font-size:clamp(40px,4.4vw,60px);line-height:1;margin:18px 0 16px}
.pillar ul{list-style:none;margin:0;padding:0}
.pillar li{padding:10px 0;border-bottom:1px solid var(--line-l);font-size:15px}
@media (max-width:820px){.pgrid{grid-template-columns:1fr}.pillar li:last-child{border-bottom:0}.pillar,.pillar+.pillar{padding:28px 0 8px;border-right:0;border-bottom:1px solid var(--line-l)}}

/* events */
.events{padding:clamp(80px,10vw,140px) 0}
.events .head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:48px}
.subhead{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin:clamp(72px,9vw,120px) 0 32px}
.subhead h3{font-size:clamp(34px,4.4vw,60px)}
.feature{display:grid;grid-template-columns:1fr;border:1px solid var(--line);margin-bottom:56px}
.feature .pic{position:relative;height:clamp(260px,46vw,580px);overflow:hidden}
.feature .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 32%;filter:grayscale(1) contrast(1.05);transition:filter .6s ease,transform 1.2s cubic-bezier(.2,.7,.2,1)}
.feature .pic:hover img{filter:none}
.feature:hover .pic img{transform:scale(1.04)}
.feature .body{padding:clamp(28px,4vw,52px);display:grid;grid-template-columns:1fr 1.2fr;column-gap:clamp(28px,5vw,72px);row-gap:18px;align-items:start}
.feature .body > *{grid-column:1}
.feature .body > p:not(.where),.feature .body .foot{grid-column:2}
.feature .body > p:not(.where){grid-row:1 / span 3;align-self:end}
.feature .body .foot{grid-row:4}
.pill{align-self:flex-start;justify-self:start;background:var(--white);color:var(--black);font-size:11px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;padding:7px 12px}
.feature h3{font-family:var(--serif);font-weight:900;letter-spacing:-.06em;line-height:.95;font-size:clamp(48px,6vw,84px);margin:0}
.feature .where{font-size:18px;margin:0}
.feature .where b{display:block;font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:var(--mute);margin-bottom:6px}
.feature p{color:#cfcfcf;margin:0}
.feature .foot{margin-top:auto;display:flex;gap:10px;flex-wrap:wrap}
@media (max-width:900px){.feature .body{display:flex;flex-direction:column}.feature .pic img,.feature:hover .pic img{transform:scale(1.4);transform-origin:50% 30%}}

.log{border-top:2px solid var(--white)}
.row{display:grid;grid-template-columns:140px 1fr 1fr 110px;gap:20px;align-items:baseline;padding:22px 0;border-bottom:1px solid var(--line);transition:padding .25s}
.row:hover{padding-left:10px}
.row .d{font-weight:700;font-size:14px;letter-spacing:.06em;text-transform:uppercase}
.row .d.tbc{color:var(--mute-d)}
.row h4{font-family:var(--serif);font-weight:900;letter-spacing:-.04em;font-size:clamp(24px,2.6vw,32px);line-height:1.05;margin:0}
.row .w{color:#cfcfcf;font-size:15px}
.row .w small{display:block;color:var(--mute);font-size:13px}
.row .p{justify-self:end;font-size:11px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;border:1px solid var(--line);padding:6px 10px}
@media (max-width:760px){.row{grid-template-columns:1fr auto;gap:6px 16px}.row .d{order:-1}.row h4,.row .w{grid-column:1/-1}.row .p{grid-row:1;grid-column:2}}

/* faq */
.faq{padding:clamp(80px,10vw,140px) 0}
.faq .grid{display:grid;grid-template-columns:1fr 1.4fr;gap:clamp(32px,6vw,96px)}
details{border-bottom:1px solid var(--line-l)}
details:first-of-type{border-top:2px solid var(--black)}
summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:16px;padding:22px 0;font-weight:700;font-size:18px}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-family:var(--serif);font-size:28px;line-height:.8;transition:transform .25s}
details[open] summary::after{transform:rotate(45deg)}
details p{margin:0 0 22px;color:#333;max-width:60ch}
.faq .h2{font-size:clamp(40px,5vw,72px)}
@media (max-width:820px){.faq .grid{grid-template-columns:1fr}}
/* phones: centre the About and FAQ headings and copy */
@media (max-width:820px){.about .grid{text-align:center}.faq .grid > div:first-child{text-align:center}}

/* join */
.join{position:relative;padding:clamp(100px,14vw,200px) 0 clamp(60px,8vw,100px);overflow:hidden;text-align:center}
.join .big{font-size:clamp(72px,16vw,240px);line-height:.85;padding-bottom:.14em}
.join .big .o{color:transparent;-webkit-text-stroke:2px var(--white)}
.join p.sub{max-width:520px;margin:28px auto 36px;color:#cfcfcf;font-size:18px}
.join .ctas{justify-content:center}
.links{display:grid;grid-template-columns:repeat(4,1fr);margin-top:clamp(64px,8vw,110px);border-top:1px solid var(--line);text-align:left}
.links a{display:flex;flex-direction:column;gap:6px;padding:28px 24px;text-decoration:none;border-right:1px solid var(--line);transition:background .2s}
.links a:last-child{border-right:0}
.links a:hover{background:#111}
.links b{font-size:20px}
.links span{color:var(--mute);font-size:14px}
@media (max-width:1000px){.links{grid-template-columns:repeat(2,1fr)}.links a{border-bottom:1px solid var(--line)}.links a:nth-child(2n){border-right:0}}
@media (max-width:760px){.links{grid-template-columns:1fr}.links a{border-right:0;border-bottom:1px solid var(--line)}}

footer{border-top:1px solid var(--line);padding:28px 0 calc(28px + env(safe-area-inset-bottom,0px))}
footer .wrap{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;font-size:13px;color:var(--mute)}
.made{font-size:13px;color:var(--mute)}

/* desktop-only: preview the site in a phone frame */
.viewswitch{display:flex;border:1px solid #444;margin-right:6px}
.viewswitch button{padding:7px 11px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);min-height:34px}
.viewswitch button[aria-pressed="true"]{background:#fff;color:#000}
@media (max-width:900px),(pointer:coarse){.viewswitch{display:none}}
.preview-mode .viewswitch{display:none}
.phonebox{position:fixed;inset:0;z-index:45;padding-top:64px;display:none;align-items:center;justify-content:center;background:rgba(10,10,10,.92);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.phonebox.open{display:flex}
.phone{width:414px;height:868px;padding:12px;border-radius:52px;background:#1a1a1a;border:1px solid #3a3a3a;box-shadow:0 30px 80px rgba(0,0,0,.6);transform-origin:center;flex-shrink:0}
.phone iframe{width:390px;height:844px;border:0;border-radius:40px;background:#000;display:block}
.phonebox .hint{position:absolute;left:24px;bottom:24px;max-width:260px}
```

## Appendix B: `index.html` (verbatim markup, split into separate files)

This is the full page markup. Compared with the artifact, the only changes are that the stylesheet and three of the scripts are external files, and the images point to `assets/`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>MOTORLOO</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Playfair+Display:wght@900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/styles.css">
<script>document.documentElement.classList.add('js')</script>
<script type="importmap">
{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
}}
</script>
</head>
<body>

<header class="top">
  <div class="wrap">
    <a class="brand" href="#top" aria-label="MOTORLOO, back to top"><img alt="" src="assets/logo.png">MOTORLOO</a>
    <nav class="nav" aria-label="Main">
      <div class="viewswitch" role="group" aria-label="Preview size"><button type="button" data-view="desktop" aria-pressed="true">Desktop</button><button type="button" data-view="mobile" aria-pressed="false">Mobile</button></div>
      <a href="#about">About</a><a href="#events">Events</a><a href="#faq">FAQ</a>
      <a class="cta" href="https://linktr.ee/uw.motorloo">Join</a>
    </nav>
  </div>
</header>

<main>
<!-- HERO -->
<section class="hero" id="top">
  <div class="wrap meta"><span class="tag">University of Waterloo</span><span class="tag">Learn · Connect · Explore</span></div>
  <p class="notice">Interested in joining our team? Applications for the Winter term open December 28th.</p>
  <h1 class="mast" id="mast">MOTORLOO</h1>
  <div id="stage" role="img" aria-label="The MOTORLOO logo in chrome, spinning."></div>
  <div class="fallback"><img alt="MOTORLOO logo" src="assets/logo.png"></div>
  <div class="wrap hero-foot">
    <div class="copy">
      <p class="tag">Riders, aspiring riders &amp; enthusiasts</p>
      <p>Waterloo's motorcycle community. Licensing help, maintenance workshops, bike nights, and people who get it.</p>
    </div>
    <a class="cue" href="#about"><span class="tag">Scroll</span><span class="line"></span></a>
    <div class="ctas">
      <a class="btn" href="https://www.instagram.com/uw.motorloo/">Instagram</a>
      <a class="btn" href="https://www.linkedin.com/company/motorloo" data-linkedin>LinkedIn</a>
      <a class="btn solid" href="https://linktr.ee/uw.motorloo">Join our Discord</a>
    </div>
  </div>
</section>

<div class="ticker" aria-hidden="true"><div class="track" id="track">
  <span>Learn</span><span class="o">✦</span><span>Connect</span><span class="o">✦</span><span>Explore</span><span class="o">✦</span><span>Bike nights</span><span class="o">✦</span><span>Workshops</span><span class="o">✦</span>
</div></div>

<!-- ABOUT -->
<section class="about" id="about">
  <div class="wrap grid">
    <div class="reveal">
      <p class="tag">About the club</p>
      <h2 class="serif h2 about-title" style="margin-top:20px"><span>Two wheels.</span> <span>One community.</span></h2>
      <span class="note about-note">Appreciation and education. The club itself doesn't organize rides.</span>
    </div>
    <div class="reveal">
      <p class="lede">MOTORLOO gives University of Waterloo students the space, support, and community to explore the world of motorcycles safely and responsibly.</p>
      <p>Whether you've ridden for years, you're working toward your licence, or you just like bikes, you belong here. We're a <a class="inline-link" href="https://clubs.wusa.ca/club/474">WUSA-registered club</a>, founded by students who wanted somewhere to learn, wrench, and hang out with other people who love motorcycles.</p>
      <span class="note">Appreciation and education. The club itself doesn't organize rides.</span>
    </div>
  </div>
</section>

<div class="wrap">
  <div class="gallery reveal" aria-label="Photos of members' bikes">
    <figure class="g-main"><img src="assets/photo-pse-closeup.jpg" alt="A row of members' motorcycles parked inside the engineering building, by the Student Design Centre"><figcaption class="tag">Bike Night · PSE</figcaption></figure>
    <figure><img src="assets/photo-solar-canopy.jpg" alt="Members' motorcycles parked at night under the solar-panel canopy on campus"><figcaption class="tag">Solar canopy, after dark</figcaption></figure>
    <figure><img src="assets/photo-members-lineup.jpg" alt="Members' motorcycles lined up in a row inside the engineering building" style="object-position:50% 58%"><figcaption class="tag">Members' bikes</figcaption></figure>
  </div>
</div>

<!-- PILLARS -->
<section class="light pillars" id="pillars">
  <div class="wrap">
    <div class="head reveal">
      <h2 class="serif h2">Three pillars.</h2>
      <p class="tag">Everything we do fits one of these</p>
    </div>
    <div class="pgrid">
      <div class="pillar reveal">
        <span class="num">01</span>
        <h3>Learn</h3>
        <ul><li>Licensing help</li><li>Safety education</li><li>Gear guidance</li><li>Maintenance workshops</li></ul>
      </div>
      <div class="pillar reveal">
        <span class="num">02</span>
        <h3>Connect</h3>
        <ul><li>Socials and bike nights</li><li>Mentorship</li><li>An inclusive community</li></ul>
      </div>
      <div class="pillar reveal">
        <span class="num">03</span>
        <h3>Explore</h3>
        <ul><li>A safe space to talk bikes</li><li>Financial help to learn more about the moto scene</li><li>Knowledge sharing</li></ul>
      </div>
    </div>
  </div>
</section>

<!-- EVENTS -->
<section class="events" id="events">
  <div class="wrap">
    <div class="head reveal">
      <h2 class="serif h2">Upcoming events.</h2>
      <p class="tag">What's next</p>
    </div>

    <div class="log">
      <div class="row reveal"><span class="d">Dec 28</span><h4>Team applications open</h4><span class="w">Winter term<small>Join the MOTORLOO team</small></span><span class="p">Club</span></div>
      <div class="row reveal"><span class="d tbc">TBA</span><h4>Winter term events</h4><span class="w">Dates coming soon<small>Announced on Discord and Instagram first</small></span><span class="p">Soon</span></div>
    </div>

    <div class="subhead reveal">
      <h3 class="serif">Past events</h3>
      <p class="tag">What we've been up to</p>
    </div>

    <article class="feature reveal">
      <div class="pic"><img src="assets/photo-bike-night-group.jpg" alt="Members standing behind a long row of their motorcycles inside the engineering building at Bike Night"></div>
      <div class="body">
        <span class="pill">Just happened</span>
        <h3>Bike Night</h3>
        <p class="where"><b>Where</b>PSE, Engineering (formerly E7)</p>
        <p>UW's first-ever on-campus bike meet. Our latest bike night brought members and their bikes into the engineering building for a night of hanging out, checking out each other's rides, and talking bikes. Thanks to everyone who came out. Watch Discord and Instagram for the next one.</p>
        <div class="foot">
          <a class="btn solid" href="https://www.instagram.com/uw.motorloo/">See it on Instagram</a>
        </div>
      </div>
    </article>

    <div class="log">
      <div class="row reveal"><span class="d">Nov 2026</span><h4>Bike Night</h4><span class="w">PSE, Engineering<small>Formerly E7</small></span><span class="p">Connect</span></div>
      <div class="row reveal"><span class="d">Jul 23</span><h4>Chain Cleaning Workshop</h4><span class="w">With Zdeno Cycle<small>1495 Victoria St N, Kitchener</small></span><span class="p">Learn</span></div>
      <div class="row reveal"><span class="d">Mar 27</span><h4>Szn Opener</h4><span class="w">Our first-ever social<small>Games, food and drinks</small></span><span class="p">Connect</span></div>
      <div class="row reveal"><span class="d tbc">Earlier</span><h4>Bikes &amp; BBQ</h4><span class="w">Columbia Lake fire pit<small>Social meetup</small></span><span class="p">Connect</span></div>
      <div class="row reveal"><span class="d tbc">Earlier</span><h4>Bikes A–Z</h4><span class="w">Beginner intro workshop<small>Start here if you're new</small></span><span class="p">Learn</span></div>
      <div class="row reveal"><span class="d tbc">Earlier</span><h4>Club Fair</h4><span class="w">Recruitment booth<small>Come say hi next term</small></span><span class="p">Connect</span></div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section class="light faq" id="faq">
  <div class="wrap grid">
    <div class="reveal">
      <h2 class="serif h2">Frequently<br>Asked<br>Questions.</h2>
    </div>
    <div class="reveal">
      <details><summary>Do I need a motorcycle?</summary><p>No. MOTORLOO is open to riders, aspiring riders, and anyone who's into bikes. Plenty of members don't own one yet.</p></details>
      <details><summary>Do I need a licence?</summary><p>No. If you're working toward one, that's exactly what our Learn pillar is for: licensing help, safety education, and gear guidance.</p></details>
      <details><summary>How do I hear about events?</summary><p>Join the Discord and follow @uw.motorloo on Instagram. Events get announced on both, usually on Instagram stories too.</p></details>
    </div>
  </div>
</section>

<!-- JOIN -->
<section class="join" id="join">
  <div class="wrap">
    <h2 class="serif big reveal">Pull <span class="o">up.</span></h2>
    <p class="sub reveal">Next bike night, next workshop, next late-night parking-lot hangout. It all gets announced on Discord first.</p>
    <div class="ctas reveal">
      <a class="btn solid" href="https://linktr.ee/uw.motorloo">Join our Discord</a>
      <a class="btn" href="https://www.instagram.com/uw.motorloo/">Follow on Instagram</a>
    </div>
    <div class="links reveal">
      <a href="https://linktr.ee/uw.motorloo"><b>Discord ↗</b><span>Announcements, chat and event sign-ups</span></a>
      <a href="https://www.instagram.com/uw.motorloo/"><b>Instagram ↗</b><span>@uw.motorloo</span></a>
      <a href="https://clubs.wusa.ca/club/474"><b>WUSA ↗</b><span>Our official club page</span></a>
      <a href="https://www.linkedin.com/company/motorloo" data-linkedin><b>LinkedIn ↗</b><span>Team news and exec roles</span></a>
    </div>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <span>MOTORLOO · University of Waterloo's Motorcycle Club · WUSA</span>
    <span class="made">made with 🤍 and tokens</span>
  </div>
</footer>

<script src="js/main.js"></script>
<script type="module" src="js/hero3d.js"></script>

<div class="phonebox" id="phonebox" aria-hidden="true">
  <div class="phone" id="phone"></div>
  <p class="tag hint">Mobile preview · 390 × 844 · scroll inside the phone</p>
</div>
<script src="js/preview.js"></script>
</body>
</html>
```

## Appendix C: JavaScript (verbatim)

### Part 1: `js/main.js` (classic script, end of body)

```js
// ticker: duplicate track for a seamless loop
(function(){const t=document.getElementById('track');t.innerHTML+=t.innerHTML;})();
// fit masthead to width
function fitMast(){const m=document.getElementById('mast');m.style.fontSize='100px';m.style.right='auto';const w=m.getBoundingClientRect().width;m.style.right='';m.style.fontSize=Math.min(330,100*innerWidth*0.94/w)+'px';m.classList.add('fit')}
document.fonts.ready.then(fitMast);addEventListener('resize',fitMast);setTimeout(fitMast,1500);
// reveal on scroll
(function(){const els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return;}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach((e,i)=>{e.style.transitionDelay=(e.parentElement.querySelectorAll(':scope > .reveal').length>1?[...e.parentElement.children].indexOf(e)%4*80:0)+'ms';io.observe(e)});})();
// fallback if 3D never boots
setTimeout(()=>{if(!window.__3dok)document.body.classList.add('no3d')},4000);
```

### Part 2: `js/hero3d.js` (`type="module"`, uses the import map in `<head>`)

```js
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const LOGO = [[-1.32, 0.22], [-1.42, 0.26], [-1.52, 0.28], [-1.62, 0.29], [-1.72, 0.27], [-1.82, 0.25], [-1.92, 0.19], [-2.02, 0.1], [-2.08, 0.0], [-2.11, -0.1], [-2.13, -0.2], [-2.13, -0.3], [-2.11, -0.4], [-2.08, -0.5], [-2.01, -0.6], [-1.91, -0.69], [-1.81, -0.74], [-1.71, -0.76], [-1.61, -0.78], [-1.51, -0.77], [-1.41, -0.75], [-1.31, -0.7], [-1.21, -0.62], [-1.13, -0.52], [-1.08, -0.42], [-1.04, -0.32], [-0.99, -0.22], [-0.95, -0.12], [-0.9, -0.02], [-0.86, 0.08], [-0.82, 0.18], [-0.77, 0.28], [-0.73, 0.38], [-0.68, 0.48], [-0.62, 0.58], [-0.53, 0.68], [-0.43, 0.75], [-0.33, 0.77], [-0.23, 0.78], [-0.13, 0.78], [-0.03, 0.77], [0.07, 0.76], [0.17, 0.74], [0.27, 0.72], [0.37, 0.69], [0.47, 0.66], [0.57, 0.63], [0.67, 0.61], [0.77, 0.58], [0.87, 0.56], [0.97, 0.53], [1.07, 0.51], [1.17, 0.48], [1.27, 0.46], [1.37, 0.43], [1.47, 0.4], [1.57, 0.38], [1.67, 0.34], [1.77, 0.31], [1.87, 0.27], [1.97, 0.2], [2.05, 0.1], [2.1, 0.0], [2.12, -0.1], [2.13, -0.2], [2.12, -0.3], [2.1, -0.4], [2.05, -0.5], [1.96, -0.6], [1.86, -0.67], [1.76, -0.71], [1.66, -0.72], [1.56, -0.73], [1.46, -0.71], [1.36, -0.68], [1.26, -0.62], [1.17, -0.53], [1.11, -0.43], [1.08, -0.33], [1.07, -0.23], [1.07, -0.13], [1.09, -0.03], [1.12, 0.04]];
const stage = document.getElementById('stage');
let renderer;
try { renderer = new THREE.WebGLRenderer({antialias:true, alpha:true}); }
catch(e){ document.body.classList.add('no3d'); throw e; }
window.__3dok = true;
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), 0.04).texture;
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
camera.position.set(0, 0.4, 10);
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4,5,6); scene.add(key);
const rim = new THREE.DirectionalLight(0xffffff, 1.6); rim.position.set(-5,2,-5); scene.add(rim);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableZoom=false; controls.enablePan=false; controls.enableDamping=true;
controls.autoRotate=!reduce; controls.autoRotateSpeed=3.2;
controls.minPolarAngle=Math.PI*0.3; controls.maxPolarAngle=Math.PI*0.62;

// the logo: one continuous stroke, traced from the club logo, as a chrome tube
const mat = new THREE.MeshPhysicalMaterial({color:0xffffff, metalness:1, roughness:0.08});
let P = LOGO.map(([x,y])=>new THREE.Vector3(x,y,0));
for(let k=0;k<5;k++) P = P.map((p,i)=>(i===0||i===P.length-1)?p:p.clone().multiplyScalar(.5).addScaledVector(P[i-1],.25).addScaledVector(P[i+1],.25));
const curve = new THREE.CatmullRomCurve3(P,false,'centripetal');
const r = 0.15, logo = new THREE.Group();
logo.add(new THREE.Mesh(new THREE.TubeGeometry(curve,600,r,40,false),mat));
const cap = new THREE.SphereGeometry(r,40,24);
[0,1].forEach(t=>{const m=new THREE.Mesh(cap,mat);m.position.copy(curve.getPoint(t));logo.add(m);});
const pivot = new THREE.Group(); pivot.add(logo); scene.add(pivot);

function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
addEventListener('resize',resize); resize();
function fitScale(){
  const visH=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*camera.position.length(), visW=visH*camera.aspect;
  return Math.min(visW*(innerWidth<820?0.9:0.62), visH*1.1)/4.6;
}

// only render while the hero is on screen
let visible = true;
new IntersectionObserver(([e])=>{visible=e.isIntersecting},{threshold:0}).observe(stage);

const clock = new THREE.Clock(); let s = 0.001;
renderer.setAnimationLoop(()=>{
  const dt = clock.getDelta(), t = clock.elapsedTime;
  if(!visible) return;
  s += (1-s)*Math.min(1,dt*4);
  const sp = Math.min(1, scrollY/innerHeight);            // scroll progress through the hero
  pivot.scale.setScalar(fitScale()*s*(1-sp*0.25));
  pivot.rotation.x = sp*0.9;                               // tips toward you as you scroll away
  pivot.position.y = (reduce?0:Math.sin(t*1.2)*0.08) + (innerWidth<820?0.6:0) + sp*1.2;
  controls.update(); renderer.render(scene,camera);
});
```

### Part 3: `js/preview.js` (classic script, after the `.phonebox` markup)

```js
(function(){
  if(location.hash==='#mobile-preview'){document.documentElement.classList.add('preview-mode');return;}
  const box=document.getElementById('phonebox'),phone=document.getElementById('phone'),btns=document.querySelectorAll('[data-view]');
  function fit(){const s=Math.min(1,(innerHeight-104)/868,(innerWidth-40)/414);phone.style.transform='scale('+s+')';}
  function set(v){
    btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));
    if(v==='mobile'){
      if(!phone.firstChild){const f=document.createElement('iframe');f.title='MOTORLOO on a phone';f.src=location.pathname+location.search+'#mobile-preview';phone.appendChild(f);}
      fit();box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
    }else{box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.style.overflow='';}
  }
  btns.forEach(b=>b.addEventListener('click',()=>set(b.dataset.view)));
  box.addEventListener('click',e=>{if(e.target===box)set('desktop')});
  addEventListener('keydown',e=>{if(e.key==='Escape')set('desktop')});
  addEventListener('resize',fit);
})();
```

---

*End of spec.*
