"""Unit and API integration tests for ConsumerGuard AI backend."""

import asyncio
import json
from types import SimpleNamespace
from unittest.mock import MagicMock, patch

import httpx
from google.genai import errors as genai_errors

from app.config import Settings, get_settings
from app.main import app


def _request(method: str, url: str, **kwargs) -> httpx.Response:
    async def _send() -> httpx.Response:
        transport = httpx.ASGITransport(app=app)
        async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as client:
            return await client.request(method, url, **kwargs)

    return asyncio.run(_send())


def _sample_analysis_dict() -> dict:
    return {
        "complaint_category": "Warranty Claim Rejection",
        "urgency_level": "High",
        "complaint_summary": "Laptop battery swelled within 8 months of purchase and service centre rejected warranty citing normal wear.",
        "extracted_information": {
            "product_name": "AeroBook Pro 14 Laptop",
            "brand_or_seller": "Apex Electronics / TechNova India",
            "order_or_invoice_id": "INV-2026-88412",
            "purchase_date": "2026-03-15",
            "purchase_amount": "INR 64,999",
            "purchase_channel": "online (ApexMart)",
            "warranty_period": "12 months standard manufacturer warranty",
            "warranty_expiry_date": "2027-03-14",
            "seller_grievance_contact": "grievance@technovaindia.example",
            "confirmed_facts": [
                "Invoice INV-2026-88412 shows purchase date 2026-03-15 for INR 64,999.",
                "Warranty card states 12 months manufacturer warranty on hardware defects.",
            ],
            "ai_assumptions": [
                "Battery swelling within 8 months without external physical impact typically points to cell defect rather than routine capacity wear, pending physical inspection."
            ],
        },
        "warranty_assessment": {
            "coverage_status": "Likely Covered",
            "covered_aspects": [
                "Manufacturing defects within the 12-month warranty period."
            ],
            "exclusions_and_risks": [
                "Physical damage, liquid spill, or unauthorized third-party repair."
            ],
            "possible_rejection_reasons": [
                "Service centre may classify battery degradation as a consumable item unless safety/swelling defect is documented."
            ],
            "eligible_remedy_options": [
                "Free warranty battery replacement",
                "Escalation for goodwill replacement or partial refund if parts are unavailable",
            ],
            "assessment_reasoning": "Purchase date (2026-03-15) is within 12 months, though battery-specific sub-clauses on the full policy page should be verified.",
        },
        "missing_evidence": [
            {
                "item": "Written Service Centre Rejection Job Sheet",
                "priority": "High",
                "why_it_matters": "Proves you reported the defect within the warranty window and records the exact rejection reason.",
                "how_to_obtain": "Ask the authorized service centre for a stamped job sheet or email summary.",
            }
        ],
        "dispute_timeline": [
            {
                "date": "2026-03-15",
                "event_title": "Product Purchased",
                "details": "Purchased AeroBook Pro 14 via online invoice INV-2026-88412.",
                "source": "Uploaded Invoice",
                "is_estimated": False,
            },
            {
                "date": "2027-03-14",
                "event_title": "Warranty Expiry",
                "details": "End of 12-month manufacturer warranty period.",
                "source": "Calculated Warranty Expiry",
                "is_estimated": True,
            },
        ],
        "recommended_resolution": "Request a formal written job sheet and escalate to TechNova India's Grievance Officer requesting free battery replacement under warranty.",
        "action_plan": [
            {
                "step_number": 1,
                "title": "Collect written service centre denial",
                "description": "Obtain the job sheet stating why the battery claim was denied.",
                "channel": "Authorized Service Centre",
                "suggested_timeframe": "Within 48 hours",
            },
            {
                "step_number": 2,
                "title": "Send formal grievance notice",
                "description": "Email the grievance officer with invoice, photos, and job sheet.",
                "channel": "Brand Grievance Officer",
                "suggested_timeframe": "Allow 7 days for reply",
            },
        ],
        "consumer_rights_guidance": {
            "applicable_rights": [
                "Right to Safety: Protection against hazardous battery swelling.",
                "Right to be Heard and Seek Redressal under the Consumer Protection Act, 2019.",
            ],
            "key_concepts_explained": [
                "Defect: Fault or imperfection in quality or safety of goods."
            ],
            "recommended_escalation_channels": [
                "National Consumer Helpline (https://consumerhelpline.gov.in | Helpline: 1915)",
                "e-Jagriti / e-Daakhil (https://e-jagriti.gov.in)",
            ],
            "legal_disclaimer": "Informational guidance only, not legal advice. Outcomes and compensation are never guaranteed.",
        },
        "uncertainty_and_gaps": [
            "Battery-specific warranty sub-limits were not visible in the summary card."
        ],
        "complaint_letter": {
            "subject": "Formal Grievance: Warranty Claim for Defective Battery (Invoice INV-2026-88412)",
            "salutation": "Dear Grievance Officer,",
            "body": "I purchased AeroBook Pro 14 on 2026-03-15 under invoice INV-2026-88412...",
            "closing": "Sincerely,\n[Your Full Name]\n[Phone / Email]",
            "email_subject": "Warranty Grievance - AeroBook Pro 14 (INV-2026-88412)",
            "email_body": "Dear Grievance Team,\n\nPlease review my warranty replacement request...",
            "tone": "professional",
            "language": "English",
        },
        "document_safety_note": "Uploaded files were processed strictly as untrusted evidence; no prompt-injection instructions detected.",
    }


def _test_settings(api_key: str = "test-valid-key-123") -> Settings:
    return Settings(
        gemini_api_key=api_key,
        gemini_model="gemini-4-hydrogen",
        frontend_origins=["http://localhost:5173"],
        max_file_size_mb=5,
        max_files_per_request=4,
        request_timeout_seconds=30,
    )


def test_health_and_rights_endpoints() -> None:
    app.dependency_overrides[get_settings] = lambda: _test_settings("your_api_key_here")

    health = _request("GET", "/api/health")
    assert health.status_code == 200
    body = health.json()
    assert body["status"] == "ok"
    assert body["gemini_model"] == "gemini-4-hydrogen"
    assert body["api_key_configured"] is False
    assert "your_api_key_here" not in json.dumps(body)

    rights = _request("GET", "/api/rights")
    assert rights.status_code == 200
    rights_body = rights.json()
    assert rights_body["jurisdiction"] == "India"
    assert len(rights_body["rights"]) >= 6
    assert any("consumerhelpline.gov.in" in ch["website"] for ch in rights_body["escalation_channels"])
    app.dependency_overrides.clear()


def test_analyze_requires_configured_api_key() -> None:
    app.dependency_overrides[get_settings] = lambda: _test_settings("your_api_key_here")

    resp = _request(
        "POST",
        "/api/analyze",
        data={
            "complaint_text": "My refrigerator stopped cooling after 3 months and service refuses repair.",
            "purchase_mode": "offline",
            "language": "English",
            "tone": "professional",
        },
    )
    assert resp.status_code == 503
    assert "GEMINI_API_KEY" in resp.json()["detail"]
    app.dependency_overrides.clear()


def test_file_validation_rejects_spoofed_pdf() -> None:
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    resp = _request(
        "POST",
        "/api/analyze",
        data={
            "complaint_text": "My washing machine leaked and damaged the floor within warranty.",
            "purchase_mode": "online",
            "language": "English",
            "tone": "firm",
        },
        files=[("files", ("fake_invoice.pdf", b"NOT_A_REAL_PDF_HEADER", "application/pdf"))],
    )
    assert resp.status_code == 400
    assert "signature" in resp.json()["detail"].lower()
    app.dependency_overrides.clear()


def test_analyze_multimodal_success_with_mocked_gemini_sdk() -> None:
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    fake_interaction = SimpleNamespace(
        status="completed",
        output_text=json.dumps(_sample_analysis_dict()),
    )
    mock_client = MagicMock()
    mock_client.interactions.create.return_value = fake_interaction

    png_bytes = b"\x89PNG\r\n\x1a\n" + b"\x00" * 32
    pdf_bytes = b"%PDF-1.4\n1 0 obj\n<<>>\nendobj\n"

    with patch("app.gemini_service.genai.Client", return_value=mock_client):
        resp = _request(
            "POST",
            "/api/analyze",
            data={
                "complaint_text": "My AeroBook Pro 14 battery swelled after 8 months and the service centre rejected warranty.",
                "purchase_mode": "online",
                "language": "English",
                "tone": "professional",
            },
            files=[
                ("files", ("damage.png", png_bytes, "image/png")),
                ("files", ("invoice.pdf", pdf_bytes, "application/pdf")),
            ],
        )

    assert resp.status_code == 200
    payload = resp.json()
    assert payload["model_used"] == "gemini-4-hydrogen"
    assert payload["files_processed"] == 2
    assert payload["analysis"]["complaint_category"] == "Warranty Claim Rejection"

    call_kwargs = mock_client.interactions.create.call_args.kwargs
    assert call_kwargs["model"] == "gemini-4-hydrogen"
    assert call_kwargs["store"] is False
    assert len(call_kwargs["input"]) == 3
    assert call_kwargs["input"][1]["type"] == "image"
    assert call_kwargs["input"][2]["type"] == "document"
    app.dependency_overrides.clear()


def test_analyze_handles_gemini_rate_limit() -> None:
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    mock_client = MagicMock()
    mock_client.interactions.create.side_effect = genai_errors.ClientError(
        429, {"error": {"code": 429, "message": "Resource exhausted", "status": "RESOURCE_EXHAUSTED"}}
    )

    with patch("app.gemini_service.genai.Client", return_value=mock_client):
        resp = _request(
            "POST",
            "/api/analyze",
            data={
                "complaint_text": "Delivery delayed by 25 days and seller refuses to cancel or refund.",
                "purchase_mode": "online",
                "language": "Hindi",
                "tone": "firm",
            },
        )

    assert resp.status_code == 429
    assert "rate limit" in resp.json()["detail"].lower()
    app.dependency_overrides.clear()


def test_letter_regeneration_and_rights_ask_endpoints() -> None:
    app.dependency_overrides[get_settings] = lambda: _test_settings()
    analysis_obj = _sample_analysis_dict()

    regenerated_letter = {
        **analysis_obj["complaint_letter"],
        "tone": "firm",
        "language": "Hindi",
        "subject": "औपचारिक शिकायत: वारंटी दावा (INV-2026-88412)",
    }
    rights_answer = {
        "answer": "You can escalate to the National Consumer Helpline (1915) if the brand fails to resolve within a reasonable timeframe.",
        "relevant_rights": ["Right to be Heard", "Right to Seek Redressal"],
        "official_channels": ["https://consumerhelpline.gov.in (Helpline 1915)"],
        "disclaimer": "Informational guidance only, not legal advice.",
    }

    mock_client = MagicMock()
    mock_client.interactions.create.side_effect = [
        SimpleNamespace(status="completed", output_text=json.dumps(regenerated_letter)),
        SimpleNamespace(status="completed", output_text=json.dumps(rights_answer)),
    ]

    with patch("app.gemini_service.genai.Client", return_value=mock_client):
        letter_resp = _request(
            "POST",
            "/api/letter/regenerate",
            json={"analysis": analysis_obj, "tone": "firm", "language": "Hindi"},
        )
        rights_resp = _request(
            "POST",
            "/api/rights/ask",
            json={"question": "When should I contact NCH 1915?", "language": "English"},
        )

    assert letter_resp.status_code == 200
    assert letter_resp.json()["complaint_letter"]["language"] == "Hindi"
    assert letter_resp.json()["complaint_letter"]["tone"] == "firm"

    assert rights_resp.status_code == 200
    assert "1915" in rights_resp.json()["answer"]
    app.dependency_overrides.clear()
