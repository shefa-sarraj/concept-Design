"""Small limits on how often one visitor may send a letter or try to sign in.

They count requests per IP address in memory over a sliding window. That is
enough for one server; with several servers the count would need a shared
store such as Redis.
"""

import time
from collections import defaultdict, deque
from collections.abc import Callable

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


def limit(limiter: RateLimiter, detail: str) -> Callable[[Request], None]:
    """A dependency that refuses with 429 once a visitor is over the limit."""

    def dependency(request: Request) -> None:
        client = request.client.host if request.client else "unknown"
        retry_after = limiter.check(client)
        if retry_after is not None:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=detail,
                headers={"Retry-After": str(retry_after)},
            )

    return dependency


message_limiter = RateLimiter(settings.messages_per_hour, window_seconds=3600)
login_limiter = RateLimiter(settings.logins_per_15_minutes, window_seconds=900)

limit_messages = limit(message_limiter, "Too many messages. Please try again later.")
limit_logins = limit(login_limiter, "Too many sign-in attempts. Please wait and try again.")
