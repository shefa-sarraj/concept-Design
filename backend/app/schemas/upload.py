from pydantic import BaseModel


class Uploaded(BaseModel):
    key: str
    url: str
    width: int
    height: int
    bytes: int
