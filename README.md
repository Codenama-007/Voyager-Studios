# Voyager Studios

Marketing site and chatbot for Voyager Studios, a studio building custom CRMs, HRMS, billing systems, mobile apps, AI-integrated apps, and websites.

## Structure

- `frontend/` — Next.js 16 app (React 19, Tailwind CSS 4, TypeScript, pnpm).
- `backend/` — FastAPI service for the `/chat` endpoint.
- `prompts/` — project prompts and notes.

## Frontend

Routes:

- `/` — home
- `/about` — studio information
- `/contact` — contact details
- `/chat` — full-height chatbot interface

The `/chat` page keeps the navbar, hides the site footer, and sends messages to the backend chat endpoint.

### Setup

```bash
cd frontend
pnpm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Run the development server:

```bash
pnpm dev
```

Open `http://localhost:3000`.

Production checks:

```bash
pnpm build
pnpm start
```

## Backend

The FastAPI app lives in `backend/main.py`. Chat requests are handled by `backend/llm.py`. Retrieval code is in `backend/retrieval.py`, MongoDB handles are in `backend/db.py`, and settings are in `backend/config.py`.

### Setup

```bash
cd backend
python -m venv venv
venv\Scripts\python.exe -m pip install -r requirements.txt
venv\Scripts\python.exe ingest.py
venv\Scripts\python.exe -m uvicorn main:app --port 8000
```

Put `.md` or `.txt` documents in `backend/docs/`, then run `ingest.py` again after changes.

Environment variables (defaults shown):

```env
MONGO_URI=mongodb://127.0.0.1:27017
MONGO_DB=voyager_rag
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3.2:3b
EMBEDDING_MODEL=BAAI/bge-small-en-v1.5
TOP_K=20
FUSED_TOP_K=5
RRF_K=60
CACHE_THRESHOLD=0.92
```

After changing `EMBEDDING_MODEL`, clear `chunks` and `chats` in MongoDB and re-run `ingest.py`.

Endpoints:

- `GET /health` returns `{"status": "ok"}`.
- `POST /chat` accepts `{"message": "I need a CRM"}` and streams the reply as plain text.

Requests are validated with Pydantic: messages are trimmed and must be 1 to 600 characters.

CORS currently allows `http://localhost:3000` and `http://127.0.0.1:3000`.

## Chat behavior

The frontend starts with an empty conversation and shows no starter prompts or welcome message. While waiting for the first token, it displays the spinning Voyager logo and `Response is being processed` with animated dots. Reply text appears as it streams. If the backend cannot be reached, it shows an error alert instead of a fake reply.

The backend embeds the question, checks stored questions in MongoDB for a semantic cache hit, then runs dense vector search and BM25 keyword search over stored chunks. Both rankings are fused with Reciprocal Rank Fusion. The top chunks are passed to Ollama with `langchain-ollama`, and each generated question, embedding and answer is stored in the `chats` collection.

`backend/guardrails.py` checks incoming messages for common prompt-injection and instruction-extraction patterns before embedding. Blocked messages receive a polite refusal and skip embedding, retrieval, the LLM call, and chat storage.

Run backend tests from `backend`:

```powershell
.\venv\Scripts\python.exe -m unittest discover -s tests -v
```

## Production notes

- Set `NEXT_PUBLIC_API_URL` to the public backend URL before building. It is baked into the client bundle at build time.
- Add the production frontend origin to the backend CORS allowlist.

## Notes

The backend requirements file includes `langchain-ollama`, `fastembed`, and `pymongo` for the planned AI and retrieval pipeline. The current endpoints do not use them yet.
