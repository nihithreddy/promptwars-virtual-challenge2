# Election Education Assistant (India) 🗳️

An interactive, AI-powered web application designed to educate citizens about the Indian election process, timelines, and registration procedures.

## 🏛️ Vertical: Civic Education & Election Awareness
The democratic process in India is vast and complex. This application focuses on **Indian Civic Education**, providing a simple interface for citizens to understand:
*   Voter registration steps (Form 6, etc.)
*   The role of the Election Commission of India (ECI)
*   Election timelines for Lok Sabha and State Assemblies
*   The Model Code of Conduct and polling day procedures

---

## 💡 Approach and Logic
The solution uses a **Modern Full-Stack Architecture** integrated with **Generative AI** to provide real-time, accurate, and neutral information.

1.  **AI Engine**: Leverages **Google Gemini 2.5 Flash** via Vertex AI. This model was chosen for its high speed, low latency, and ability to process complex civic queries accurately.
2.  **Context Injection**: The backend uses a specialized system prompt that constrains the AI to be a "Neutral Indian Election Assistant," ensuring it focuses on ECI guidelines and avoids political bias.
3.  **Unified Deployment**: The application is containerized using a multi-stage Docker build, serving both the React frontend and the FastAPI backend from a single high-performance container.

---

## 🛠️ How the Solution Works

### Tech Stack
*   **Frontend**: React.js with a premium "Glassmorphism" CSS design for a modern, trustworthy feel.
*   **Backend**: FastAPI (Python) for high-speed asynchronous API handling.
*   **AI Integration**: Vertex AI SDK for secure, identity-based access to Gemini models.
*   **Infrastructure**: Google Cloud Build & Google Cloud Run for scalable, serverless hosting.

### Data Flow
1.  **User Interaction**: The user asks a question in the React-based chat interface.
2.  **API Routing**: The frontend sends a POST request to the `/ask` endpoint of the FastAPI backend.
3.  **AI Processing**: The backend initializes a Vertex AI session, combines the user's query with a structured system prompt, and sends it to Gemini 2.5 Flash.
4.  **Response**: The AI's response is streamed back to the user in a readable, bulleted format.
5.  **Static Serving**: The same FastAPI server serves the compiled React assets (HTML/JS/CSS) as static files, simplifying the networking architecture.

---

## 📝 Assumptions Made
*   **Scope**: The assistant assumes queries are related to the **Indian** electoral system (ECI regulations).
*   **Accuracy**: Information provided is based on the general training data of Gemini 2.5 Flash and specific context provided in the system prompt. It is intended for educational purposes and not as a legal substitute for official ECI announcements.
*   **Permissions**: The deployment assumes the Cloud Run service account has the `Vertex AI User` role to access the foundation models.
*   **Environment**: Assumes the application is served via HTTPS (default in Cloud Run) to handle secure API communication.

---

## 🚀 Local Development

1.  **Backend**:
    ```bash
    cd backend
    pip install -r requirements.txt
    python -m backend.main
    ```

2.  **Frontend**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

3.  **Deployment**:
    ```bash
    gcloud builds submit --config cloudbuild.yaml --substitutions=COMMIT_SHA=latest
    ```
