# Test Plan — DJOV Music App (neuralflow team)

**Date:** 2026-06-23  
**Tester:** QA Agent  
**Scope:** Frontend (`src/index.html`, `src/styles.css`) and Backend (`src/server.js`)

---

## 1. Frontend Checks — `src/index.html`

### 1.1 API Endpoint References
- **TC-F01:** Any form `action` attributes must point to real server routes (not placeholder paths like `/action_page.php` or `#`).
- **TC-F02:** Any `fetch()` / `XMLHttpRequest` / `axios` calls in inline `<script>` tags must reference routes that exist on the server.
- **TC-F03:** Any `<a href>` links that are meant to navigate to server-rendered pages must map to handled routes.

### 1.2 Asset References
- **TC-F04:** The `<link rel="stylesheet">` for `src/styles.css` must use the correct relative path.
- **TC-F05:** All `<img src>` paths must be valid relative or absolute URLs (no dead references to `/w3images/...` or other external placeholders that don't resolve).
- **TC-F06:** Any external CDN scripts/styles (Bootstrap, FontAwesome, etc.) must include valid `integrity` hashes and `crossorigin` attributes where applicable.

### 1.3 HTML Structure & Correctness
- **TC-F07:** The HTML document must be valid: `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>` tags all present and properly closed.
- **TC-F08:** Navigation links (`<a>` tags in the nav) must reference meaningful anchors or routes — not just bare `#` for every item.
- **TC-F09:** The contact form must have a correct `method` attribute (`GET` or `POST`) and a real `action` endpoint.
- **TC-F10:** No duplicate `id` attributes anywhere in the document.
- **TC-F11:** Icon classes (FontAwesome `fab`/`fas`) must match the label they represent (e.g., a YouTube icon should not be labelled "FaceBook").

### 1.4 Accessibility & Meta
- **TC-F12:** `<html lang>` attribute must be set.
- **TC-F13:** All `<img>` tags must have a non-empty `alt` attribute.
- **TC-F14:** `<title>` tag must be present and non-empty.
- **TC-F15:** Viewport `<meta>` tag must be present for mobile responsiveness.

---

## 2. Frontend Checks — `src/styles.css`

### 2.1 Layout & Correctness
- **TC-S01:** `.container` must not have conflicting property definitions (previous version redefined `.container` with `background-color` and `padding` in a second block, overriding Bootstrap's container).
- **TC-S02:** `.showcase::after` pseudo-element background image path must be a valid relative URL that resolves from the HTML file's location.
- **TC-S03:** Media queries must use correct breakpoints — `max-width` values should be consistent and not conflict with Bootstrap's grid breakpoints.

### 2.2 Visual Bugs
- **TC-S04:** `.content` positioning (absolute + fixed offsets) must remain visible on common screen sizes; hardcoded `margin-left: -145px` should be verified or replaced with a centering approach that works at all widths.
- **TC-S05:** `.bg-light` sets `color: #333` (dark text on a `#414040` dark background) — verify contrast is intentional or fix.
- **TC-S06:** No orphaned CSS selectors that reference classes not present in the HTML.

---

## 3. Backend Checks — `src/server.js`

### 3.1 Route Coverage
- **TC-B01:** Server must define a `GET /` route that serves `src/index.html`.
- **TC-B02:** If the contact form posts to a route (e.g., `POST /contact`), that route must exist and return an appropriate response.
- **TC-B03:** A catch-all 404 handler must be present for undefined routes.
- **TC-B04:** Static file serving must be configured so CSS, images, and any client-side JS are accessible (e.g., `express.static` or equivalent).

### 3.2 Correctness & Safety
- **TC-B05:** The server must listen on a defined port (ideally from `process.env.PORT` with a fallback).
- **TC-B06:** No unhandled promise rejections or obvious async errors (missing `try/catch` or `.catch()` on async operations).
- **TC-B07:** No plaintext secrets, API keys, or hardcoded credentials in `server.js`.
- **TC-B08:** CORS headers — if the frontend makes cross-origin requests, the server must set appropriate `Access-Control-Allow-Origin` headers.

### 3.3 Dependencies & Startup
- **TC-B09:** All `require()`/`import` statements must correspond to packages listed in `package.json` (no missing dependencies).
- **TC-B10:** `package.json` `"main"` field and/or `"scripts.start"` must point to the correct entry file.
- **TC-B11:** The server must start without throwing on `node src/server.js` (or the configured start command).

---

## 4. Integration Checks

- **TC-I01:** End-to-end form submission: submitting the contact form from the frontend must reach the correct backend route and return a valid HTTP response (not a 404 or 500).
- **TC-I02:** The root URL served by the backend must deliver the HTML page with all assets loading (CSS applied, images visible).
- **TC-I03:** All navigation links that reference page anchors must correspond to elements with matching `id` attributes in the HTML.

---

## 5. Test Execution Notes

- Files under review: `src/index.html`, `src/styles.css`, `src/server.js`
- Checks are static (code review) unless the server can be started; TC-B11, TC-I01, and TC-I02 require a running server.
- Results will be recorded in `tests/report.md` after receiving outputs from Frontend Dev and Backend Dev.
