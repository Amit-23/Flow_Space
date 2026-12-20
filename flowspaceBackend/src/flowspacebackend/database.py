from sqlalchemy import create_engine
from flowspacebackend.config import settings
from sqlalchemy.orm import sessionmaker,DeclarativeBase


engine = create_engine(settings.DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False,autoflush=False,bind=engine)

class Base(DeclarativeBase):
    pass

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()