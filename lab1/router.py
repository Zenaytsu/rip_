from fastapi import APIRouter
from api import router as song_router

main_router = APIRouter()
main_router.include_router(song_router)