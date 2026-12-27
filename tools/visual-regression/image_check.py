"""Broken image check: opens every page and every project in a real browser and fails if a picture does not draw.

Why a browser: the pictures are base64 text inside JSON files, and only a browser proves that one is decoded and shown.
Fails on: an image that did not load, a blank one-colour placeholder, an image or icon that is missing from a page that
should have it, and a Font Awesome class with no symbol. Every gallery picture is opened in turn. Projects hidden from
the grid are checked too, because the Experience page links to them.

Usage: python image_check.py <base-url>      e.g. http://localhost:4300 (dev) or http://localhost:4310 (spa_serve.py dist)
Exit code 1 if anything is broken. src/testing/content-images.spec.ts checks the same content files without a browser.

Runs in CI (job gallery-swipe). Drives the installed Microsoft Edge; set IMAGE_CHECK_BROWSER_CHANNEL (e.g. chrome, or
chromium for Playwright's own) to use another Chromium-based browser.
"""
import os
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip('/')
CHANNEL = os.environ.get('IMAGE_CHECK_BROWSER_CHANNEL', 'msedge')
DATA = BASE + '/assets/data/projectdissimilar/'
UA = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36')

IMAGES_JS = """async () => {
  const problems = [];
  const images = [...document.querySelectorAll('img')];
  for (const [i, img] of images.entries()) {
    const label = 'image ' + (i + 1) + ' (' + (img.alt || img.title || img.className || 'no name') + ')';
    try { await img.decode(); } catch (e) { problems.push(label + ' did not load'); continue; }
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 32;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, 32, 32);
    const px = ctx.getImageData(0, 0, 32, 32).data;
    let blank = true;
    for (let p = 4; p < px.length && blank; p += 1) { blank = Math.abs(px[p] - px[p % 4]) < 4; }
    if (blank) { problems.push(label + ' is a blank placeholder'); }
  }
  await document.fonts.ready;
  for (const icon of document.querySelectorAll('.fas, .far, .fab')) {
    const symbol = getComputedStyle(icon, '::before').content;
    if (!symbol || symbol === 'none' || symbol === 'normal') { problems.push('icon "' + icon.className + '" has no symbol'); }
  }
  for (const font of document.fonts) {
    if (font.status === 'error') { problems.push('font ' + font.family + ' did not load'); }
  }
  return { count: images.length, problems };
}"""


def custom_icons(skills):
    return sum(1 for skill in skills if not skill['font-awesome'])


def check(page, name, expected):
    """expected: how many images the content files say this page has, so an empty page cannot pass."""
    result = page.evaluate(IMAGES_JS)
    problems = result['problems']
    if result['count'] != expected:
        problems.append('expected %d images, found %d' % (expected, result['count']))
    return [(name, problem) for problem in problems]


broken = []
checked = 0
with sync_playwright() as p:
    browser = p.chromium.launch(channel=CHANNEL, headless=True)
    ctx = browser.new_context(viewport={'width': 1280, 'height': 900}, user_agent=UA, reduced_motion='reduce')
    load = lambda file: ctx.request.get(DATA + file).json()
    projects, details = load('projects.json'), load('project_details.json')

    pages = [
        ('/about', 2),
        ('/experience', len(load('positions.json')) + len(load('education.json'))),
        ('/portfolio', sum(1 for project in projects if project['active'])),
        ('/skills', custom_icons(load('skills_list.json'))),
        ('/faqs', 0),
        ('/contact', 0),
    ]
    page = ctx.new_page()
    for route, expected in pages:
        page.goto(BASE + route, wait_until='networkidle')
        # Pictures inside a closed section are still checked, but open it so that lazy content is drawn too.
        page.evaluate("document.querySelectorAll('details').forEach((d) => { d.open = true; })")
        broken += check(page, route, expected)
        checked += 1

    for project in details:
        route = '/portfolio/%d' % project['id']
        name = '%s %s' % (route, project['name'])
        gallery = project['gallery']
        expected = custom_icons(project['skills']) + (1 if gallery else 0)
        page.goto(BASE + route, wait_until='networkidle')
        broken += check(page, name, expected)
        for i in range(1, len(gallery)):
            page.locator('.dot_list .dot').nth(i).click()
            page.wait_for_selector('.dot_list .dot:nth-child(%d).active' % (i + 1))
            broken += check(page, '%s, picture %d' % (name, i + 1), expected)
        if not gallery and page.locator('.gallery_chevron_left, .dot_list .dot').count():
            broken.append((name, 'has no pictures but still shows gallery controls'))
        checked += max(1, len(gallery))
    browser.close()

for name, problem in broken:
    print('FAIL  %s: %s' % (name, problem))
print('%d views checked, %d problems' % (checked, len(broken)))
sys.exit(1 if broken else 0)
