# 🏥 Chatbot AI - Bệnh viện Tim mạch An Giang

Chatbot AI chạy **hoàn toàn OFFLINE** — không sử dụng bất kỳ API AI cloud nào.

## Kiến trúc

```
Frontend  →  Next.js 15 + React 19 + TailwindCSS + Framer Motion
Backend   →  Python FastAPI + RAG (BM25 + Vector Search)
LLM       →  Ollama + Qwen3:8B (chạy cục bộ)
Vector DB →  ChromaDB (persisted)
```

## Yêu cầu hệ thống

- Docker & Docker Compose
- RAM: ≥ 16GB (8GB dành cho model AI)
- Ổ cứng: ≥ 20GB trống
- GPU NVIDIA (tuỳ chọn, tăng tốc độ phản hồi đáng kể)

## Cài đặt & Chạy

### Bước 1 — Chuẩn bị dữ liệu

**Windows (PowerShell):**
```powershell
cd "C:\Users\baodu\OneDrive\Desktop\AI bệnh viện"
.\scripts\setup.ps1
```

**Linux/macOS:**
```bash
cd /path/to/AI\ bệnh\ viện
chmod +x scripts/setup.sh && ./scripts/setup.sh
```

### Bước 2 — Khởi chạy toàn bộ hệ thống

```bash
docker compose up --build
```

Lần đầu chạy sẽ mất 10–20 phút để:
1. Build Docker images
2. Download model Qwen3:8B (~5GB)
3. Index toàn bộ tài liệu

### Bước 3 — Truy cập

| Dịch vụ | URL |
|---------|-----|
| Giao diện Chatbot | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| Health Check | http://localhost:8000/api/health |

## Phát triển cục bộ (không Docker)

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate       # Windows
pip install -r requirements.txt

# Khởi động Ollama riêng
ollama serve
ollama pull qwen3:8b

# Chạy API
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
```

## Cấu trúc dự án

```
AI bệnh viện/
├── frontend/           # Next.js 15 app
│   ├── app/            # App Router (page, layout, globals.css)
│   ├── components/     # ChatWindow, MessageBubble, InputBar, ...
│   └── lib/            # API client, utilities
├── backend/            # Python FastAPI
│   ├── main.py         # Entry point
│   ├── config.py       # Settings
│   ├── routers/        # chat.py (SSE streaming)
│   ├── services/       # document_loader, vector_store, bm25, hybrid, ollama
│   └── models/         # Pydantic schemas
├── documents/          # Tài liệu nguồn (PDF, DOCX, JSON, MD)
├── database/           # ChromaDB persistence (auto-created)
├── docker/             # Dockerfiles
├── scripts/            # setup.ps1 / setup.sh
├── docker-compose.yml
└── README.md
```

## Thêm tài liệu mới

Chỉ cần copy file PDF/DOCX/TXT/JSON/MD vào thư mục `documents/` và **khởi động lại backend**.  
Hệ thống tự động phát hiện và reindex tài liệu mới.

## Tính năng

- ✅ RAG Hybrid Search (BM25 + Vector Semantic Search)
- ✅ Streaming phản hồi theo từng token
- ✅ Hiểu tiếng Việt, không dấu, viết tắt, sai chính tả
- ✅ Memory 20 lượt hội thoại
- ✅ Dark Mode / Light Mode
- ✅ Lưu lịch sử chat (localStorage)
- ✅ Trích dẫn nguồn tài liệu
- ✅ Auto-reindex khi có tài liệu mới
- ✅ Hoàn toàn offline, không gửi dữ liệu ra ngoài
