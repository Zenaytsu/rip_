from fastapi import FastAPI
from router import main_router

app = FastAPI(title="Song API", version="1.0.0")

app.include_router(main_router)

@app.get("/")
async def root():
    return {"message": "Song API is running"}