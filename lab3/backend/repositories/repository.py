from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from ..model.song import SongModel
from ..schemas.song_shema import SongSchema

class SongRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, song_data: SongSchema) -> SongModel:
        new_song = SongModel(
            name=song_data.name,
            singer=song_data.singer,
            length=song_data.length,
            album=song_data.album,
        )
        self.session.add(new_song)
        await self.session.commit()
        await self.session.refresh(new_song)
        return new_song

    async def get_all(self) -> List[SongModel]:
        query = select(SongModel)
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, song_id: int) -> SongModel | None:
        query = select(SongModel).where(SongModel.id == song_id)
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_name(self, song_name: str) -> SongModel | None:
        query = select(SongModel).where(SongModel.name.ilike(f"%{song_name}%"))
        result = await self.session.execute(query)
        return result.scalar_one_or_none()

    async def update(self, song_id: int, song_data: SongSchema) -> SongModel | None:
        song = await self.get_by_id(song_id)
        if not song:
            return None
        
        for key, value in song_data.model_dump(exclude_unset=True).items():
            setattr(song, key, value)
        
        await self.session.commit()
        await self.session.refresh(song)
        return song

    async def delete(self, song_id: int) -> bool:
        song = await self.get_by_id(song_id)
        if not song:
            return False
        
        await self.session.delete(song)
        await self.session.commit()
        return True