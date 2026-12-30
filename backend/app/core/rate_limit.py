"""A small limit on how often one visitor may send a letter.

It counts requests per IP address in memory over a sliding window. That is
enough for one server; with several servers the count would need a shared
store such as Redis.
"""

import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request, status

from app.core.config import settings


class RateLimiter:
    def __init__(self, limit: int, window_seconds: int) -> None:
        self.limit = limit
        self.window = window_seconds
        self.hits: dict[str, deque[float]] = defaultdict(deque)

    def check(self, key: str) -> int | None:
        """Record a hit. Returns None if allowed, else seconds until the next one is."""
        now = time.monotonic()
        hits = self.hits[key]
        while hits and hits[0] <= now - self.window:
            hits.popleft()
        if len(hits) >= self.limit:
            return int(hits[0] + self.window - now) + 1
        hits.append(now)
        return None

    def reset(self) -> None:
        self.hits.clear()


message_limiter = RateLimiter(settings.messages_per_hour, window_seconds=3600)


def limit_messages(request: Request) -> None:
    """Dependency: refuse with 429 once a visitor has sent too many letters."""
    client = request.client.host if request.client else "unknown"
    retry_after = message_limiter.check(client)
    if retry_after is not None:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many messages. Please try again later.",
            headers={"Retry-After": str(retry_after)},
        )
