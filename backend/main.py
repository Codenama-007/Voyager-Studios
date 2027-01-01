from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from message import reply_to
from schemas import ChatRequest, ChatResponse

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/chat")
async def chat(payload: ChatRequest) -> ChatResponse:
    return ChatResponse(content=reply_to(payload.message))
