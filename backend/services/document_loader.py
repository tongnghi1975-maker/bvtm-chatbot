"""
Load all supported document types from the documents directory.
Supports: PDF, DOCX, TXT, Markdown, JSON, MD
"""

import json
from pathlib import Path
from dataclasses import dataclass
from loguru import logger

import pypdf
from docx import Document as DocxDocument


@dataclass
class DocumentChunk:
    id: str
    content: str
    source_file: str
    source_name: str
    page: int | None = None
    chunk_index: int = 0


SUPPORTED_EXTENSIONS = {".pdf", ".docx", ".txt", ".md", ".json"}

# Characters per chunk, with overlap
CHUNK_SIZE = 800
CHUNK_OVERLAP = 150


def _split_text(text: str, source_file: str, source_name: str, page: int | None = None) -> list[DocumentChunk]:
    """Split text into overlapping chunks."""
    text = text.strip()
    if not text:
        return []

    chunks = []
    start = 0
    chunk_index = 0

    while start < len(text):
        end = start + CHUNK_SIZE
        chunk_text = text[start:end]

        # Try to cut at sentence boundary
        if end < len(text):
            for sep in ["\n\n", ".\n", ". ", "\n"]:
                idx = chunk_text.rfind(sep)
                if idx > CHUNK_SIZE // 2:
                    chunk_text = chunk_text[: idx + len(sep)]
                    break

        chunk_text = chunk_text.strip()
        if chunk_text:
            chunk_id = f"{source_file}::{page or 0}::{chunk_index}"
            chunks.append(
                DocumentChunk(
                    id=chunk_id,
                    content=chunk_text,
                    source_file=source_file,
                    source_name=source_name,
                    page=page,
                    chunk_index=chunk_index,
                )
            )
            chunk_index += 1

        start += len(chunk_text) - CHUNK_OVERLAP
        if start >= len(text):
            break

    return chunks


def _load_pdf(path: Path) -> list[DocumentChunk]:
    chunks = []
    try:
        reader = pypdf.PdfReader(str(path))
        for page_num, page in enumerate(reader.pages, start=1):
            text = page.extract_text() or ""
            chunks.extend(_split_text(text, path.name, path.stem, page=page_num))
    except Exception as e:
        logger.warning(f"Failed to load PDF {path.name}: {e}")
    return chunks


def _load_docx(path: Path) -> list[DocumentChunk]:
    try:
        doc = DocxDocument(str(path))
        full_text = "\n".join(p.text for p in doc.paragraphs if p.text.strip())
        return _split_text(full_text, path.name, path.stem)
    except Exception as e:
        logger.warning(f"Failed to load DOCX {path.name}: {e}")
        return []


def _load_text(path: Path) -> list[DocumentChunk]:
    try:
        text = path.read_text(encoding="utf-8", errors="ignore")
        return _split_text(text, path.name, path.stem)
    except Exception as e:
        logger.warning(f"Failed to load text {path.name}: {e}")
        return []


def _load_json(path: Path) -> list[DocumentChunk]:
    """Load JSON FAQ files: supports list of {question, answer} or nested structures."""
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        texts = []

        def extract(obj, depth=0):
            if depth > 5:
                return
            if isinstance(obj, dict):
                q = obj.get("question") or obj.get("câu_hỏi") or obj.get("q") or ""
                a = obj.get("answer") or obj.get("trả_lời") or obj.get("a") or ""
                if q or a:
                    texts.append(f"Q: {q}\nA: {a}")
                else:
                    for v in obj.values():
                        extract(v, depth + 1)
            elif isinstance(obj, list):
                for item in obj:
                    extract(item, depth + 1)
            elif isinstance(obj, str) and len(obj) > 20:
                texts.append(obj)

        extract(data)
        full_text = "\n\n".join(texts)
        return _split_text(full_text, path.name, path.stem)
    except Exception as e:
        logger.warning(f"Failed to load JSON {path.name}: {e}")
        return []


def load_all_documents(documents_dir: Path) -> list[DocumentChunk]:
    """Recursively scan documents_dir and load all supported files."""
    all_chunks: list[DocumentChunk] = []
    files = list(documents_dir.rglob("*"))

    for path in files:
        if path.is_dir() or path.suffix.lower() not in SUPPORTED_EXTENSIONS:
            continue

        ext = path.suffix.lower()
        logger.info(f"Loading: {path.name}")

        if ext == ".pdf":
            chunks = _load_pdf(path)
        elif ext == ".docx":
            chunks = _load_docx(path)
        elif ext == ".json":
            chunks = _load_json(path)
        else:
            chunks = _load_text(path)

        all_chunks.extend(chunks)
        logger.debug(f"  → {len(chunks)} chunks from {path.name}")

    logger.info(f"Total chunks loaded: {len(all_chunks)}")
    return all_chunks
