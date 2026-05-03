# Bug Fixes Applied

## 1. 🔐 API Key Security (Critical)
**File:** `src/pages/api/dream.js` (new file)  
The Anthropic API was called directly from the browser — exposing your API key publicly.  
**Fix:** Created a Next.js server-side API route `/api/dream` that proxies the request.  
**Action required:** Create a `.env.local` file (see `.env.local.example`) with your `ANTHROPIC_API_KEY`.

## 2. 🌍 Globe Canvas Doesn't Resize
**File:** `src/components/Globe.js`  
The WebGL canvas had no `resize` event listener — on window resize or orientation change it stayed at the original pixel size.  
**Fix:** Added `window.addEventListener('resize', resize)` with proper cleanup.

## 3. 👁️ Globe & Sections Never Animate In (useReveal race condition)
**File:** `src/hooks/index.js`  
`useReveal()` ran on mount and called `querySelectorAll('.reveal')` — but `Globe` loads via `dynamic(..., { ssr: false })` so it wasn't in the DOM yet.  
**Fix:** Added a `MutationObserver` that watches for new `.reveal` elements being added to the DOM and registers them with the IntersectionObserver.

## 4. 💾 "Save Dream" Did Nothing
**File:** `src/components/Sections.js`  
The save button just set `saved = true` in local state — dreams were lost on refresh.  
**Fix:** Dreams are now saved to `localStorage` (up to 20, newest first).

## 5. 🧭 Navbar Missing "Quotes" and "Community" Links
**File:** `src/components/Navbar.js`  
The nav only had 6 of 8 sections — Quotes and Community were unreachable from the navbar.  
**Fix:** Added both links to `LINKS` array.

## 6. ⏱️ Quotes Auto-Advance Stale Closure
**File:** `src/components/Sections.js`  
The `setInterval` in `QuotesSection` could close over a stale `idx` value.  
**Fix:** Added `idxRef` to always hold the current index, used in the interval callback.

## 7. 📦 Unused `three.js` Dependency (~600KB)
**File:** `package.json`  
`three` and `@types/three` were listed as dependencies but the Globe uses raw WebGL — Three.js was never imported.  
**Fix:** Removed both from `package.json`.

## 8. ⚛️ React Strict Mode Disabled
**File:** `next.config.js`  
`reactStrictMode: false` was hiding real double-effect bugs during development.  
**Fix:** Re-enabled. The other fixes make this safe to turn back on.
