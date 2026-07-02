from __future__ import annotations

import os
from datetime import datetime
from pathlib import Path
from typing import List

from PIL import Image, ImageDraw, ImageFont

from app.services.image_storage import get_public_url


def generate_hairstyle_variants(image_path: str, prompt: str, num_outputs: int = 4) -> list[dict]:
    """Generate hairstyle variants using a mock pipeline for now.

    This is structured so a real AI image-generation API can replace it later.
    """
    source = Image.open(image_path).convert("RGB")
    width, height = source.size

    generated_items: List[dict] = []
    variants = [
        ("Textured Crop", "textured crop"),
        ("Soft Wave", "soft wave"),
        ("Modern Fringe", "modern fringe"),
        ("Clean Fade", "clean fade"),
    ]

    for index in range(min(max(1, num_outputs), len(variants))):
        title, variant_name = variants[index]
        variant_image = source.copy()
        draw = ImageDraw.Draw(variant_image)

        try:
            font = ImageFont.load_default()
        except Exception:
            font = None

        label = f"{title}"
        text_color = (255, 255, 255)
        box_color = (20, 20, 20)
        text_position = (24, 24)
        draw.rectangle([text_position[0] - 8, text_position[1] - 6, width - 24, text_position[1] + 34], fill=box_color)
        if font is not None:
            draw.text(text_position, label, fill=text_color, font=font)
        else:
            draw.text(text_position, label, fill=text_color)

        output_dir = Path(image_path).resolve().parent.parent / "generated"
        output_dir.mkdir(parents=True, exist_ok=True)
        file_name = f"{Path(image_path).stem}_{index + 1}_{datetime.utcnow().strftime('%Y%m%d%H%M%S')}.jpg"
        output_path = output_dir / file_name
        variant_image.save(output_path, format="JPEG")

        generated_items.append(
            {
                "id": f"variant-{index + 1}",
                "title": title,
                "image_url": get_public_url(output_path.name, "generated"),
                "hairstyle_name": variant_name,
                "prompt": prompt,
            }
        )

    return generated_items


# TODO: integrate OpenAI image editing / image generation APIs.
# TODO: integrate Stable Diffusion / ControlNet / inpainting later.
