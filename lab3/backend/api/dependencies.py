from typing import Annotated
from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession
from lab3.backend.db import get_session
from lab3.backend.repositories.repository import SongRepository

SessionDep = Annotated[AsyncSession, Depends(get_session)]

def get_song_repository(session: SessionDep) -> SongRepository:
    return SongRepository(session)

SongRepositoryZav = Annotated[SongRepository, Depends(get_song_repository)]