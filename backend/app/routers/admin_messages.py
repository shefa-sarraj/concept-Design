"""The admin's inbox: the letters sent from the contact form."""

from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.auth import current_admin
from app.db import get_db
from app.models import Message, MessageStatus
from app.schemas.message import MessageOut, MessagePage, MessageUpdate

router = APIRouter(
    prefix="/api/admin/messages",
    tags=["admin: messages"],
    dependencies=[Depends(current_admin)],
)

Db = Annotated[Session, Depends(get_db)]


def find(db: Session, message_id: int) -> Message:
    message = db.get(Message, message_id)
    if message is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Message not found.")
    return message


@router.get("", response_model=MessagePage, summary="Letters, newest first")
def list_messages(
    db: Db,
    status_: Annotated[MessageStatus | None, Query(alias="status")] = None,
    page: Annotated[int, Query(ge=1)] = 1,
    size: Annotated[int, Query(ge=1, le=100)] = 20,
) -> MessagePage:
    query = select(Message)
    if status_ is not None:
        query = query.where(Message.status == status_)
    total = db.scalar(select(func.count()).select_from(query.subquery()))
    items = db.scalars(
        query.order_by(Message.created_at.desc(), Message.id.desc())
        .offset((page - 1) * size)
        .limit(size)
    )
    return MessagePage(
        items=[MessageOut.model_validate(m) for m in items], total=total, page=page, size=size
    )


@router.get("/{message_id}", response_model=MessageOut, summary="One letter")
def get_message(message_id: int, db: Db) -> Message:
    return find(db, message_id)


@router.patch("/{message_id}", response_model=MessageOut, summary="Mark read, new or archived")
def update_message(message_id: int, change: MessageUpdate, db: Db) -> Message:
    message = find(db, message_id)
    message.status = change.status
    db.commit()
    return message


@router.delete("/{message_id}", status_code=status.HTTP_204_NO_CONTENT, summary="Delete a letter")
def delete_message(message_id: int, db: Db) -> Response:
    db.delete(find(db, message_id))
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
