from datetime import datetime, timezone
from pathlib import Path

from langchain_text_splitters import RecursiveCharacterTextSplitter

from config import EMBEDDING_MODEL
from db import chunks
from retrieval import embed_many

DOCS_DIR = Path(__file__).parent / "docs"
SUPPORTED = {".md", ".txt"}


def main() -> None:
    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=150)
    chunks.create_index("source")
    files = sorted(
        path
        for path in DOCS_DIR.rglob("*")
        if path.is_file() and path.suffix.lower() in SUPPORTED
    )
    if not files:
        print(f"No .md or .txt files in {DOCS_DIR}")
        return

    total = 0
    for path in files:
        source = path.relative_to(DOCS_DIR).as_posix()
        text = path.read_text(encoding="utf-8").strip()
        if not text:
            print(f"Skip empty: {source}")
            continue

        pieces = splitter.split_text(text)
        vectors = embed_many(pieces)
        chunks.delete_many({"source": source})
        now = datetime.now(timezone.utc)
        chunks.insert_many(
            [
                {
                    "source": source,
                    "chunk_index": index,
                    "text": piece,
                    "embedding": vector,
                    "embedding_model": EMBEDDING_MODEL,
                    "created_at": now,
                }
                for index, (piece, vector) in enumerate(zip(pieces, vectors))
            ]
        )
        total += len(pieces)
        print(f"{source}: {len(pieces)} chunks")

    print(f"Done. {total} chunks stored.")


if __name__ == "__main__":
    main()
