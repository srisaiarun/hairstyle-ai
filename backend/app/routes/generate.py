from fastapi import APIRouter, File, Form, HTTPException, UploadFile, status

from app.schemas.generate_schema import GenerationResponse
from app.services.hairstyle_generator import generate_hairstyle_variants
from app.services.image_storage import save_upload_file
from app.utils.constants import DEFAULT_PROMPT
from app.utils.image_utils import is_valid_image

router = APIRouter()


@router.post("/generate", response_model=GenerationResponse)
async def generate_hairstyles(
    file: UploadFile = File(...),
    prompt: str | None = Form(default=None),
    num_outputs: int = Form(default=4),
):
    if not file.filename:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Please upload an image.")

    saved_path, _ = save_upload_file(file)

    if not is_valid_image(saved_path):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="The uploaded file is not a valid image.")

    final_prompt = prompt or DEFAULT_PROMPT
    generated_images = generate_hairstyle_variants(
        saved_path,
        prompt=final_prompt,
        num_outputs=num_outputs,
    )

    return GenerationResponse(
        success=True,
        prompt_used=final_prompt,
        generated_images=generated_images,
    )
