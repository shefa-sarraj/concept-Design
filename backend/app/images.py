"""Checks an uploaded image and turns it into a WebP the site can show.

The file's name and the type the browser claims are not trusted: Pillow reads
the bytes themselves. Saving a fresh WebP also drops everything else the
original carried, such as EXIF data with the GPS place a photo was taken.
"""

import io
from dataclasses import dataclass

from PIL import Image, UnidentifiedImageError

from app.core.config import settings

ALLOWED = {"JPEG", "PNG", "WEBP"}
# Refuse images so large they could use up the server's memory when opened.
MAX_PIXELS = 40_000_000
Image.MAX_IMAGE_PIXELS = MAX_PIXELS


class BadImage(ValueError):
    """The upload is not an image the site accepts."""


@dataclass
class WebP:
    data: bytes
    width: int
    height: int


def to_webp(raw: bytes) -> WebP:
    try:
        with Image.open(io.BytesIO(raw)) as probe:
            kind = probe.format
            probe.verify()  # checks the file is whole, without decoding every pixel
        if kind not in ALLOWED:
            raise BadImage(f"Use a JPEG, PNG or WebP image, not {kind}.")
        image = Image.open(io.BytesIO(raw))
        image.load()
    except (UnidentifiedImageError, OSError, SyntaxError) as error:
        raise BadImage("This file is not an image, or it is damaged.") from error
    except Image.DecompressionBombError as error:
        raise BadImage("This image is too large.") from error

    image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
    if image.width > settings.max_image_width:
        height = round(image.height * settings.max_image_width / image.width)
        image = image.resize((settings.max_image_width, height), Image.Resampling.LANCZOS)

    out = io.BytesIO()
    image.save(out, format="WEBP", quality=82, method=6)
    return WebP(out.getvalue(), image.width, image.height)
