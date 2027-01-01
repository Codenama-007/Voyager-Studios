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

The FastAPI app lives in `backend/main.py`. Schemas are in `backend/schemas.py`, and reply messages and matching logic are in `backend/message.py`.

### Setup

```bash
cd backend
python -m venv venv
venv\Scripts\python.exe -m pip install -r requirements.txt
venv\Scripts\python.exe -m uvicorn main:app --port 8000
```

Endpoints:

- `GET /health` returns `{"status": "ok"}`.
- `POST /chat` accepts `{"message": "I need a CRM"}` and returns `{"role": "assistant", "content": "..."}`.

Requests are validated with Pydantic: messages are trimmed and must be 1 to 600 characters.

CORS currently allows `http://localhost:3000` and `http://127.0.0.1:3000`.

## Chat behavior

The frontend starts with an empty conversation and shows no starter prompts or welcome message. While a request is in flight, it displays the spinning Voyager logo and `Response is being processed` with animated dots. If the backend cannot be reached, it shows an error alert instead of a fake reply.

The backend currently chooses replies with keyword matching. This is intentional for now and marked with a `shortcut:` comment in `backend/message.py`; replace it with the planned Ollama/RAG pipeline later.

## Production notes

- Set `NEXT_PUBLIC_API_URL` to the public backend URL before building. It is baked into the client bundle at build time.
- Add the production frontend origin to the backend CORS allowlist.

## Notes

The backend requirements file includes `langchain-ollama`, `fastembed`, and `pymongo` for the planned AI and retrieval pipeline. The current endpoints do not use them yet.
