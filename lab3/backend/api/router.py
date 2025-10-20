from fastapi import APIRouter
from lab3.backend.api.api_ import router as song_router

main_router = APIRouter()
main_router.include_router(song_router)