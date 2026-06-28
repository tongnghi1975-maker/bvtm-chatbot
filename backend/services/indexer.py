"""
Indexer service: loads documents, builds vector store and BM25 index.
Handles auto-reindex when new files are detected.
"""

import hashlib
import json
from pathlib import Path
from loguru import logger

from config import settings
from services.document_loader import load_all_documents, DocumentChunk
from services.vector_store import VectorStore
from services.bm25_search import BM25Search
from services.hybrid_search import HybridSearch


_MANIFEST_PATH = settings.chroma_dir.parent / "manifest.json"


def _compute_manifest(documents_dir: Path) -> dict:
    """Return {filename: mtime_str} for all supported files."""
    from services.document_loader import SUPPORTED_EXTENSIONS

    manifest = {}
    for path in documents_dir.rglob("*"):
        if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS:
            manifest[str(path)] = str(path.stat().st_mtime)
    return manifest


def _load_saved_manifest() -> dict:
    if _MANIFEST_PATH.exists():
        return json.loads(_MANIFEST_PATH.read_text())
    return {}


def _save_manifest(manifest: dict) -> None:
    _MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
    _MANIFEST_PATH.write_text(json.dumps(manifest))


class Indexer:
    def __init__(self):
        self.vector_store: VectorStore | None = None
        self.hybrid_search: HybridSearch | None = None
        self._chunks: list[DocumentChunk] = []

    def initialize(self) -> None:
        """Load or rebuild the index on startup."""
        current_manifest = _compute_manifest(settings.documents_dir)
        saved_manifest = _load_saved_manifest()

        vector_store = VectorStore(settings.chroma_dir, settings.embedding_model)

        needs_reindex = (
            vector_store.is_empty()
            or current_manifest != saved_manifest
        )

        if needs_reindex:
            logger.info("New or changed documents detected — reindexing...")
            chunks = load_all_documents(settings.documents_dir)
            self._chunks = chunks

            # Wipe and rebuild vector store
            try:
                vector_store.client.delete_collection(VectorStore.COLLECTION_NAME)
            except Exception:
                pass
            vector_store.collection = vector_store.client.get_or_create_collection(
                name=VectorStore.COLLECTION_NAME,
                metadata={"hnsw:space": "cosine"},
            )
            vector_store.index_chunks(chunks)
            _save_manifest(current_manifest)
        else:
            logger.info("Index is up to date. Loading existing index.")
            # BM25 needs the raw chunks even when vector DB is cached
            self._chunks = load_all_documents(settings.documents_dir)

        self.vector_store = vector_store
        bm25 = BM25Search(self._chunks)
        self.hybrid_search = HybridSearch(vector_store, bm25)
        logger.info("Search engine ready.")

    def search(self, query: str) -> list[dict]:
        if not self.hybrid_search:
            raise RuntimeError("Indexer not initialized")
        return self.hybrid_search.search(
            query,
            top_k_each=settings.top_k_vector,
            final_k=settings.top_k_final,
        )


indexer = Indexer()
