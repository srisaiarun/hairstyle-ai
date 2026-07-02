from pathlib import Path

from PIL import Image

try:
    import cv2
except Exception:  # pragma: no cover - optional dependency fallback
    cv2 = None


def analyze_face(image_path: str) -> dict:
    """Estimate basic face traits using OpenCV if available, otherwise use heuristics."""
    image = Image.open(image_path)
    width, height = image.size
    image.close()

    face_detected = False
    confidence = 0.6
    notes = "Estimated using basic facial proportions and image heuristics."

    if cv2 is not None:
        try:
            image_cv = cv2.imread(image_path)
            if image_cv is not None:
                gray = cv2.cvtColor(image_cv, cv2.COLOR_BGR2GRAY)
                face_cascade = cv2.CascadeClassifier(
                    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
                )
                if not face_cascade.empty():
                    faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=4)
                    if len(faces) > 0:
                        face_detected = True
                        confidence = min(0.95, 0.7 + len(faces) * 0.08)
                        notes = "Face detected with OpenCV and summarized into a lightweight estimate."
                    else:
                        notes = "No distinct face was detected; using a simple heuristic estimate."
        except Exception:
            notes = "OpenCV detection was unavailable; using a fallback heuristic estimate."

    face_shape = estimate_face_shape(width, height, face_detected)

    return {
        "face_detected": face_detected,
        "face_shape": face_shape,
        "confidence": round(confidence, 2),
        "notes": notes,
    }


def estimate_face_shape(width: int, height: int, face_detected: bool) -> str:
    """Return a simple face-shape estimate based on image proportions."""
    if height <= 0:
        return "Oval"

    ratio = width / height

    if ratio < 0.92:
        return "Round"
    if ratio < 1.08:
        return "Oval"
    if ratio < 1.2:
        return "Square"
    return "Long"
