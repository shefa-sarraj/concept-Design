"""The contact form's endpoint."""

from typing import Annotated

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.rate_limit import limit_messages
from app.db import get_db
from app.models import Message
from app.schemas.message import MessageIn, MessageReceipt

router = APIRouter(prefix="/api/messages", tags=["messages"])


@router.post(
    "",
    status_code=status.HTTP_201_CREATED,
    response_model=MessageReceipt,
    dependencies=[Depends(limit_messages)],
    summary="Send a letter from the contact form",
)
def create_message(data: MessageIn, db: Annotated[Session, Depends(get_db)]) -> Message:
    message = Message(
        name=data.name,
        email=str(data.email),
        phone=data.phone,
        service=data.service,
        body=data.message,
        lang=data.lang,
    )
    db.add(message)
    db.commit()
    db.refresh(message)
    return message
