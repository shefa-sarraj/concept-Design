from app.core.rate_limit import RateLimiter


def test_hits_inside_the_window_count_and_old_ones_expire(monkeypatch):
    now = [1000.0]
    monkeypatch.setattr("app.core.rate_limit.time.monotonic", lambda: now[0])
    limiter = RateLimiter(limit=2, window_seconds=60)

    assert limiter.check("a") is None
    assert limiter.check("a") is None
    assert limiter.check("a") == 61  # full: wait for the first hit to expire
    assert limiter.check("b") is None  # other visitors are counted apart

    now[0] += 60
    assert limiter.check("a") is None
