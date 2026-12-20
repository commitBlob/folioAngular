"""Visit every route inside ONE page load (no reloads) and screenshot each stop.
Usage: python nav_capture.py <base_url> <out_dir>

capture.py reloads for every route, so it cannot see styles that depend on another view having been
created, or destroyed, first. Angular 17 removes a destroyed component's styles (Material's included);
this walk catches what that breaks. Compare two runs with diff.py. Exits non-zero on a console error.
Uses the installed Microsoft Edge via Playwright, with the same Chrome user agent as capture.py."""
import os
import sys
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
os.makedirs(out, exist_ok=True)
PREFIX = urlsplit(base).path  # '/folioAngular' for a gh-pages bundle, '' at the root
VIEWPORTS = {'desktop': (1440, 900), 'mobile': (390, 844)}
UA = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36')
# Order matters: each Material-using view is created, destroyed, then created again.
WALK = ['/about', '/contact', '/experience', '/about', '/faqs', '/skills', '/portfolio',
        '/portfolio/1', '/experience', '/contact', '/faqs', '/about', '/does-not-exist', '/about']


def settle(page, timeout=10000):
    """Same rule as capture.py: document size unchanged for 18 animation frames."""
    page.wait_for_function(
        """() => new Promise(resolve => {
            const size = () => document.documentElement.scrollWidth + 'x' + document.documentElement.scrollHeight;
            let last = size(), stable = 0;
            const tick = () => {
                const now = size();
                stable = now === last ? stable + 1 : 0;
                last = now;
                stable >= 18 ? resolve(true) : requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        })""", timeout=timeout)


errors = []
with sync_playwright() as p:
    browser = p.chromium.launch(channel='msedge', headless=True)
    for vp, (w, h) in VIEWPORTS.items():
        ctx = browser.new_context(viewport={'width': w, 'height': h}, user_agent=UA,
                                  device_scale_factor=1, reduced_motion='reduce')
        page = ctx.new_page()
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(base + WALK[0], wait_until='networkidle')
        page.evaluate('() => window.__sameDocument = true')
        for step, path in enumerate(WALK):
            if step:
                # The Angular router follows popstate, so this navigates in-app without a reload.
                page.evaluate("""url => { history.pushState(null, '', url);
                    dispatchEvent(new PopStateEvent('popstate', {state: null})); }""", PREFIX + path)
            page.wait_for_load_state('networkidle')
            page.wait_for_timeout(2500)  # router slide animation + async JSON render
            settle(page)
            page.evaluate('() => window.scrollTo(0, 0)')
            page.wait_for_timeout(300)
            assert page.evaluate('() => window.__sameDocument === true'), f'page reloaded at {path}'
            name = f'{vp}-{step:02d}-{path.strip("/").replace("/", "-")}.png'
            page.screenshot(path=os.path.join(out, name), full_page=True, animations='disabled')
            print(f'{vp:8} {step:02d} {path:16} errors={len(errors)}')
        ctx.close()
    browser.close()

for message in errors[:5]:
    print('console error:', message)
sys.exit(1 if errors else 0)
