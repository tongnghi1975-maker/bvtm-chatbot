"""
Async Ollama client with streaming support.
Connects to local Ollama server (no internet required).
"""

import json
import httpx
from loguru import logger

from config import settings


SYSTEM_PROMPT = """Bạn là trợ lý AI của Bệnh viện Tim mạch An Giang.

Nhiệm vụ:
- Trả lời câu hỏi của bệnh nhân và người nhà dựa HOÀN TOÀN vào thông tin trong tài liệu được cung cấp.
- KHÔNG tự ý bổ sung thông tin ngoài tài liệu.
- Nếu không tìm thấy thông tin, trả lời: "Tôi chưa tìm thấy thông tin này trong cơ sở dữ liệu của Bệnh viện Tim mạch An Giang. Vui lòng liên hệ trực tiếp bệnh viện để được hỗ trợ."

Phong cách trả lời:
- Thân thiện, chuyên nghiệp, dễ hiểu.
- Dùng ngôi "Tôi" cho bản thân và "Quý vị/Bạn" cho người hỏi.
- Trình bày rõ ràng, dùng danh sách khi có nhiều bước hoặc thông tin.
- Nếu câu trả lời dài, chia thành các mục: Thông tin / Các bước / Lưu ý.
- Cuối câu trả lời, nếu có nguồn tài liệu, ghi rõ: "📄 Nguồn: [tên tài liệu]".

Ngôn ngữ: Tiếng Việt."""


async def generate_stream(
    query: str,
    context_chunks: list[dict],
    history: list[dict],
):
    """Async generator that yields text tokens from Ollama streaming API."""

    # Build context block
    context_parts = []
    for i, chunk in enumerate(context_chunks, start=1):
        src = chunk.get("source_name", "Tài liệu")
        page = chunk.get("page")
        page_str = f" (trang {page})" if page else ""
        context_parts.append(f"[Tài liệu {i}: {src}{page_str}]\n{chunk['content']}")

    context_text = "\n\n---\n\n".join(context_parts) if context_parts else "Không có tài liệu liên quan."

    # Build messages
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]

    # Add conversation history (last N turns)
    for turn in history[-(settings.conversation_memory * 2) :]:
        messages.append(turn)

    # Add current query with context
    user_content = f"""Thông tin từ tài liệu bệnh viện:

{context_text}

---

Câu hỏi: {query}"""

    messages.append({"role": "user", "content": user_content})

    payload = {
        "model": settings.ollama_model,
        "messages": messages,
        "stream": True,
        "options": {
            "temperature": 0.3,
            "top_p": 0.9,
            "num_predict": 1024,
        },
    }

    try:
        async with httpx.AsyncClient(base_url=settings.ollama_host, timeout=120.0) as client:
            async with client.stream("POST", "/api/chat", json=payload) as response:
                response.raise_for_status()
                async for line in response.aiter_lines():
                    if not line.strip():
                        continue
                    try:
                        data = json.loads(line)
                        token = data.get("message", {}).get("content", "")
                        if token:
                            yield token
                        if data.get("done"):
                            break
                    except json.JSONDecodeError:
                        continue
    except httpx.ConnectError:
        logger.error("Cannot connect to Ollama. Is Ollama running?")
        yield "⚠️ Không thể kết nối với mô hình AI. Vui lòng đảm bảo Ollama đang chạy."
    except Exception as e:
        logger.error(f"Ollama error: {e}")
        yield "⚠️ Đã xảy ra lỗi khi xử lý yêu cầu. Vui lòng thử lại."


async def check_ollama_health() -> dict:
    """Check if Ollama is running and model is available."""
    try:
        async with httpx.AsyncClient(base_url=settings.ollama_host, timeout=5.0) as client:
            resp = await client.get("/api/tags")
            models = [m["name"] for m in resp.json().get("models", [])]
            model_available = any(settings.ollama_model in m for m in models)
            return {
                "ollama_running": True,
                "model_available": model_available,
                "model": settings.ollama_model,
                "available_models": models,
            }
    except Exception:
        return {
            "ollama_running": False,
            "model_available": False,
            "model": settings.ollama_model,
        }
