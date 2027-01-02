import os

MONGO_URI = os.getenv("MONGO_URI", "mongodb://127.0.0.1:27017/")
MONGO_DB = os.getenv("MONGO_DB", "voyager_rag")
OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://127.0.0.1:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3.2:3b")
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "BAAI/bge-small-en-v1.5")
TOP_K = int(os.getenv("TOP_K", "20"))
FUSED_TOP_K = int(os.getenv("FUSED_TOP_K", "5"))
RRF_K = int(os.getenv("RRF_K", "60"))
CACHE_THRESHOLD = float(os.getenv("CACHE_THRESHOLD", "0.92"))
