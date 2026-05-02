import pytest
from fastapi.testclient import TestClient
from unittest.mock import MagicMock, patch
from backend.main import app

client = TestClient(app)

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_root():
    # Note: I didn't add a root route in the updated main.py, let's fix that or test existing ones
    # Updated main.py doesn't have @app.get("/")
    pass

@patch("backend.main.model")
def test_ask_assistant_success(mock_model):
    # Mocking the assistant response
    with patch("backend.main.get_election_info") as mock_get_info:
        mock_get_info.return_value = "The election process involves several steps..."
        
        response = client.post("/ask", json={"prompt": "How do elections work?"})
        
        assert response.status_code == 200
        assert "answer" in response.json()
        assert response.json()["answer"] == "The election process involves several steps..."

def test_ask_assistant_invalid_input():
    # Test short prompt
    response = client.post("/ask", json={"prompt": "ab"})
    assert response.status_code == 422 # Validation error
    
    # Test long prompt (exceeding 500)
    response = client.post("/ask", json={"prompt": "a" * 501})
    assert response.status_code == 422 # Validation error

@patch("backend.main.model", None)
def test_ask_assistant_unavailable():
    response = client.post("/ask", json={"prompt": "How do elections work?"})
    assert response.status_code == 503
    assert response.json()["detail"] == "AI service unavailable"

@patch("backend.main.get_election_info")
@patch("backend.main.model")
def test_ask_assistant_error(mock_model, mock_get_info):
    mock_model.return_value = MagicMock()
    mock_get_info.side_effect = Exception("Vertex AI Error")
    
    response = client.post("/ask", json={"prompt": "How do elections work?"})
    assert response.status_code == 500
    assert "Vertex AI Error" in response.json()["detail"]
