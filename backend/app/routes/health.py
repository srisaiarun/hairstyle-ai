from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "Hairstyle AI backend",
        "message": "The backend is running smoothly.",
    }
