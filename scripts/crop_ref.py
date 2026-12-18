from PIL import Image
import os

src = r"C:\Users\chand\.cursor\projects\d-Projects-ART\assets\image-e3a1a1f3-eba6-4dec-b64a-52314564ff59.jpg"
out = r"D:\Projects\ART\src\assets"
os.makedirs(out, exist_ok=True)
im = Image.open(src).convert("RGB")
# Service photos sit in this band of the poster.
band = im.crop((0, 348, im.width, 518))
px = band.load()
bw, bh = band.size

def is_photo(r, g, b):
    # Cream paper is bright and low-contrast. Photos are darker or more saturated.
    mx, mn = max(r, g, b), min(r, g, b)
    return mn < 214 or (mx - mn) > 28

cols = []
for x in range(bw):
    hits = 0
    for y in range(8, bh - 8, 2):
        if is_photo(*px[x, y]):
            hits += 1
    cols.append(hits)

# A photo column has many non-paper pixels.
active = [h > (bh / 2) * 0.28 for h in cols]
ranges = []
start = None
for x, on in enumerate(active):
    if on and start is None:
        start = x
    elif not on and start is not None:
        if x - start > 40:
            ranges.append((start, x))
        start = None
if start is not None and bw - start > 40:
    ranges.append((start, bw))

print("ranges", ranges, "band", bw, bh)

names = [
    "service-artwork",
    "service-sketching",
    "service-painting",
    "service-shirt",
    "service-letters",
    "service-hamper",
]

# Also grab the easel scene and the classes note from the lower poster.
lower_top = 680
# Refine vertical bounds of each card inside the band.
cards = []
for i, (x0, x1) in enumerate(ranges[:6]):
    ys = []
    for y in range(bh):
        hits = sum(1 for x in range(x0, x1, 2) if is_photo(*px[x, y]))
        if hits > (x1 - x0) / 2 * 0.35:
            ys.append(y)
    y0, y1 = (min(ys), max(ys) + 1) if ys else (0, bh)
    # Pad inward a hair so rounded corners don't include paper.
    pad = 2
    crop = band.crop((x0 + pad, y0 + pad, x1 - pad, y1 - pad))
    path = os.path.join(out, f"{names[i]}.jpg")
    crop.save(path, quality=90)
    print(names[i], crop.size, "box", x0, y0, x1, y1)

# Lower decorative zones: easel (left) and classes paper (right).
full = im
# Save a lower preview first so we can tune if needed.
full.crop((0, 640, im.width, 930)).save(r"D:\Projects\ART\scripts\preview\lower.jpg", quality=80)
print("lower saved")
