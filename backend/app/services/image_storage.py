import os
import uuid
from pathlib import Path
from typing import Tuple

from fastapi import UploadFile

BASE_DIR = Path(__file__).resolve().parent.parent
UPLOAD_DIR = BASE_DIR / "uploads"
GENERATED_DIR = BASE_DIR / "generated"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
GENERATED_DIR.mkdir(parents=True, exist_ok=True)


def save_upload_file(upload: UploadFile) -> Tuple[str, str]:
    """Save an uploaded image to disk and return the local path and public URL."""
    file_extension = Path(upload.filename or "image.jpg").suffix.lower() or ".jpg"
    unique_name = f"{uuid.uuid4().hex}{file_extension}"
    destination = UPLOAD_DIR / unique_name

    contents = upload.file.read()
    with destination.open("wb") as handle:
        handle.write(contents)

    return str(destination), get_public_url(unique_name, "uploads")


def get_public_url(filename: str, folder: str) -> str:
    """Return a URL string for a saved asset."""
    return f"http://127.0.0.1:8000/{folder}/{filename}"
