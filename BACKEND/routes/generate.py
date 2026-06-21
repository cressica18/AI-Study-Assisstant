from fastapi import APIRouter, HTTPException
from schemas.request_models import GenerateRequest, GenerateResponse
from prompts.prompt_templates import PROMPT_TEMPLATES
from services.gemini_service import call_gemini

router = APIRouter()


@router.post("/generate", response_model=GenerateResponse)
async def generate_content(request: GenerateRequest):
    feature = request.feature

    if feature not in PROMPT_TEMPLATES:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid feature '{feature}'. Valid features: {list(PROMPT_TEMPLATES.keys())}",
        )

    template = PROMPT_TEMPLATES[feature]

    if feature == "translate_text":
        if not request.target_language or not request.target_language.strip():
            raise HTTPException(
                status_code=400,
                detail="target_language is required for translate_text feature",
            )
        prompt = template.format(text=request.text, target_language=request.target_language)
    else:
        prompt = template.format(text=request.text)

    try:
        result = await call_gemini(prompt)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Gemini API error: {str(e)}")

    return GenerateResponse(feature=feature, response=result)