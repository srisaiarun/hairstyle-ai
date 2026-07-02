from pydantic import BaseModel


class GeneratedImageItem(BaseModel):
    id: str
    title: str
    image_url: str
    hairstyle_name: str | None = None
    prompt: str | None = None


class GenerationResponse(BaseModel):
    success: bool
    prompt_used: str
    generated_images: list[GeneratedImageItem]
