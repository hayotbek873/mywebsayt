from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
import database

class Post(database.Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)
    title_uz = Column(String(200), nullable=False)
    title_ru = Column(String(200), nullable=False)
    title_en = Column(String(200), nullable=False)
    content_uz = Column(Text, nullable=False)
    content_ru = Column(Text, nullable=False)
    content_en = Column(Text, nullable=False)
    excerpt_uz = Column(String(500))
    excerpt_ru = Column(String(500))
    excerpt_en = Column(String(500))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    is_published = Column(Integer, default=1)

class Project(database.Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title_uz = Column(String(200), nullable=False)
    title_ru = Column(String(200), nullable=False)
    title_en = Column(String(200), nullable=False)
    description_uz = Column(Text)
    description_ru = Column(Text)
    description_en = Column(Text)
    image_url = Column(String(500))
    project_url = Column(String(500))
    github_url = Column(String(500))
    created_at = Column(DateTime, default=datetime.utcnow)

class Skill(database.Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)
    name_uz = Column(String(100), nullable=False)
    name_ru = Column(String(100), nullable=False)
    name_en = Column(String(100), nullable=False)
    level = Column(Integer, default=50)  # 0-100
    category = Column(String(50))  # frontend, backend, design, etc.

class ContactMessage(database.Base):
    __tablename__ = "contact_messages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(200), nullable=False)
    subject = Column(String(200))
    message = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    is_read = Column(Integer, default=0)

class AboutMe(database.Base):
    __tablename__ = "about_me"

    id = Column(Integer, primary_key=True, index=True)
    name_uz = Column(String(100))
    name_ru = Column(String(100))
    name_en = Column(String(100))
    bio_uz = Column(Text)
    bio_ru = Column(Text)
    bio_en = Column(Text)
    email = Column(String(200))
    phone = Column(String(50))
    avatar_url = Column(String(500))
    social_links = Column(Text)  # JSON string for social media links
