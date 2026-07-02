# Hairstyle AI

Hairstyle AI is a full-stack demo app that lets users upload a face photo, receive hairstyle recommendations, and generate multiple hairstyle-style variants from the same image. The backend is built with FastAPI and the frontend is a clean React + Vite + Tailwind experience.

## Features
- Upload a single face photo
- Receive hairstyle recommendations based on a lightweight face-shape estimate
- Get prompt suggestions for hairstyle generation
- Generate multiple hairstyle style variants from the same photo
- Clean dark UI with responsive cards and loading states

## Tech Stack
- Frontend: React, Vite, Tailwind CSS, Axios
- Backend: FastAPI, Uvicorn, OpenCV, Pillow, NumPy, python-multipart

## Project Structure
- backend/app/routes for API routes
- backend/app/services for analysis and generation logic
- backend/app/schemas for request/response models
- frontend/src for the React UI

## Backend Setup
1. Open a terminal in the backend folder.
2. Create and activate a virtual environment.
3. Install requirements:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the backend:
   ```bash
   python run.py
   ```

## Frontend Setup
1. Open a terminal in the frontend folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Local URLs
- Backend: http://127.0.0.1:8000
- Frontend: http://127.0.0.1:5173

## Example API Endpoints
- GET /health
- POST /recommend
- POST /generate

## Future Improvements
- Replace the mock generator with OpenAI image editing or Stable Diffusion
- Add segmentation-based hairstyle transfer
- Improve face-shape analysis with MediaPipe and deeper computer-vision logic
