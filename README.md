# 🌌 BEYOND — Dream Further (Next.js Edition)

> *The sky was never the limit. It was just the beginning.*

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```
Opens at **http://localhost:3000**

---

## 📁 Project Structure

```
beyond-next/
├── public/
│   └── textures/
│       ├── earth_day.jpg       ✅ Included
│       ├── earth_night.jpg     ✅ Included
│       └── earth_clouds.png    ✅ Included
├── src/
│   ├── pages/
│   │   ├── index.js            Main page
│   │   ├── _app.js             App wrapper
│   │   └── _document.js        HTML head
│   ├── components/
│   │   ├── Navbar.js           Fixed navbar + scroll progress
│   │   ├── Cursor.js           Desktop magnetic + mobile touch ripple
│   │   ├── AuroraCanvas.js     WebGL GLSL aurora background
│   │   ├── StarCanvas.js       Parallax stars (screen blend)
│   │   ├── Hero.js             Hero section with 3D parallax
│   │   ├── Globe.js            WebGL Earth (real textures + fallback)
│   │   ├── Particles.js        Floating particles
│   │   └── Sections.js         All other sections + Footer + DotNav
│   ├── hooks/
│   │   └── index.js            useLenis, useCursor, useReveal, useCounter, useTilt, useScrollProgress
│   ├── data/
│   │   └── index.js            All data (dreamers, stories, quotes, wall, roadmap)
│   └── styles/
│       └── globals.css         All global styles, animations, variables
├── next.config.js
└── package.json
```

---

## ✨ Features

| Feature | Status |
|---|---|
| WebGL GLSL Aurora hero background | ✅ |
| Star parallax (screen blend mode) | ✅ |
| Per-letter BEYOND animation | ✅ |
| Desktop magnetic cursor | ✅ |
| Mobile touch ripple cursor | ✅ |
| Lenis smooth scroll | ✅ |
| WebGL Earth globe (real textures) | ✅ |
| Earth day/night/cloud shaders | ✅ |
| Drag to rotate globe | ✅ |
| 3D tilt cards | ✅ |
| Stories with tag filter | ✅ |
| AI Dream (Claude API) | ✅ |
| Dream Wall sticky notes | ✅ |
| Quotes with nebula bg | ✅ |
| Animated counters | ✅ |
| Community roadmap/ideas | ✅ |
| Scroll progress bar | ✅ |
| Section dot nav | ✅ |
| Back to top button | ✅ |
| Section reveal animations | ✅ |
| Mobile responsive | ✅ |

---

## 🌍 Earth Textures

Your uploaded images are already included in `public/textures/`.
The globe auto-falls back to a canvas-drawn Earth if textures fail.

---

## 🔑 AI Dream Feature

Works natively via Claude.ai.
For standalone deployment, proxy the API:

```js
// pages/api/dream.js
export default async function handler(req, res) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY },
    body: JSON.stringify(req.body)
  })
  res.json(await response.json())
}
```

Then change the fetch URL in `Sections.js` from `https://api.anthropic.com/v1/messages` to `/api/dream`.

---

## 🚀 Deploy

```bash
# Vercel (recommended - free)
npm i -g vercel
vercel

# Or Netlify
npm run build
# Upload the .next folder
```

---

*Next.js 14 · React 18 · WebGL · Lenis · Zero UI libraries*
