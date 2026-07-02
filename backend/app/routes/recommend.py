from fastapi import APIRouter, File, Form, HTTPException, UploadFile, status

from app.schemas.recommend_schema import RecommendationResponse
from app.services.face_analysis import analyze_face
from app.services.image_storage import save_upload_file
from app.services.recommender import recommend_hairstyles
from app.utils.image_utils import is_valid_image

router = APIRouter()


@router.post("/recommend", response_model=RecommendationResponse)
async def recommend_hairstyle(
    file: UploadFile = File(...),
    prompt: str | None = Form(default=None),
):
    if not file.filename:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Please upload an image.")

    saved_path, image_url = save_upload_file(file)

    if not is_valid_image(saved_path):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="The uploaded file is not a valid image.")

    analysis = analyze_face(saved_path)
    recommendations, prompt_suggestions = recommend_hairstyles(
        analysis["face_shape"],
        prompt=prompt,
    )

    return RecommendationResponse(
        success=True,
        image_url=image_url,
        face_shape=analysis["face_shape"],
        gender_style_hint="balanced, modern, and flattering",
        recommendations=recommendations,
        prompt_suggestions=prompt_suggestions,
        notes=analysis["notes"],
    )
