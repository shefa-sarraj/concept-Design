"""Where uploaded files are kept.

Two stores share one small interface, so the rest of the API does not care
which is in use:

- LocalStorage writes to backend/uploads/ and the API serves that folder.
  It is for this computer: free hosts wipe their disk on every restart.
- S3Storage writes to an S3-compatible bucket. Online that is Neon Object
  Storage, beside the database; AWS S3, Cloudflare R2 or Supabase work the same.
"""

from pathlib import Path
from typing import Protocol

import boto3
from botocore.config import Config

from app.core.config import settings

UPLOADS_DIR = Path(__file__).resolve().parent.parent / "uploads"


class Storage(Protocol):
    def save(self, key: str, data: bytes, content_type: str) -> str:
        """Store data under key and return its public URL."""
        ...

    def delete(self, key: str) -> None: ...


def public_url(key: str) -> str:
    return f"{settings.public_files_url.rstrip('/')}/{key}"


class LocalStorage:
    def __init__(self, root: Path = UPLOADS_DIR) -> None:
        self.root = root

    def path(self, key: str) -> Path:
        path = (self.root / key).resolve()
        # A key like "../../app/main.py" must not reach outside the folder.
        if not path.is_relative_to(self.root.resolve()):
            raise ValueError(f"Bad file key: {key}")
        return path

    def save(self, key: str, data: bytes, content_type: str) -> str:
        path = self.path(key)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
        return public_url(key)

    def delete(self, key: str) -> None:
        self.path(key).unlink(missing_ok=True)


class S3Storage:
    def __init__(self, client=None, bucket: str | None = None) -> None:
        self.bucket = bucket or settings.s3_bucket
        self.client = client or boto3.client(
            "s3",
            endpoint_url=settings.s3_endpoint_url,
            region_name=settings.s3_region,
            aws_access_key_id=settings.s3_access_key,
            aws_secret_access_key=settings.s3_secret_key,
            # bucket in the path (endpoint/bucket/key), not in the host name:
            # Neon, like most S3-compatible stores, only takes this form.
            config=Config(s3={"addressing_style": "path"}),
        )

    def save(self, key: str, data: bytes, content_type: str) -> str:
        self.client.put_object(
            Bucket=self.bucket,
            Key=key,
            Body=data,
            ContentType=content_type,
            # A file's name never changes its contents, so browsers may keep it a year.
            CacheControl="public, max-age=31536000, immutable",
        )
        return public_url(key)

    def delete(self, key: str) -> None:
        self.client.delete_object(Bucket=self.bucket, Key=key)


def get_storage() -> Storage:
    return S3Storage() if settings.storage == "s3" else LocalStorage()
