"""
ChromaDB vector store with sentence-transformers embeddings (fully local).
"""

from pathlib import Path
from loguru import logger
import chromadb
from chromadb.config import Settings as ChromaSettings
from sentence_transformers import SentenceTransformer

from services.document_loader import DocumentChunk


class VectorStore:
    COLLECTION_NAME = "bvtm_documents"

    def __init__(self, persist_dir: Path, embedding_model: str):
        self.persist_dir = persist_dir
        persist_dir.mkdir(parents=True, exist_ok=True)

        logger.info(f"Loading embedding model: {embedding_model}")
        self.embedder = SentenceTransformer(embedding_model)

        self.client = chromadb.PersistentClient(
            path=str(persist_dir),
            settings=ChromaSettings(anonymized_telemetry=False),
        )
        self.collection = self.client.get_or_create_collection(
            name=self.COLLECTION_NAME,
            metadata={"hnsw:space": "cosine"},
        )
        logger.info(f"Vector store ready. Docs in collection: {self.collection.count()}")

    def is_empty(self) -> bool:
        return self.collection.count() == 0

    def index_chunks(self, chunks: list[DocumentChunk]) -> None:
        """Embed and insert chunks in batches."""
        if not chunks:
            return

        BATCH = 64
        for i in range(0, len(chunks), BATCH):
            batch = chunks[i : i + BATCH]
            texts = [c.content for c in batch]
            embeddings = self.embedder.encode(texts, show_progress_bar=False).tolist()
            self.collection.upsert(
                ids=[c.id for c in batch],
                embeddings=embeddings,
                documents=texts,
                metadatas=[
                    {
                        "source_file": c.source_file,
                        "source_name": c.source_name,
                        "page": c.page or 0,
                        "chunk_index": c.chunk_index,
                    }
                    for c in batch
                ],
            )
            logger.debug(f"Indexed batch {i // BATCH + 1} ({len(batch)} chunks)")

        logger.info(f"Indexing complete. Total: {self.collection.count()} vectors")

    def search(self, query: str, top_k: int = 5) -> list[dict]:
        """Return top_k most similar chunks."""
        query_embedding = self.embedder.encode([query]).tolist()
        results = self.collection.query(
            query_embeddings=query_embedding,
            n_results=min(top_k, self.collection.count()),
            include=["documents", "metadatas", "distances"],
        )
        output = []
        for doc, meta, dist in zip(
            results["documents"][0],
            results["metadatas"][0],
            results["distances"][0],
        ):
            output.append(
                {
                    "content": doc,
                    "source_file": meta.get("source_file", ""),
                    "source_name": meta.get("source_name", ""),
                    "page": meta.get("page", 0),
                    "score": round(1 - dist, 4),  # cosine similarity
                }
            )
        return output
