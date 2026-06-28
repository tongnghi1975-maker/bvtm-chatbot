"""
FastAPI application entry point for Bệnh viện Tim mạch An Giang Chatbot.
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from loguru import logger

from config import settings
from services.indexer import indexer
from routers.chat import router as chat_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize index on startup."""
    logger.info("Starting up — initializing document index...")
    indexer.initialize()
    logger.info("Application ready.")
    yield
    logger.info("Shutting down.")


app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router, prefix="/api")


@app.get("/")
async def root():
    return {"message": settings.app_name, "status": "running"}
