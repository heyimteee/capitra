"""Tests for the health check API endpoint."""

from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app


def test_health_returns_ok() -> None:
    """GET /health should return HTTP 200 with expected status payload."""
    client = TestClient(app)
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "environment": settings.environment,
        "version": "0.1.0",
    }
