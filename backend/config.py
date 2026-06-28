from pydantic_settings import BaseSettings
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent


class Settings(BaseSettings):
    # Paths
    documents_dir: Path = BASE_DIR / "documents"
    chroma_dir: Path = BASE_DIR / "database" / "chroma"

    # Embedding model (local, no internet needed after download)
    embedding_model: str = "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"

    # Ollama / LLM
    ollama_host: str = "http://localhost:11434"
    ollama_model: str = "qwen3:8b"

    # RAG
    top_k_vector: int = 5
    top_k_bm25: int = 5
    top_k_final: int = 6
    conversation_memory: int = 20

    # App
    app_name: str = "Chatbot AI - Bệnh viện Tim mạch An Giang"
    cors_origins: list[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]

    class Config:
        env_file = ".env"


settings = Settings()
