from app.utils.constants import DEFAULT_PROMPT


FACE_SHAPE_MAP = {
    "Oval": [
        "Textured Crop",
        "Side Part",
        "Quiff",
        "Layered Fringe",
    ],
    "Round": [
        "Pompadour",
        "Spiky Top",
        "Side Fade",
        "Angular Fringe",
    ],
    "Square": [
        "Buzz Cut",
        "Crew Cut",
        "Textured Top",
        "Side Part",
    ],
    "Heart": [
        "Curtains",
        "Soft Fringe",
        "Layered Medium Cut",
        "Textured Waves",
    ],
    "Long": [
        "Fringe Cut",
        "Messy Medium Cut",
        "Side Swept Style",
        "Wavy Crop",
    ],
}


def recommend_hairstyles(face_shape: str, prompt: str | None = None) -> tuple[list[str], list[str]]:
    """Return hairstyle recommendations and prompt suggestions based on the face shape."""
    normalized_shape = (face_shape or "Oval").strip().capitalize()
    recommendations = FACE_SHAPE_MAP.get(normalized_shape, FACE_SHAPE_MAP["Oval"])

    prompt_suggestions = [
        f"realistic hairstyle try-on, {recommendations[0].lower()}, natural hair, front portrait",
        f"korean hairstyle inspired by {recommendations[1].lower()}, realistic face preservation",
        f"clean professional styling, {recommendations[2].lower()}, soft lighting",
        DEFAULT_PROMPT,
    ]

    if prompt:
        prompt_suggestions.insert(0, prompt)

    return recommendations, prompt_suggestions
