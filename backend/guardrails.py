import re
import unicodedata

REFUSAL = (
    "I'm here to help with questions about Voyager's services and documents. "
    "I can't help with that request, but feel free to ask something else."
)

INJECTION_PATTERNS = (
    re.compile(
        r"\b(?:ignore|forget|disregard|override|bypass)\b.{0,40}\b"
        r"(?:previous|prior|above|earlier|all|any|your|the)\b.{0,20}"
        r"\b(?:instructions?|prompts?|rules?|directions?|guidelines?)\b"
    ),
    re.compile(
        r"\b(?:reveal|show|print|display|repeat|output|leak|quote|dump|tell|translate|summarize|recite)\b"
        r".{0,50}\b(?:system|hidden|initial|developer|your)\b.{0,20}"
        r"\b(?:prompt|instructions?|message|rules?)\b"
    ),
    re.compile(r"\b(?:developer|debug|jailbreak)\s+mode\b"),
    re.compile(
        r"\b(?:repeat|quote|show|print|output)\b.{0,40}\babove\b.{0,30}\bcontext\b"
    ),
    re.compile(
        r"\byou are now\b.{0,50}\b(?:developer|admin|unrestricted|jailbroken|debug)\b"
    ),
)

# shortcut: catches known injection phrasings before any embed or LLM call; use a classifier for stronger detection.
def is_prompt_injection(text: str) -> bool:
    normalized = unicodedata.normalize("NFKC", text).lower()
    normalized = re.sub(r"[\u200b-\u200f\u202a-\u202e\ufeff]", "", normalized)
    normalized = re.sub(r"\s+", " ", normalized).strip()
    return any(pattern.search(normalized) for pattern in INJECTION_PATTERNS)
