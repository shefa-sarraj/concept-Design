import io

import boto3
import pytest
from moto import mock_aws
from PIL import Image

from app.main import app
from app.storage import LocalStorage, S3Storage, get_storage


def image_bytes(fmt="PNG", size=(40, 30), exif=False):
    out = io.BytesIO()
    image = Image.new("RGB", size, "gold")
    extra = {}
    if exif:
        data = Image.Exif()
        data[0x010F] = "Camera maker"
        extra["exif"] = data
    image.save(out, format=fmt, **extra)
    return out.getvalue()


@pytest.fixture
def local(tmp_path):
    storage = LocalStorage(tmp_path)
    app.dependency_overrides[get_storage] = lambda: storage
    yield storage


def upload(client, auth, data, name="photo.png"):
    return client.post(
        "/api/admin/uploads/projects", files={"file": (name, data, "image/png")}, headers=auth
    )


def test_an_image_is_saved_as_webp(client, auth, local):
    response = upload(client, auth, image_bytes())

    assert response.status_code == 201
    body = response.json()
    assert body["key"].startswith("projects/") and body["key"].endswith(".webp")
    assert body["url"].endswith(body["key"])
    assert (body["width"], body["height"]) == (40, 30)
    with Image.open(local.path(body["key"])) as saved:
        assert saved.format == "WEBP"


def test_exif_is_dropped(client, auth, local):
    key = upload(client, auth, image_bytes("JPEG", exif=True), "p.jpg").json()["key"]

    with Image.open(local.path(key)) as saved:
        assert not saved.getexif()


def test_a_wide_image_is_scaled_down(client, auth, local, monkeypatch):
    monkeypatch.setattr("app.images.settings.max_image_width", 100)

    body = upload(client, auth, image_bytes(size=(400, 200))).json()

    assert (body["width"], body["height"]) == (100, 50)


def test_a_file_that_is_not_an_image_is_refused(client, auth, local):
    assert upload(client, auth, b"just text, named .png").status_code == 415
    assert upload(client, auth, image_bytes("GIF"), "a.gif").status_code == 415


def test_a_file_too_large_is_refused(client, auth, local, monkeypatch):
    monkeypatch.setattr("app.routers.admin_uploads.settings.max_upload_mb", 0)

    assert upload(client, auth, image_bytes()).status_code == 413


def test_an_image_is_deleted_and_bad_names_are_refused(client, auth, local):
    key = upload(client, auth, image_bytes()).json()["key"]

    assert client.delete(f"/api/admin/uploads/{key}", headers=auth).status_code == 204
    assert not local.path(key).exists()
    assert client.delete("/api/admin/uploads/projects/..%2Fx.webp", headers=auth).status_code in (
        404,
        422,
    )


def test_local_storage_stays_inside_its_folder(tmp_path):
    with pytest.raises(ValueError):
        LocalStorage(tmp_path).path("../outside.webp")


@mock_aws
def test_s3_storage_puts_and_deletes_objects():
    client = boto3.client("s3", region_name="us-east-1")
    client.create_bucket(Bucket="test-bucket")
    storage = S3Storage(client=client, bucket="test-bucket")

    url = storage.save("projects/a.webp", b"data", "image/webp")

    stored = client.get_object(Bucket="test-bucket", Key="projects/a.webp")
    assert stored["Body"].read() == b"data"
    assert stored["ContentType"] == "image/webp"
    assert url.endswith("/projects/a.webp")
    storage.delete("projects/a.webp")
    assert client.list_objects_v2(Bucket="test-bucket")["KeyCount"] == 0
