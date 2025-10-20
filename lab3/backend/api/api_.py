from typing import List
from fastapi import APIRouter, Form, HTTPException
from lab3.backend.api.dependencies import Annotated, SongRepositoryZav
from lab3.backend.db import engine, Base
from lab3.backend.schemas.song_shema import SongGetSchema, SongSchema

router = APIRouter()


@router.get("/song/name/{song_name}", tags=["Song"], summary="Получить песню по названию", response_model=SongGetSchema)
async def get_song_by_name(song_name: str, song_repository: SongRepositoryZav) -> SongGetSchema:
    from sqlalchemy import select
    from lab3.backend.model.song import SongModel

    query = select(SongModel).where(SongModel.name.ilike(f"%{song_name}%"))
    result = await song_repository.session.execute(query)
    song = result.scalar_one_or_none()

    if not song:
        raise HTTPException(status_code=404, detail="Песня с таким названием не найдена")

    return SongGetSchema.model_validate(song)

@router.post("/setup", tags=["Setup"], summary="Создать таблицы в базе")
async def setup_database():
    from lab3.backend.db import engine, Base
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    return {"message": "Таблицы успешно созданы"}

@router.post("/song", tags=["Song"], summary="Добавить новую песню", response_model=SongGetSchema)
async def add_song(
    name: Annotated[str, Form()],
    singer: Annotated[str, Form()],
    length: Annotated[float, Form()],
    album: Annotated[str, Form()],
    song_repository: SongRepositoryZav
) -> SongGetSchema:
    song_data = SongSchema(name=name, singer=singer, length=length, album=album)
    new_song = await song_repository.create(song_data)
    return SongGetSchema.model_validate(new_song)

@router.get("/song", tags=["Song"], summary="Получить список песен", response_model=List[SongGetSchema])
async def get_songs(song_repository: SongRepositoryZav) -> List[SongGetSchema]:
    songs = await song_repository.get_all()
    return [SongGetSchema.model_validate(song) for song in songs]

@router.get("/song/id/{song_id}", tags=["Song"], summary="Получить песню по id", response_model=SongGetSchema)
async def get_song(song_id: int, song_repository: SongRepositoryZav) -> SongGetSchema:
    song = await song_repository.get_by_id(song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Песня с таким id не найдена")
    
    return SongGetSchema.model_validate(song)

@router.get("/song/name/{song_name}", tags=["Song"], summary="Получить песню по названию", response_model=SongGetSchema)
async def get_song(song_name: str, song_repository: SongRepositoryZav) -> SongGetSchema:
    song = await song_repository.get_by_name(song_name)
    if not song:
        raise HTTPException(status_code=404, detail="Песня с таким id не найдена")
    
    return SongGetSchema.model_validate(song)

@router.patch("/song/{song_id}", tags=["Song"], summary="Обновить песню по id", response_model=SongGetSchema)
async def update_song(song_id: int, song_update: SongSchema, song_repository: SongRepositoryZav) -> SongGetSchema:
    updated_song = await song_repository.update(song_id, song_update)
    if not updated_song:
        raise HTTPException(status_code=404, detail="Песня с таким id не найдена")
    
    return SongGetSchema.model_validate(updated_song)

@router.delete("/song/{song_id}", tags=["Song"], summary="Удалить песню по id")
async def delete_song(song_id: int, song_repository: SongRepositoryZav):
    success = await song_repository.delete(song_id)
    if not success:
        raise HTTPException(status_code=404, detail="Песня с таким id не найдена")
    
    return {"message": f"Песня с id {song_id} успешно удалена"}