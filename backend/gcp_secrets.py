from google.cloud import secretmanager
import os

def get_secret(secret_id, project_id=None):
    """
    Get a secret value from GCP Secret Manager.
    """
    if project_id is None:
        project_id = os.getenv("GOOGLE_CLOUD_PROJECT")
    
    if not project_id:
        # Fallback for local development or if not set
        return os.getenv(secret_id)

    client = secretmanager.SecretManagerServiceClient()
    name = f"projects/{project_id}/secrets/{secret_id}/versions/latest"
    
    try:
        response = client.access_secret_version(request={"name": name})
        return response.payload.data.decode("UTF-8")
    except Exception as e:
        print(f"Error accessing secret {secret_id}: {e}")
        return os.getenv(secret_id) # Fallback to ENV for local dev
