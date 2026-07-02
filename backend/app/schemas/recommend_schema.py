from pydantic import BaseModel


class RecommendationResponse(BaseModel):
    success: bool
    image_url: str
    face_shape: str
    gender_style_hint: str
    recommendations: list[str]
    prompt_suggestions: list[str]
    notes: str
