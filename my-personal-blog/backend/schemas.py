from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# Post Schemas
class PostBase(BaseModel):
    title_uz: str
    title_ru: str
    title_en: str
    content_uz: str
    content_ru: str
    content_en: str
    excerpt_uz: Optional[str] = None
    excerpt_ru: Optional[str] = None
    excerpt_en: Optional[str] = None
    is_published: int = 1

class PostCreate(PostBase):
    pass

class PostUpdate(BaseModel):
    title_uz: Optional[str] = None
    title_ru: Optional[str] = None
    title_en: Optional[str] = None
    content_uz: Optional[str] = None
    content_ru: Optional[str] = None
    content_en: Optional[str] = None
    excerpt_uz: Optional[str] = None
    excerpt_ru: Optional[str] = None
    excerpt_en: Optional[str] = None
    is_published: Optional[int] = None

class Post(PostBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Project Schemas
class ProjectBase(BaseModel):
    title_uz: str
    title_ru: str
    title_en: str
    description_uz: Optional[str] = None
    description_ru: Optional[str] = None
    description_en: Optional[str] = None
    image_url: Optional[str] = None
    project_url: Optional[str] = None
    github_url: Optional[str] = None

class ProjectCreate(ProjectBase):
    pass

class Project(ProjectBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Skill Schemas
class SkillBase(BaseModel):
    name_uz: str
    name_ru: str
    name_en: str
    level: int = 50
    category: Optional[str] = None

class SkillCreate(SkillBase):
    pass

class Skill(SkillBase):
    id: int

    class Config:
        from_attributes = True

# Contact Message Schemas
class ContactMessageBase(BaseModel):
    name: str
    email: str
    subject: Optional[str] = None
    message: str

class ContactMessageCreate(ContactMessageBase):
    pass

class ContactMessage(ContactMessageBase):
    id: int
    created_at: datetime
    is_read: int

    class Config:
        from_attributes = True

# About Me Schemas
class AboutMeBase(BaseModel):
    name_uz: Optional[str] = None
    name_ru: Optional[str] = None
    name_en: Optional[str] = None
    bio_uz: Optional[str] = None
    bio_ru: Optional[str] = None
    bio_en: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    avatar_url: Optional[str] = None
    social_links: Optional[str] = None

class AboutMeUpdate(AboutMeBase):
    pass

class AboutMe(AboutMeBase):
    id: int

    class Config:
        from_attributes = True
