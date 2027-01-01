import re
from functools import lru_cache
from typing import Any

import numpy as np
from fastembed import TextEmbedding
from rank_bm25 import BM25Okapi

from config import EMBEDDING_MODEL, FUSED_TOP_K, RRF_K, TOP_K
from db import chunks as chunks_collection


# For Storing the Embedding Model in Memory and Avoiding Repeated Loading of the Model, we use LRU Cache with a max size of 1. This ensures that the model is loaded only once and reused for subsequent embedding requests.
@lru_cache(maxsize=1)
def _embedder() -> TextEmbedding:
    return TextEmbedding(EMBEDDING_MODEL)

# used for embedding a single user query 
def embed(text: str) -> list[float]:
    return next(_embedder().embed([text])).tolist()

# used for embedding multiple documents at once, returns a list of embeddings for each document
def embed_many(texts: list[str]) -> list[list[float]]:
    return [vector.tolist() for vector in _embedder().embed(texts)]


# returns a Cosine Similarity Score 
def cosine(a: list[float], b: list[float]) -> float:
    # asarray means convert the input to an array, if it is not already an array.
    va = np.asarray(a, dtype=float)
    vb = np.asarray(b, dtype=float)
    denominator = float(np.linalg.norm(va) * np.linalg.norm(vb))
    return float(va @ vb) / denominator if denominator else 0.0

# returns the compute of Reciprocal Rank Fusion (RRF) score for a list of rankings, limited to a specified number of results.
def rrf_fuse(rankings: list[list[Any]], limit: int, k: int = RRF_K) -> list[Any]:
    scores: dict[Any, float] = {}
    for ranking in rankings:
        for rank, key in enumerate(ranking, start=1):
            scores[key] = scores.get(key, 0.0) + 1.0 / (k + rank)
    return [key for key, _ in sorted(scores.items(), key=lambda item: item[1], reverse=True)[:limit]]


def _tokens(text: str) -> list[str]:
    return re.findall(r"\w+", text.lower())

# Ranks the Documents as per their vector similarity to the question embedding.
def _vector_ranking(docs: list[dict], question_embedding: list[float]) -> list[str]:
    scores = [cosine(question_embedding, doc["embedding"]) for doc in docs]
    order = sorted(range(len(docs)), key=lambda i: scores[i], reverse=True)
    return [str(docs[i]["_id"]) for i in order[:TOP_K]]

# Ranks the Documents as per their keyword similarity to the question using BM25 algorithm.
def _keyword_ranking(docs: list[dict], question: str) -> list[str]:
    query_tokens = _tokens(question)
    corpus = [_tokens(doc["text"]) for doc in docs]
    if not query_tokens or not any(corpus):
        return []
    scores = BM25Okapi(corpus).get_scores(query_tokens)
    order = sorted(range(len(docs)), key=lambda i: scores[i], reverse=True)
    return [str(docs[i]["_id"]) for i in order if scores[i] > 0][:TOP_K]


# shortcut: scans all stored chunks per query in app memory; move to Atlas Vector Search + Atlas Search on large corpora.
def hybrid_search(question: str, question_embedding: list[float]) -> list[dict]:
    docs = list(chunks_collection.find({"embedding_model": EMBEDDING_MODEL}))
    if not docs:
        return []
    rankings = [
        ranking
        for ranking in (
            _vector_ranking(docs, question_embedding),
            _keyword_ranking(docs, question),
        )
        if ranking
    ]
    if not rankings:
        return []
    by_id = {str(doc["_id"]): doc for doc in docs}
    return [by_id[key] for key in rrf_fuse(rankings, FUSED_TOP_K) if key in by_id]
