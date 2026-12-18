"""Health-check endpoint for uptime and cold-start checks."""

from fastapi import APIRouter

from app.core.config import settings

router = APIRouter(tags=["health"])


@router.get("/health")
def health_check() -> dict[str, str]:
    """Return service health metadata."""
    return {
        "status": "ok",
        "environment": settings.environment,
        "version": "0.1.0",
    }
