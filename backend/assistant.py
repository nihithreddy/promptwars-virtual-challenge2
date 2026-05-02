import vertexai
from vertexai.generative_models import GenerativeModel
try:
    from .gcp_secrets import get_secret
except (ImportError, ValueError):
    from gcp_secrets import get_secret
import os

def init_assistant():
    project_id = os.getenv("GOOGLE_CLOUD_PROJECT")
    location = os.getenv("GOOGLE_CLOUD_LOCATION", "us-central1")
    print(f"Initializing Vertex AI: Project={project_id}, Location={location}")
    
    if not project_id:
        print("Warning: GOOGLE_CLOUD_PROJECT is not set. Vertex AI might fail.")
        
    vertexai.init(project=project_id, location=location)
    model = GenerativeModel("gemini-2.5-flash")
    return model

def get_election_info(model, user_query: str):
    # System prompt for context
    system_prompt = """
    You are an expert Indian Election Process Assistant. 
    Help users understand election steps, timelines, and legal procedures specifically for Indian elections (Lok Sabha, Rajya Sabha, and State Assemblies).
    Explain concepts like ECI, Model Code of Conduct, Voter ID registration (Form 6), and polling day procedures in a simple, easy-to-follow way.
    Be accurate, strictly neutral, and use bullet points with a clear hierarchy.
    """
    # In Vertex AI Python SDK, the prompt is just content passed to generate_content
    # For a more advanced setup, use ChatSession
    response = model.generate_content(f"{system_prompt}\n\nUser Question: {user_query}")
    return response.text
