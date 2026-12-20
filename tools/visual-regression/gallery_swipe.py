"""Gallery swipe check: drives HammerJS on the project-details gallery with a pointer-event sequence
dispatched inside the page, then reads which dot is active.

Why in-page events: simulated mouse drags or CDP touch swipes do not satisfy HammerJS's swipe rules
reliably (the same check failed on Angular 8.2 and 9.1 until the events were dispatched in the page),
so this is the repeatable way to prove the (swipeleft)/(swiperight) wiring survives a framework upgrade.

Usage: python gallery_swipe.py <base-url>      e.g. http://localhost:4300 (dev) or http://localhost:4310 (spa_serve.py dist)
Project 2 has 9 gallery images. Swipe right = next, swipe left = previous, wrap-around at both ends
(BUSINESS_LOGIC PORT-BR-004 / PORT-BR-005). Exit code 1 if any step fails.

Runs in CI (job gallery-swipe). Drives the installed Microsoft Edge; set SWIPE_BROWSER_CHANNEL (e.g. chrome)
to use another installed Chromium-based browser.
"""
import os
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip('/')
CHANNEL = os.environ.get('SWIPE_BROWSER_CHANNEL', 'msedge')
UA = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36')

SWIPE_JS = """async (dir) => {
  const el = document.querySelector('.project-details-active-image img');
  // Each swipe changes the image; a still-loading one has no width, so the gesture would go nowhere.
  await el.decode();
  const r = el.getBoundingClientRect();
  const y = r.top + r.height / 2;
  const a = dir === 'right' ? r.left + r.width * 0.3 : r.left + r.width * 0.7;
  const b = dir === 'right' ? r.left + r.width * 0.7 : r.left + r.width * 0.3;
  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
  const fire = (type, x) => el.dispatchEvent(new PointerEvent(type, {
    pointerId: 1, pointerType: 'touch', isPrimary: true, bubbles: true, cancelable: true,
    clientX: x, clientY: y, button: 0, buttons: type === 'pointerup' ? 0 : 1 }));
  fire('pointerdown', a);
  for (let i = 1; i <= 8; i++) { await sleep(8); fire('pointermove', a + (b - a) * i / 8); }
  await sleep(8);
  fire('pointerup', b);
  await sleep(300);
}"""


def active_index(page):
    return page.evaluate("Array.from(document.querySelectorAll('.dot_list .dot')).findIndex(function (d) { return d.classList.contains('active'); })")


results = []
with sync_playwright() as p:
    browser = p.chromium.launch(channel=CHANNEL, headless=True)
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, user_agent=UA, reduced_motion='reduce')
    page = ctx.new_page()
    errors = []
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.goto(BASE + '/portfolio/2', wait_until='networkidle')
    page.wait_for_selector('.dot_list .dot')
    seen = [('starts on the first image', 0, active_index(page))]
    for name, direction, expected in [('swipe right: next image', 'right', 1),
                                      ('swipe right again', 'right', 2),
                                      ('swipe left: previous image', 'left', 1),
                                      ('swipe left: back to the first', 'left', 0),
                                      ('swipe left on the first wraps to the last', 'left', 8)]:
        page.evaluate(SWIPE_JS, direction)
        seen.append((name, expected, active_index(page)))
    for name, expected, got in seen:
        results.append((name, got == expected, 'expected %d, got %d' % (expected, got)))
    real = [x for x in errors if 'unload is not allowed' not in x]
    results.append(('no unexpected console errors', not real, '; '.join(real)[:200]))
    browser.close()

failed = False
for name, ok, detail in results:
    print('%-45s %s  %s' % (name, 'PASS' if ok else 'FAIL', detail))
    failed = failed or not ok
sys.exit(1 if failed else 0)
