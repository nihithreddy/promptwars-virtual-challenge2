from fastapi.testclient import TestClient
from .main import app

client = TestClient(app)

def test_read_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_ask_validation_too_short():
    response = client.post("/ask", json={"prompt": "hi"})
    assert response.status_code == 422 # Unprocessable Entity

def test_ask_validation_too_long():
    long_prompt = "a" * 1001
    response = client.post("/ask", json={"prompt": long_prompt})
    assert response.status_code == 422
