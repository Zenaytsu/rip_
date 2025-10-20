from typing import Annotated
from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession
from db import get_session
from repository import SongRepository

SessionDep = Annotated[AsyncSession, Depends(get_session)]

def get_song_repository(session: SessionDep) -> SongRepository:
    return SongRepository(session)

SongRepositoryDependencies = Annotated[SongRepository, Depends(get_song_repository)]