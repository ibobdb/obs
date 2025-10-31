from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from os import getenv

SQLALCHEMY_DATABASE_URL = getenv("DATABASE_URL")

# Create SQLAlchemy engine
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# Create session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for ORM models
Base = declarative_base()

# Function get_db()
def get_db():
    """
    Dependency untuk mendapatkan session database.
    Pastikan untuk menutup koneksi setelah digunakan.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()