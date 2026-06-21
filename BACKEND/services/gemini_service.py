import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-2.5-flash").strip().strip('"').strip("'")

if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY is not set in environment variables")

genai.configure(api_key=GEMINI_API_KEY)

_model = genai.GenerativeModel(GEMINI_MODEL_NAME)

async def call_gemini(prompt: str) -> str:
    if not prompt or not prompt.strip():
        raise ValueError("Prompt cannot be empty")

    try:
        response = _model.generate_content(prompt)
        text = response.text
    except Exception as e:
        raise RuntimeError(f"Failed to get response from Gemini: {str(e)}")

    if not text or not text.strip():
        raise RuntimeError("Gemini returned an empty response (possibly blocked by safety filters)")

    return text.strip()