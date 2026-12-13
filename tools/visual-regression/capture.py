"""Capture full-page screenshots of every folioAngular route at desktop + mobile widths.
Usage: python capture.py <base_url> <out_dir>
Uses the installed Microsoft Edge via Playwright; spoofs a Chrome UA because the app's
BrowserDetectService only admits Chrome/Firefox."""
import sys, os
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
os.makedirs(out, exist_ok=True)
ROUTES = {
    'about': '/about', 'contact': '/contact', 'portfolio': '/portfolio',
    'project-details': '/portfolio/1', 'skills': '/skills', 'experience': '/experience',
    'faqs': '/faqs', '404': '/does-not-exist',
}
# Interactive states: (name, path, CSS selector clicked before the screenshot; all matches are clicked).
STATES = [
    ('state-nav-open', '/about', '.burger'),
    ('state-experience-expanded', '/experience', 'mat-expansion-panel-header'),
    ('state-faqs-first-expanded', '/faqs', 'mat-expansion-panel-header >> nth=0'),
]

def settle(page, timeout=10000):
    """Wait until document width and height are unchanged across ~300ms of animation frames,
    instead of sleeping a fixed time (fixed sleeps caused flaky FAQ/experience diffs)."""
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


VIEWPORTS = {'desktop': (1440, 900), 'mobile': (390, 844)}
UA = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36')

failures = []
with sync_playwright() as p:
    browser = p.chromium.launch(channel='msedge', headless=True)
    for vp, (w, h) in VIEWPORTS.items():
        ctx = browser.new_context(viewport={'width': w, 'height': h}, user_agent=UA,
                                  device_scale_factor=1, reduced_motion='reduce')
        page = ctx.new_page()
        errors = []
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(str(e)))
        for name, path in ROUTES.items():
            errors.clear()
            page.goto(base + path, wait_until='networkidle')
            page.wait_for_timeout(2000)  # router slide animation + async JSON render
            settle(page)
            f = os.path.join(out, f'{vp}-{name}.png')
            page.screenshot(path=f, full_page=True, animations='disabled')
            print(f'{vp:8} {name:16} {page.url}  errors={len(errors)}' + (f' {errors[:2]}' if errors else ''))
        for name, path, selector in STATES:
            errors.clear()
            page.goto(base + path, wait_until='networkidle')
            page.wait_for_timeout(2000)
            settle(page)
            targets = page.locator(selector)
            for i in range(targets.count()):
                targets.nth(i).click()
            page.wait_for_timeout(1500)  # menu / panel open animations
            settle(page)
            f = os.path.join(out, f'{vp}-{name}.png')
            page.screenshot(path=f, full_page=True, animations='disabled')
            print(f'{vp:8} {name:28} clicked={targets.count()}  errors={len(errors)}' + (f' {errors[:2]}' if errors else ''))
        # Behaviour smoke: screenshots cannot show a download attribute or a navigation.
        page.goto(base + '/about', wait_until='networkidle')
        page.wait_for_selector('.social-icon a')
        settle(page)
        downloads = page.eval_on_selector_all('.social-icon a', 'els => els.filter(e => e.hasAttribute("download")).map(e => e.title)')
        cv_href = page.get_attribute('.social-icon a[download]', 'href')
        cv_status = page.evaluate('href => fetch(href).then(r => r.status + " " + r.headers.get("content-type"))', cv_href)
        page.click('.social-icon a[title="Contact"]')
        page.wait_for_url('**/contact')
        smoke = {
            'only CV downloads': downloads == ['Download CV'],
            'CV served as PDF': cv_status.startswith('200') and 'pdf' in cv_status,
            'Contact navigates in-app': page.url.endswith('/contact') and page.locator('text=Get In Touch').count() > 0,
        }
        for label, ok in smoke.items():
            print(f'{vp:8} smoke: {label:28} {"PASS" if ok else "FAIL"}')
        failures += [label for label, ok in smoke.items() if not ok]
        ctx.close()
    browser.close()
sys.exit(1 if failures else 0)
