"""FastAPI entrypoint for ConsumerGuard AI."""

from typing import List, Optional

from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware

from .config import Settings, get_settings
from .consumer_rights_data import (
    OFFICIAL_ESCALATION_CHANNELS,
    VERIFIED_CONSUMER_RIGHTS,
    VERIFIED_KEY_CONCEPTS,
)
from .file_validator import validate_uploaded_files
from .gemini_service import (
    analyze_consumer_dispute,
    explain_consumer_right,
    regenerate_complaint_letter,
)
from .schemas import (
    AnalyzeResponse,
    LetterRegenerateRequest,
    LetterRegenerateResponse,
    LetterTone,
    PurchaseMode,
    RightsQuestionRequest,
    RightsQuestionResponse,
    SupportedLanguage,
)

app = FastAPI(
    title="ConsumerGuard AI API",
    description="Multimodal AI backend for evidence-driven consumer dispute resolution powered by Google Gemini.",
    version="1.0.0",
)

_settings = get_settings()
app.add_middleware(
    CORSMiddleware,
    allow_origins=_settings.frontend_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check(settings: Settings = Depends(get_settings)) -> dict:
    """Return service readiness without exposing any secrets."""
    return {
        "status": "ok",
        "service": "ConsumerGuard AI",
        "gemini_model": settings.gemini_model,
        "api_key_configured": settings.is_api_key_configured,
        "max_file_size_mb": settings.max_file_size_mb,
        "max_files_per_request": settings.max_files_per_request,
        "supported_languages": [lang.value for lang in SupportedLanguage],
        "privacy_mode": "ephemeral_in_memory_no_persistent_document_storage",
    }


@app.get("/api/rights")
def get_verified_rights() -> dict:
    """Return verified Indian consumer protection rights and official portals."""
    return {
        "jurisdiction": "India",
        "rights": VERIFIED_CONSUMER_RIGHTS,
        "key_concepts": VERIFIED_KEY_CONCEPTS,
        "escalation_channels": OFFICIAL_ESCALATION_CHANNELS,
        "disclaimer": (
            "Informational guidance only. ConsumerGuard AI does not provide professional legal "
            "advice and cannot guarantee warranty approval, refunds, or compensation."
        ),
    }


@app.post("/api/analyze", response_model=AnalyzeResponse)
async def analyze_dispute_endpoint(
    complaint_text: str = Form(..., min_length=15, max_length=8000),
    purchase_mode: PurchaseMode = Form(PurchaseMode.ONLINE),
    language: SupportedLanguage = Form(SupportedLanguage.ENGLISH),
    tone: LetterTone = Form(LetterTone.PROFESSIONAL),
    consumer_name: Optional[str] = Form(None),
    order_reference: Optional[str] = Form(None),
    files: List[UploadFile] = File(default=[]),
    settings: Settings = Depends(get_settings),
) -> AnalyzeResponse:
    """Analyze consumer complaint text and uploaded invoices, warranties, photos, or screenshots."""
    if not complaint_text.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please describe your consumer complaint before starting analysis.",
        )

    validated_files = await validate_uploaded_files(
        files=files,
        max_file_size_bytes=settings.max_file_size_bytes,
        max_files=settings.max_files_per_request,
    )

    analysis = await analyze_consumer_dispute(
        settings=settings,
        complaint_text=complaint_text,
        purchase_mode=purchase_mode,
        language=language,
        tone=tone,
        files=validated_files,
        consumer_name=consumer_name or "",
        order_reference=order_reference or "",
    )

    return AnalyzeResponse(
        model_used=settings.gemini_model,
        files_processed=len(validated_files),
        analysis=analysis,
    )


@app.post("/api/letter/regenerate", response_model=LetterRegenerateResponse)
async def regenerate_letter_endpoint(
    payload: LetterRegenerateRequest,
    settings: Settings = Depends(get_settings),
) -> LetterRegenerateResponse:
    """Regenerate or translate the complaint letter and email in a new tone or language."""
    letter = await regenerate_complaint_letter(settings=settings, request=payload)
    return LetterRegenerateResponse(
        model_used=settings.gemini_model,
        complaint_letter=letter,
    )


@app.post("/api/rights/ask", response_model=RightsQuestionResponse)
async def ask_consumer_rights_endpoint(
    payload: RightsQuestionRequest,
    settings: Settings = Depends(get_settings),
) -> RightsQuestionResponse:
    """Answer a consumer rights question strictly grounded in verified Indian consumer protection references."""
    if not payload.question.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please enter a consumer rights or escalation question.",
        )
    return await explain_consumer_right(settings=settings, request=payload)
