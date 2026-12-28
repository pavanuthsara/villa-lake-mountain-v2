"""Generate web-sized copies of the villa photos.

The originals in src/assets are camera exports of up to 8000px and 3 MB each.
The site only ever loads the copies this script writes to src/assets/optimized,
plus the manifest that gives <Photo> their dimensions and placeholder colour.

Usage:  pip install pillow  &&  python scripts/optimize_images.py
To add a photo, add a line to PHOTOS and run the script again.
"""

import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

ASSETS = Path(__file__).resolve().parent.parent / "src" / "assets"
OUT = ASSETS / "optimized"
WIDTHS = (640, 1280, 2000)
QUALITY = 76

UPPER = "villaPages/upperVillaImages/Villa Lake Mountain -"
GROUND = "villaPages/groundVillaImages/MN0_"
ENTIRE = "villaPages/entireVillaImages/"

# name used in the code -> original file, relative to src/assets
PHOTOS = {
    "hero-balcony": "heroImages/villaLakeMountainDroneView.webp",
    "hero-terrace": "heroImages/VillaLakeMountainTouristFamily.webp",
    "hero-lakeside": "heroImages/villaLakeMountainGroundGirl.webp",
    "hero-bedroom": "heroImages/villaLakeMountainBedRoom.webp",
    "intro-blessing": "introImages/intro1.webp",
    "intro-hammock": "introImages/intro2.webp",
    "intro-balcony": "introImages/intro4.webp",
    "entire-aerial": ENTIRE + "DJI_0023-2.webp",
    "entire-dusk": ENTIRE + "MN0_5028.webp",
    "entire-front": ENTIRE + "MN0_5094.webp",
    "ground-family": "villaPages/groundVillaImages/groundvillathumbnail1.webp",
    "ground-bedroom": GROUND + "4702.webp",
    "ground-bedroom-windows": GROUND + "4719.webp",
    "ground-single": GROUND + "4742 2.webp",
    "ground-bathroom": GROUND + "4772.webp",
    "ground-dining": GROUND + "4835.webp",
    "ground-dining-kitchen": GROUND + "4838.webp",
    "ground-living": GROUND + "4883.webp",
    "ground-courtyard": GROUND + "4985.webp",
    "ground-outdoor-shower": GROUND + "4994.webp",
    "ground-verandah": GROUND + "5040.webp",
    "ground-kitchen": GROUND + "5136.webp",
    "ground-swing": GROUND + "5403.webp",
    "upper-living": UPPER + "3.webp",
    "upper-garden": UPPER + "72.webp",
    "upper-hammock": UPPER + "77.webp",
    "upper-bedroom-balcony": UPPER + "83.webp",
    "upper-bathroom": UPPER + "90.webp",
    "upper-bedroom-lake": UPPER + "95.webp",
    "upper-breakfast": UPPER + "98.webp",
    "upper-single": UPPER + "106.webp",
    "upper-lounge": UPPER + "108.webp",
    "upper-kitchen": UPPER + "114.webp",
    "upper-verandah-table": UPPER + "120.webp",
    "upper-bedroom": UPPER + "127.webp",
}


def optimize(entry):
    name, source = entry
    image = ImageOps.exif_transpose(Image.open(ASSETS / source).convert("RGB"))
    width, height = image.size
    widths = [w for w in WIDTHS if w <= width] or [width]
    for w in widths:
        size = (w, round(height * w / width))
        image.resize(size, Image.LANCZOS).save(
            OUT / f"{name}-{w}.webp", quality=QUALITY, method=5
        )
    r, g, b = image.resize((1, 1), Image.BOX).getpixel((0, 0))
    largest = widths[-1]
    return name, {
        "widths": widths,
        "width": largest,
        "height": round(height * largest / width),
        "color": f"#{r:02x}{g:02x}{b:02x}",
    }


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    with ThreadPoolExecutor(6) as pool:
        manifest = dict(pool.map(optimize, PHOTOS.items()))
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"Wrote {len(manifest)} photos to {OUT}")
