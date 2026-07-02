from pathlib import Path

from PIL import Image


def is_valid_image(path: str) -> bool:
    """Check that a file exists and can be opened as an image."""
    try:
        with Image.open(path) as image:
            image.verify()
        return True
    except Exception:
        return False
