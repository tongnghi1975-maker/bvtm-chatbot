"""
Hybrid search: combine BM25 + vector search with Reciprocal Rank Fusion (RRF).
"""

from services.vector_store import VectorStore
from services.bm25_search import BM25Search


def _rrf_score(rank: int, k: int = 60) -> float:
    return 1.0 / (k + rank + 1)


class HybridSearch:
    def __init__(self, vector_store: VectorStore, bm25: BM25Search):
        self.vector_store = vector_store
        self.bm25 = bm25

    def search(self, query: str, top_k_each: int = 5, final_k: int = 6) -> list[dict]:
        vector_results = self.vector_store.search(query, top_k=top_k_each)
        bm25_results = self.bm25.search(query, top_k=top_k_each)

        # RRF fusion keyed by content fingerprint
        scores: dict[str, float] = {}
        data: dict[str, dict] = {}

        for rank, item in enumerate(vector_results):
            key = item["content"][:120]
            scores[key] = scores.get(key, 0) + _rrf_score(rank)
            data[key] = item

        for rank, item in enumerate(bm25_results):
            key = item["content"][:120]
            scores[key] = scores.get(key, 0) + _rrf_score(rank)
            if key not in data:
                data[key] = item

        ranked = sorted(scores.items(), key=lambda x: x[1], reverse=True)[:final_k]

        results = []
        for key, rrf in ranked:
            item = dict(data[key])
            item["rrf_score"] = round(rrf, 6)
            results.append(item)

        return results
