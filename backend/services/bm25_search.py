"""
BM25 keyword search with Vietnamese-aware tokenization.
"""

import re
from rank_bm25 import BM25Okapi

from services.document_loader import DocumentChunk


def _tokenize(text: str) -> list[str]:
    """Simple tokenizer: lowercase, remove diacritics from query comparison, split on whitespace/punctuation."""
    text = text.lower()
    # Keep Vietnamese characters, alphanumeric and spaces
    text = re.sub(r"[^\w\s]", " ", text)
    return text.split()


class BM25Search:
    def __init__(self, chunks: list[DocumentChunk]):
        self.chunks = chunks
        tokenized = [_tokenize(c.content) for c in chunks]
        self.bm25 = BM25Okapi(tokenized)

    def search(self, query: str, top_k: int = 5) -> list[dict]:
        tokens = _tokenize(query)
        if not tokens:
            return []

        scores = self.bm25.get_scores(tokens)
        top_indices = sorted(range(len(scores)), key=lambda i: scores[i], reverse=True)[:top_k]

        results = []
        for idx in top_indices:
            if scores[idx] <= 0:
                continue
            chunk = self.chunks[idx]
            results.append(
                {
                    "content": chunk.content,
                    "source_file": chunk.source_file,
                    "source_name": chunk.source_name,
                    "page": chunk.page,
                    "score": round(float(scores[idx]), 4),
                }
            )
        return results
