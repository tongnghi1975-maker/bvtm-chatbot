"""
Chat router: SSE streaming endpoint + health check.
"""

import json
from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse
from sse_starlette.sse import EventSourceResponse
from loguru import logger

from models.schemas import ChatRequest, HealthResponse
from services.indexer import indexer
from services.ollama_client import generate_stream, check_ollama_health

router = APIRouter()


@router.post("/chat")
async def chat(request: ChatRequest):
    """
    SSE streaming chat endpoint.
    Returns server-sent events with 'token' and 'done' event types.
    """
    query = request.message.strip()
    if not query:
        return {"error": "Empty message"}

    history = [{"role": m.role, "content": m.content} for m in request.history]

    # Retrieve relevant context
    context_chunks = indexer.search(query)
    logger.info(f"Query: '{query[:60]}' → {len(context_chunks)} context chunks")

    # Collect source citations
    sources = []
    seen = set()
    for chunk in context_chunks:
        key = chunk["source_name"]
        if key not in seen:
            seen.add(key)
            sources.append(
                {
                    "name": chunk["source_name"],
                    "file": chunk["source_file"],
                    "page": chunk.get("page"),
                    "score": chunk.get("rrf_score", chunk.get("score", 0)),
                }
            )

    async def event_generator():
        full_response = ""
        async for token in generate_stream(query, context_chunks, history):
            full_response += token
            yield {
                "event": "token",
                "data": json.dumps({"token": token}, ensure_ascii=False),
            }

        # Send sources after completion
        yield {
            "event": "done",
            "data": json.dumps(
                {"sources": sources[:3]},  # top 3 sources
                ensure_ascii=False,
            ),
        }

    return EventSourceResponse(event_generator())


@router.get("/health", response_model=HealthResponse)
async def health():
    ollama_info = await check_ollama_health()
    doc_count = len(indexer._chunks) if indexer._chunks else 0
    return HealthResponse(
        status="ok",
        ollama_running=ollama_info["ollama_running"],
        model_available=ollama_info["model_available"],
        model=ollama_info["model"],
        indexed_docs=doc_count,
    )
