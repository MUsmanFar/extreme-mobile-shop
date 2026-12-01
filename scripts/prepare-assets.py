"""Rebuild the showroom's local web images with Python 3 and Pillow.

Run from any directory. Byte-identical originals are archived on the first run.
Photo rectangles use EXIF-oriented, half-open pixel coordinates.
"""

from __future__ import annotations

import base64
import hashlib
import io
import json
import shutil
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps


ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "source-assets"
OUTPUT = ROOT / "public" / "images"
DATA = ROOT / "src" / "data" / "photos.ts"


@dataclass(frozen=True)
class Photo:
    file: str
    crop: tuple[int, int, int, int] | None
    alt: str
    position: str
    widths: tuple[int, ...] = (480, 800, 1170, 1600, 2080)
    brightness: float = 1.0
    contrast: float = 1.0


FRONT = "2026_11_30_05_13_04_IMG_4459.JPG"
CUSTOMERS = "2026_11_30_05_13_49_IMG_4461.JPG"
INSIDE = "2026_11_30_05_18_01_IMG_4462.JPG"
PHONES = "2026_11_30_05_18_10_IMG_4463.PNG"
TABLETS = "2026_11_30_05_18_15_IMG_4464.PNG"
LOGO = "extreme-logo.PNG"

PHOTOS = {
    "storefront": Photo(FRONT, (0, 200, 1170, 1077), "The glass entrance to Extreme Mobiles, with the counters and customers visible inside", "52% 58%", brightness=1.025, contrast=1.015),
    "customers": Photo(CUSTOMERS, (0, 0, 1170, 1537), "Customers gathered at the glass counter beneath the green illuminated sign", "54% 68%", brightness=1.02),
    "showroom": Photo(INSIDE, (226, 0, 2306, 1170), "A busy day inside the showroom with customers along both sides of the display counters", "56% 64%", contrast=1.015),
    "phones": Photo(PHONES, (0, 486, 1170, 2046), "Boxed and loose smartphones at the counter beneath the illuminated Extreme Mobiles sign", "52% 65%", brightness=1.025),
    "tablets": Photo(TABLETS, (0, 486, 1170, 2046), "Boxed tablets on a glass counter in front of the Extreme Mobiles wholesale dealer sign", "50% 70%"),
    "signage": Photo(TABLETS, (0, 619, 1020, 1152), "The blue Extreme lettering and green X on the showroom wall", "50% 50%"),
    "phone-detail": Photo(PHONES, (90, 1584, 1125, 2004), "Rows of individual smartphones beneath the showroom counter glass", "50% 52%", brightness=1.025),
    "boxed-phones": Photo(PHONES, (0, 1150, 1170, 1526), "Boxed smartphones lined up on the glass counter", "50% 50%", brightness=1.025),
    "tablet-detail": Photo(TABLETS, (0, 1496, 1170, 1884), "Five boxed tablets on display at Extreme Mobiles", "50% 50%"),
    "logo": Photo(LOGO, None, "Extreme Mobiles", "50% 50%", (192, 384, 640, 1024)),
}


def archive_original(name: str) -> Path:
    archived = ORIGINALS / name
    supplied = ROOT / name
    if archived.is_file():
        if supplied.is_file() and archived.read_bytes() != supplied.read_bytes():
            raise ValueError(f"Archived file differs from supplied original: {name}")
    else:
        shutil.copyfile(supplied, archived)
    return archived


def save_webp(image: Image.Image, dest: Path | io.BytesIO, *, logo: bool, tiny: bool = False) -> None:
    image.save(dest, format="WEBP", method=6, quality=40 if tiny else (92 if logo else 82), exif=b"", icc_profile=None)


def generate() -> None:
    ORIGINALS.mkdir(exist_ok=True)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    DATA.parent.mkdir(parents=True, exist_ok=True)
    metadata = {}
    for key, photo in PHOTOS.items():
        original = archive_original(photo.file)
        with Image.open(original) as source:
            image = ImageOps.exif_transpose(source)
        if photo.crop:
            image = image.crop(photo.crop)
        if photo.brightness != 1:
            image = ImageEnhance.Brightness(image).enhance(photo.brightness)
        if photo.contrast != 1:
            image = ImageEnhance.Contrast(image).enhance(photo.contrast)

        logo = key == "logo"
        widths = sorted({w for w in photo.widths if w < image.width} | {min(image.width, max(photo.widths))})
        variants = {}
        for width in widths:
            # The unsuffixed file is the largest available rendition.
            filename = f"{key}.webp" if width == widths[-1] else f"{key}-{width}.webp"
            height = round(image.height * width / image.width)
            resized = image.resize((width, height), Image.Resampling.LANCZOS)
            save_webp(resized, OUTPUT / filename, logo=logo)
            variants[width] = "/images/" + filename

        tiny = image.copy()
        tiny.thumbnail((24, 24), Image.Resampling.LANCZOS)
        placeholder = io.BytesIO()
        save_webp(tiny, placeholder, logo=logo, tiny=True)
        metadata[key] = {
            "src": variants[widths[-1]],
            "width": widths[-1],
            "height": round(image.height * widths[-1] / image.width),
            "alt": photo.alt,
            "position": photo.position,
            "blurDataURL": "data:image/webp;base64," + base64.b64encode(placeholder.getvalue()).decode(),
            "srcSet": ", ".join(f"{path} {width}w" for width, path in variants.items()),
        }
        print(f"{key:14} {image.width}x{image.height} from {photo.file}, widths {widths}")

    header = """// Generated by scripts/prepare-assets.py from the supplied photographs.
export type ShowroomPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  position: string;
  blurDataURL: string;
  srcSet: string;
};

export const photos = """
    DATA.write_text(header + json.dumps(metadata, indent=2) + " as const satisfies Record<string, ShowroomPhoto>;\n\nexport type PhotoKey = keyof typeof photos;\n", encoding="utf-8")
    for name in dict.fromkeys(photo.file for photo in PHOTOS.values()):
        print(hashlib.sha256((ORIGINALS / name).read_bytes()).hexdigest(), name)


if __name__ == "__main__":
    generate()
