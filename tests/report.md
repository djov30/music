# Test Report — NeuralFlow (2026-06-23)

**Files reviewed:** `src/index.html`, `src/styles.css`, `src/server.js`, `package.json`
**Method:** Static code review

## Summary

| Area | Total | Pass | Fail |
|------|-------|------|------|
| Frontend — HTML | 11 | 7 | 4 |
| Frontend — CSS | 6 | 6 | 0 |
| Backend — server.js | 11 | 8 | 3 |
| Integration | 3 | 1 | 2 |
| **Total** | **31** | **22** | **9** |

---

## Frontend HTML Checks

**TC-F01 FAIL** — `<form class="contact__form">` has no `action` attribute. No JS wiring either; form submission goes nowhere.

**TC-F02 FAIL** — No `<script>` tags in `index.html`. No `fetch()` or XHR call connecting the form to `POST /api/contact`.

**TC-F03 PASS** — All nav/CTA links use in-page anchors; no server-rendered pages are referenced.

**TC-F04 PASS** — `href="styles.css"` is correct; both files live in `src/`.

**TC-F05 PASS** — No `<img>` tags; icons are inline SVGs.

**TC-F06 PASS** — Only Google Fonts loaded externally; SRI not applicable. No other CDN dependencies.

**TC-F07 PASS** — Document structure is valid and complete.

**TC-F08 PASS** — Nav uses `#features`, `#pricing`, `#contact`. Bare `#` limited to logo/footer placeholders; acceptable.

**TC-F09 FAIL** — Form has neither `method` nor `action` attribute. `POST /api/contact` is never reached from the UI.

**TC-F10 PASS** — All `id` attributes (`fname`, `lname`, `email`, `company`, `message`, `features`, `pricing`, `contact`) are unique.

**TC-F11 PASS** — No FontAwesome classes; all icons are inline SVGs.

**TC-F12 PASS** — `<html lang="en">` is set.

**TC-F13 PASS** — No `<img>` tags.

**TC-F14 PASS** — `<title>NeuralFlow — AI That Thinks Ahead</title>` is present.

**TC-F15 PASS** — Viewport meta tag is present.

---

## CSS Checks

**TC-S01 PASS** — `.container` defined exactly once; no conflicting redefinition.

**TC-S02 PASS** — No `.showcase::after` selector; prior-version concern does not apply.

**TC-S03 PASS** — Two clean breakpoints at `900px` and `600px`; no Bootstrap conflicts.

**TC-S04 PASS** — No `.content` with hardcoded negative `margin-left`.

**TC-S05 PASS** — No `.bg-light` selector; dark theme uses CSS custom properties throughout.

**TC-S06 PASS (advisory)** — No orphaned selectors. Advisory: `--danger` is set to `#4e5166` (grey), making unavailable pricing `✗` icons visually identical to muted text. Recommend changing to a red tone such as `#f87171`.

---

## Backend Checks

**TC-B01 FAIL** — No `GET /` route. Visiting root URL returns Express's default 404. Needs `express.static` pointing to `src/` or an explicit route sending `src/index.html`.

**TC-B02 PASS** — `POST /api/contact` defined with field validation and `200` JSON response.

**TC-B03 FAIL** — No catch-all 404 handler. Undefined routes return Express's default output.

**TC-B04 FAIL** — No `express.static` middleware. `styles.css` and other static assets cannot be served.

**TC-B05 PASS** — `const PORT = process.env.PORT || 3000;` is correct.

**TC-B06 PASS** — All routes are synchronous; no async error handling needed.

**TC-B07 PASS** — No secrets, API keys, or hardcoded credentials.

**TC-B08 PASS** — No cross-origin requests at this stage; CORS not yet required.

**TC-B09 PASS** — Only `require('express')`; `express` is in `package.json` dependencies.

**TC-B10 PASS** — `"main": "src/server.js"` and `"start": "node src/server.js"` are correct.

**TC-B11 PASS** — No syntax errors; server should start cleanly.

---

## Integration Checks

**TC-I01 FAIL** — End-to-end form submission cannot succeed: form has no action/JS wiring (frontend) and server serves no static files (backend).

**TC-I02 FAIL** — Root URL cannot deliver `index.html` or `styles.css`: no `GET /` route and no `express.static` middleware.

**TC-I03 PASS** — Nav anchors `#features`, `#pricing`, `#contact` match `id` attributes on corresponding `<section>` elements exactly.

---

## Critical Blockers (Must Fix)

1. **No root route + no static file serving (TC-B01, TC-B04, TC-I02)**
   Add to `server.js`:
   ```js
   app.use(express.static(path.join(__dirname, '../src')));
   ```
   So `index.html` and `styles.css` are reachable. Add explicit `GET /` fallback if needed.

2. **Contact form not wired to backend (TC-F01, TC-F02, TC-F09, TC-I01)**
   Add a `<script>` block intercepting form submit, reading field values, and calling:
   ```js
   fetch('/api/contact', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...}) })
   ```

3. **Field name mismatch between form and API**
   Server expects `{ name, email, message }` but form sends `fname`, `lname`, `company`, `email`, `message`. The `name` validation in `server.js` will always fail. Fix by concatenating `fname + lname` on the client, or updating the server to accept `fname`/`lname`.

4. **No 404 catch-all handler (TC-B03)**
   Add at end of `server.js`:
   ```js
   app.use((req, res) => res.status(404).json({ error: 'Not found' }));
   ```

## Non-Critical Advisories

- `--danger` in `styles.css` is grey (`#4e5166`) — `✗` icons on unavailable pricing features are barely distinguishable from muted text.
- Add `app.use(express.urlencoded({ extended: true }))` alongside `express.json()` for future-proofing.
- Add CORS middleware before deploying frontend and backend to separate origins.
