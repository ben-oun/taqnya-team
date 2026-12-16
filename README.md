# Ehyaa Team · TAQNYA 2026

Single-page team site for our booth at **TAQNYA 2026** (Tripoli International Fair, 14–19 December 2026).

**Live:** https://ben-oun.github.io/taqnya-team/

Plain HTML, CSS and JavaScript with no build step and no dependencies.

## Edit from anywhere (phone or browser)

Open any file on github.com, tap the ✏️ pencil, edit, then **Commit changes**. The live site updates in about a minute.

| What to change | Where |
|---|---|
| LinkedIn / Facebook links | `index.html`: find `href=""` next to each person and paste the URL between the quotes. Empty links stay hidden. |
| Abdulraouf's photo | Upload a square photo named `abdulraouf.jpg` into `assets/`. Until then the page shows his initials. |
| Text (graduation, project) | `index.html`, in the `about` section |
| Colours that change while scrolling | `main.js` → `STOPS` |

## Files

- `index.html`: the content
- `styles.css`: design, waves, feathered square photos, responsive layout
- `main.js`: scroll colour shift, group-photo fade, reveal animations, parallax
- `assets/`: photos (resized for fast loading on expo mobile data)
- `qr-code.png`: QR code pointing to the live site
