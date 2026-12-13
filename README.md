# Keepsake

A single-page birthday keepsake for **Nusfat Binty (@nusfat_zaman_binty)** — moments, moods and memories from Dhaka.

The site is a handcrafted, fully static experience with editorial typography, a scrapbook aesthetic, and motion-driven sections.

## Sections

- **Cover** — layered hero with animated headline.
- **Hi, I'm Binty** — bio and pinned snapshots.
- **My little world** — favourite things and notes on film, music and paper.
- **A little mystery & madness** — moments, moods and memories.
- **From my camera roll** — photo and Reel gallery.
- **A little keepsake** — closing birthday note.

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
marks/          Favourite-thing badge tiles
*.ttf           Self-hosted fonts
```

## Usage

This is a personal, private keepsake made as a birthday gift. The photography comes from Nusfat's public Instagram profile and the site is not intended for public redistribution.

## Credits

Photos and profile: Nusfat Binty. Site: built as a static keepsake of her world.
