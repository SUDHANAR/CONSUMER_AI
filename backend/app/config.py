"""Application configuration loaded from backend/.env."""

from dataclasses import dataclass
from functools import lru_cache
import os
from pathlib import Path
from typing import List

from dotenv import load_dotenv

BACKEND_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BACKEND_DIR / ".env")

DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen"
DEPRECATED_MODEL_PREFIXES = ("gemini-1.5", "gemini-2.0", "gemini-2.5", "gemini-4-argon")


@dataclass(frozen=True)
class Settings:
    gemini_api_key: str
    gemini_model: str
    frontend_origins: List[str]
    max_file_size_mb: int
    max_files_per_request: int
    request_timeout_seconds: int

    @property
    def max_file_size_bytes(self) -> int:
        return self.max_file_size_mb * 1024 * 1024

    @property
    def is_api_key_configured(self) -> bool:
        key = self.gemini_api_key.strip()
        return bool(key) and key != "your_api_key_here"


def _resolve_model(raw_model: str | None) -> str:
    candidate = (raw_model or "").strip() or DEFAULT_GEMINI_MODEL
    lowered = candidate.lower()
    if lowered.startswith(DEPRECATED_MODEL_PREFIXES):
        return DEFAULT_GEMINI_MODEL
    return candidate


@lru_cache
def get_settings() -> Settings:
    raw_origins = os.getenv(
        "FRONTEND_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    )
    origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]
    return Settings(
        gemini_api_key=os.getenv("GEMINI_API_KEY", "").strip(),
        gemini_model=_resolve_model(os.getenv("GEMINI_MODEL")),
        frontend_origins=origins,
        max_file_size_mb=int(os.getenv("MAX_FILE_SIZE_MB", "15")),
        max_files_per_request=int(os.getenv("MAX_FILES_PER_REQUEST", "6")),
        request_timeout_seconds=int(os.getenv("REQUEST_TIMEOUT_SECONDS", "90")),
    )
