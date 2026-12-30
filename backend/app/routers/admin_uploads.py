"""Image uploads for the admin: a project's photo, a service's sketch."""

import uuid
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, HTTPException, Path, Response, UploadFile, status

from app.core.auth import current_admin
from app.core.config import settings
from app.images import BadImage, to_webp
from app.schemas.upload import Uploaded
from app.storage import Storage, get_storage

router = APIRouter(
    prefix="/api/admin/uploads",
    tags=["admin: uploads"],
    dependencies=[Depends(current_admin)],
)

Store = Annotated[Storage, Depends(get_storage)]
Folder = Literal["projects", "services"]


def read_limited(file: UploadFile, limit: int) -> bytes:
    """Read at most limit bytes; refuse a bigger file without reading all of it."""
    data = file.file.read(limit + 1)
    if len(data) > limit:
        raise HTTPException(
            status.HTTP_413_CONTENT_TOO_LARGE,
            detail=f"The image is larger than {settings.max_upload_mb} MB.",
        )
    return data


@router.post(
    "/{folder}",
    response_model=Uploaded,
    status_code=status.HTTP_201_CREATED,
    summary="Upload an image; it is checked and saved as WebP",
)
def upload_image(folder: Folder, file: UploadFile, storage: Store) -> Uploaded:
    raw = read_limited(file, settings.max_upload_mb * 1024 * 1024)
    try:
        image = to_webp(raw)
    except BadImage as error:
        raise HTTPException(status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, detail=str(error)) from None

    # A new random name for every upload: names never clash and never need escaping.
    key = f"{folder}/{uuid.uuid4().hex}.webp"
    url = storage.save(key, image.data, "image/webp")
    return Uploaded(key=key, url=url, width=image.width, height=image.height, bytes=len(image.data))


@router.delete(
    "/{folder}/{name}", status_code=status.HTTP_204_NO_CONTENT, summary="Delete an image"
)
def delete_image(
    folder: Folder,
    name: Annotated[str, Path(pattern=r"^[0-9a-f]{32}\.webp$")],
    storage: Store,
) -> Response:
    storage.delete(f"{folder}/{name}")
    return Response(status_code=status.HTTP_204_NO_CONTENT)
