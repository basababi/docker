# Docker Explorer

An interactive, animated visual explainer showing what happens inside Docker step by step when a command runs (`CLI` → `dockerd` → `Registry` / `overlay2` → `containerd / runc` → `Network` → `Container`). Built with zero frameworks, zero build steps, and zero external requests so it works equally well on a conference-room projector and audience mobile phones.

## Files

- `index.html` — Semantic static page shell, Open Graph metadata, inline SVG favicon, and classic deferred scripts.
- `styles.css` — Deep-navy dark theme (default) and light theme (`prefers-color-scheme` + toggle), responsive Desktop / Tablet / Phone Portrait / Phone Landscape layouts, stacked mobile event cards, and WCAG AA contrast.
- `lessons.js` — Bilingual (`mn` default, `en`) UI copy, component topology, and Lesson 1 (`docker run -d --name web -p 8080:80 nginx:alpine`).
- `app.js` — Responsive `wide` / `tall` SVG diagram geometry engine, 60fps `requestAnimationFrame` + `translate3d` packet animation, playback controls, keyboard shortcuts, and hash deep links.
- `vercel.json` — Static Vercel configuration (`cleanUrls: true`).

## Open Locally

### Option 1: Direct from disk (`file://`)
Double-click `index.html` or open its `file://` path directly in Chrome, Edge, Firefox, or Safari. Because the site uses classic `<script defer>` tags and in-memory JS data (no ES modules or `fetch()`), it works with no web server.

### Option 2: Local static HTTP server
Run any static file server inside this directory:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/#run` in your browser.

## Deploy to Vercel

### Option 1: Drag and drop (Vercel Dashboard)
1. Go to [vercel.com/new](https://vercel.com/new) (or Vercel Dashboard → **Add New → Project**).
2. Drag and drop this folder directly (or push it to a Git repository and import it with Framework Preset set to **Other** and Build Command left empty).
3. `vercel.json` sets `cleanUrls: true` and serves `index.html` directly.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

When prompted for build settings, accept the defaults (no build step, output directory `.`).

## Generate QR Codes for Deep Links

Each lesson and step is addressable via URL hash so you can project or print QR codes pointing directly to a lesson or specific step:

- Lesson 1 start: `https://your-site.vercel.app/#run`
- Lesson 1, Step 1: `https://your-site.vercel.app/#run/1`
- Lesson 1, Step 3: `https://your-site.vercel.app/#run/3`

### Generate PNG / SVG QR codes from the terminal

Using **qrencode** (Linux / macOS / WSL):
```bash
qrencode -o qr-run.png -s 10 -m 2 "https://your-site.vercel.app/#run"
qrencode -o qr-run-1.png -s 10 -m 2 "https://your-site.vercel.app/#run/1"
```

Using **Python** (`pip install qrcode[pil]`):
```bash
python -c "import qrcode; qrcode.make('https://your-site.vercel.app/#run').save('qr-run.png')"
python -c "import qrcode; qrcode.make('https://your-site.vercel.app/#run/1').save('qr-run-1.png')"
```

Using **Node.js** (`npx qrcode`):
```bash
npx qrcode -o qr-run.png -w 600 "https://your-site.vercel.app/#run"
npx qrcode -o qr-run-1.png -w 600 "https://your-site.vercel.app/#run/1"
```

## Keyboard Shortcuts (Desktop)

- `Space` — Play / Pause
- `←` / `→` — Previous / Next step
- `R` — Reset to Step 1
