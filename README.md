# Keepsake

A single-page creative portfolio for **Navya Gupta (@naviive)** — fashion, beauty, music and a little bit of Delhi.

The site is a handcrafted, fully static experience with editorial typography, a scrapbook aesthetic, and motion-driven sections.

## Sections

- **Cover** — layered hero with animated headline.
- **Hi, I'm Navya** — bio and pinned snapshots.
- **My Toolkit** — product tins with handwritten notes.
- **Brand work & campaigns** — client logos and campaigns.
- **From my camera roll** — reel gallery.
- **Let's create** — closing call to action.

## Tech

- Plain HTML, CSS and vanilla JavaScript — no build step.
- Self-hosted fonts (DM Sans, Caveat).
- `motion.css` / `motion.js` power the scroll and entrance animations.

## Run locally

The project is fully static, so any static server works:

```powershell
python -m http.server 5500
```

Then open <http://localhost:5500/>.

## Structure

```
index.html      Markup, inline styles and content
motion.css      Animation and motion styles
motion.js       Scroll/entrance animation logic
*.jpg / *.png   Hero, reel and product imagery
photos/         Camera-roll album images
marks/          Brand logos
*.ttf           Self-hosted fonts
```

## Usage

This is a personal portfolio. Please do not reuse the photography or brand marks without permission.

## Credits

Design and content: Navya Gupta. Built as a static keepsake of her world.
