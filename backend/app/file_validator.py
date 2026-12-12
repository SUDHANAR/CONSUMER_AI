"""Validation and safe in-memory handling for uploaded consumer documents."""

from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Sequence, Tuple

from fastapi import HTTPException, UploadFile, status

ALLOWED_MIME_TYPES: Dict[str, Tuple[str, ...]] = {
    "image/jpeg": (".jpg", ".jpeg"),
    "image/png": (".png",),
    "image/webp": (".webp",),
    "application/pdf": (".pdf",),
}

EXTENSION_TO_MIME: Dict[str, str] = {
    ext: mime for mime, exts in ALLOWED_MIME_TYPES.items() for ext in exts
}


@dataclass(frozen=True)
class ValidatedFile:
    filename: str
    mime_type: str
    content: bytes

    @property
    def is_pdf(self) -> bool:
        return self.mime_type == "application/pdf"

    @property
    def gemini_content_type(self) -> str:
        return "document" if self.is_pdf else "image"


def _detect_magic_mime(data: bytes) -> str | None:
    if data.startswith(b"%PDF-"):
        return "application/pdf"
    if data.startswith(b"\xff\xd8\xff"):
        return "image/jpeg"
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "image/png"
    if len(data) >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "image/webp"
    return None


def _sanitize_filename(raw_name: str | None, index: int) -> str:
    if not raw_name:
        return f"evidence_{index + 1}"
    # Strip directory components to avoid path traversal in prompts or logs
    base = Path(raw_name).name
    cleaned = "".join(ch for ch in base if ch.isalnum() or ch in ("-", "_", ".", " "))
    return cleaned.strip()[:100] or f"evidence_{index + 1}"


async def validate_uploaded_files(
    files: Sequence[UploadFile],
    max_file_size_bytes: int,
    max_files: int,
) -> List[ValidatedFile]:
    """Validate file count, extension, MIME type, magic bytes, and size in memory."""
    if len(files) > max_files:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Too many files uploaded. Maximum allowed per request is {max_files}.",
        )

    validated: List[ValidatedFile] = []
    for idx, upload in enumerate(files):
        safe_name = _sanitize_filename(upload.filename, idx)
        ext = Path(safe_name).suffix.lower()
        claimed_mime = (upload.content_type or "").lower().strip()

        if claimed_mime in ("", "application/octet-stream"):
            claimed_mime = EXTENSION_TO_MIME.get(ext, "")

        if claimed_mime not in ALLOWED_MIME_TYPES:
            raise HTTPException(
                status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
                detail=(
                    f"Unsupported file type for '{safe_name}'. "
                    "Allowed formats: PDF, PNG, JPG/JPEG, and WEBP."
                ),
            )

        if ext and ext not in ALLOWED_MIME_TYPES[claimed_mime]:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=(
                    f"File extension '{ext}' does not match content type '{claimed_mime}' "
                    f"for '{safe_name}'."
                ),
            )

        data = await upload.read()
        if not data:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Uploaded file '{safe_name}' is empty.",
            )

        if len(data) > max_file_size_bytes:
            max_mb = max_file_size_bytes // (1024 * 1024)
            raise HTTPException(
                status_code=status.HTTP_413_CONTENT_TOO_LARGE,
                detail=f"File '{safe_name}' exceeds the {max_mb} MB size limit.",
            )

        detected_mime = _detect_magic_mime(data)
        if detected_mime != claimed_mime:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=(
                    f"File signature for '{safe_name}' does not match a valid "
                    f"{claimed_mime} file."
                ),
            )

        validated.append(
            ValidatedFile(filename=safe_name, mime_type=detected_mime, content=data)
        )

    return validated
