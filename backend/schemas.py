from typing import Annotated, Literal

from pydantic import BaseModel, StringConstraints


class ChatRequest(BaseModel):
    message: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=600)
    ]


class ChatResponse(BaseModel):
    role: Literal["assistant"] = "assistant"
    content: str
