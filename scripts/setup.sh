#!/bin/bash
# Setup script for BVTM Chatbot
set -e

echo "=== Bệnh viện Tim mạch An Giang - AI Chatbot Setup ==="

# 1. Copy documents to the documents/ directory
echo "[1/4] Copying documents..."
mkdir -p documents
cp -r "Bộ câu hỏi FAQ/." documents/ 2>/dev/null || true
cp -r "FAQ full/." documents/ 2>/dev/null || true
cp -r "Giải đáp BHYT/." documents/ 2>/dev/null || true
cp -r "Huong dan khám bệnh/." documents/ 2>/dev/null || true
cp -r "Hướng dẫn Sổ sức khỏe điện tử/." documents/ 2>/dev/null || true
cp -r "Truyền thông sức khỏe tim mạch/." documents/ 2>/dev/null || true
echo "Documents copied."

# 2. Copy logo
echo "[2/4] Copying logo..."
cp lobvtmag.png frontend/public/logo.png 2>/dev/null || echo "Logo not found, skipping."

# 3. Pull Ollama model
echo "[3/4] Pulling Qwen3 model (requires Ollama running)..."
if command -v ollama &> /dev/null; then
    ollama pull qwen3:8b
else
    echo "Ollama not found. Will pull inside Docker."
fi

# 4. Create database directory
mkdir -p database/chroma

echo "[4/4] Done! Run: docker compose up --build"
