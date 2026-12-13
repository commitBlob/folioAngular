"""Pixel-diff two screenshot folders. Usage: python diff.py <before_dir> <after_dir> <diff_out_dir>
Prints per-image changed-pixel % and writes a red-highlight diff PNG for any image that differs."""
import sys, os
from PIL import Image, ImageChops

a_dir, b_dir, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
worst = 0.0
for name in sorted(os.listdir(a_dir)):
    pa, pb = os.path.join(a_dir, name), os.path.join(b_dir, name)
    if not os.path.exists(pb):
        print(f'{name:32} MISSING in after'); worst = 100; continue
    a, b = Image.open(pa).convert('RGB'), Image.open(pb).convert('RGB')
    size_note = '' if a.size == b.size else f'  SIZE {a.size} -> {b.size}'
    w, h = max(a.width, b.width), max(a.height, b.height)
    ca, cb = Image.new('RGB', (w, h)), Image.new('RGB', (w, h))
    ca.paste(a); cb.paste(b)
    mask = ImageChops.difference(ca, cb).convert('L').point(lambda v: 255 if v > 16 else 0)
    changed = sum(1 for v in mask.get_flattened_data() if v)
    pct = 100.0 * changed / (w * h)
    worst = max(worst, pct)
    print(f'{name:32} {pct:7.3f}% changed{size_note}')
    if changed:
        overlay = cb.copy(); overlay.paste((255, 0, 0), mask=mask)
        Image.blend(cb, overlay, 0.6).save(os.path.join(out, name))
print(f'WORST {worst:.3f}%')
