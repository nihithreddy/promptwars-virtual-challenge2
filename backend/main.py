import os
import sys

# Add current directory to path for absolute imports
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

import assistant
from assistant import init_assistant, get_election_info
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, constr
import uvicorn
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="Election Assistant API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Initialize model once at startup
model = None

@app.on_event("startup")
async def startup_event():
    global model
    print("Backend starting up...")
    try:
        model = init_assistant()
        print("AI model initialized successfully.")
    except Exception as e:
        print(f"CRITICAL: Failed to initialize AI model: {e}")
        import traceback
        traceback.print_exc()

class QueryRequest(BaseModel):
    # Security: Limit input length to prevent prompt injection or resource exhaustion
    prompt: constr(min_length=3, max_length=1000, strip_whitespace=True)

@app.post("/ask")
async def ask_assistant(request: QueryRequest):
    if model is None:
        raise HTTPException(status_code=503, detail="AI service unavailable")
    
    try:
        answer = get_election_info(model, request.prompt)
        return {"answer": answer}
    except Exception as e:
        print(f"Backend Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health():
    return {"status": "ok"}

# Mount static files last so they don't override API routes
static_dir = os.getenv("STATIC_FILES_DIR", "static")
if os.path.exists(static_dir):
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8080)
