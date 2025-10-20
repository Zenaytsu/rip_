from pydantic import BaseModel, ConfigDict

class SongSchema(BaseModel):
    name: str
    singer: str
    length: float
    album: str

    model_config = ConfigDict(extra="forbid")

class SongGetSchema(SongSchema):
    id: int

    model_config = ConfigDict(from_attributes=True)
