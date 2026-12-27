# Visual regression check

Full-page screenshots of every route (desktop 1440×900 and mobile 390×844), plus a pixel diff between two runs. Use it around any change that could shift layout, especially framework upgrades.

The scripts use Playwright for Python with the installed **Microsoft Edge** (`channel='msedge'`), so no browser download is needed. They spoof a Chrome user agent, because `BrowserDetectService` only admits Chrome and Firefox. Output goes to `screenshots/`, which is gitignored.

## One-time setup

Keep the virtualenv outside the repo:

```bash
python -m venv ~/.venvs/folio-vr
~/.venvs/folio-vr/Scripts/python -m pip install playwright pillow
```

## Workflow

1. **Baseline:** before changing anything, run `npm start` (or the `folio-dev` launch config on port 4300), then:

   ```bash
   ~/.venvs/folio-vr/Scripts/python tools/visual-regression/capture.py http://localhost:4300 screenshots/<old-version>-before
   ```

   Run it twice and diff the two runs. The result should be `0.000%`, which shows the capture is deterministic.

2. **Make the change**, restart the dev server, and capture to `screenshots/<new-version>-after`.

3. **Diff:**

   ```bash
   ~/.venvs/folio-vr/Scripts/python tools/visual-regression/diff.py screenshots/<old>-before screenshots/<new>-after screenshots/diff
   ```

   This prints the changed-pixel % per screen and writes red-overlay PNGs for anything that differs.

4. **Check the shipped bundle too.** `ng serve` is an unoptimised build served by Vite, while production is minified and tree-shaken, so the two can differ. Run `npm run build:prod`, serve `dist/` with SPA fallback, capture it and diff it against the same baseline:

   ```bash
   ~/.venvs/folio-vr/Scripts/python tools/visual-regression/spa_serve.py dist 4310
   ```

`capture.py` reloads the page for every route, so it cannot see styles that depend on a view created or destroyed earlier (Angular 17 removes a destroyed component's styles). `nav_capture.py` walks all routes inside one page load; run it before and after a change, against the dev server or a served bundle, and diff the two runs:

```bash
~/.venvs/folio-vr/Scripts/python tools/visual-regression/nav_capture.py http://localhost:4300 screenshots/<old>-nav
```

Routes covered are listed in `ROUTES` in `capture.py` and `WALK` in `nav_capture.py`; add new pages there. Static screenshots don't exercise form typing, so check that by hand. `capture.py` clicks the nav menu and expansion panels (`STATES`), waits for the page size to settle before each screenshot, and runs a behaviour smoke at the end (only the CV link downloads, the CV is served as a PDF, the Contact icon navigates in-app). It exits non-zero if a smoke check fails, so it also works against a `build:gh-pages` bundle served under `/folioAngular/`.

Touch behaviour that screenshots cannot show is checked by `gallery_swipe.py`: it swipes the project gallery (`appSwipe` directive, `swipeLeft`/`swipeRight`) and reads which dot is active, against either the dev server or a root-served `build:prod` bundle (`python tools/visual-regression/gallery_swipe.py http://localhost:4300`). It dispatches pointer events inside the page because simulated mouse drags and CDP touch swipes proved unreliable. Run it after any Angular or Material upgrade. CI runs it too (job `gallery-swipe` in `.github/workflows/ci.yml`) and blocks publishing if it fails. It uses the installed Edge; set `SWIPE_BROWSER_CHANNEL=chrome` to use Chrome instead.

Broken pictures are caught by `image_check.py`: it opens every page and every project (hidden ones too), steps through each gallery, and fails if a picture does not load, is a blank placeholder, is missing, or an icon has no symbol (`python tools/visual-regression/image_check.py http://localhost:4310`). It takes under a minute. CI runs it after the swipe check, in the same job, and blocks publishing if it fails. Set `IMAGE_CHECK_BROWSER_CHANNEL` to use a browser other than Edge.
