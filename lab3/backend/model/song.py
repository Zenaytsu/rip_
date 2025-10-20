from lab3.backend.db import Base
from sqlalchemy.orm import Mapped, mapped_column

class SongModel(Base):
    __tablename__ = "song"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()
    singer: Mapped[str] = mapped_column()
    length: Mapped[float] = mapped_column()
    album: Mapped[str] = mapped_column()