from pydantic import BaseModel, Field
from typing import List, Optional

class Material(BaseModel):
    name: str
    cost: float

class Project(BaseModel):
    id: int
    title: str
    status: str = Field(..., pattern="^(planned|in-progress|done)$")
    materials: List[Material] = []
    photo_url: Optional[str] = None

class ProjectCreate(BaseModel):
    title: str
    status: str
    materials: List[Material] = []
    photo_url: Optional[str] = None