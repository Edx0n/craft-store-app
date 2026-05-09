from typing import List, Dict
from .schemas import Project

_store: Dict[int, Project] = {
    1: Project(id=1, title="Leather Journal", status="done", materials=[{"name": "Leather", "cost": 15.0}, {"name": "Thread", "cost": 2.0}], photo_url="https://example.com/journal.jpg"),
    2: Project(id=2, title="Wooden Coffee Table", status="in-progress", materials=[{"name": "Oak Wood", "cost": 80.0}, {"name": "Stain", "cost": 10.0}], photo_url="https://example.com/table.jpg"),
    3: Project(id=3, title="Knitted Scarf", status="planned", materials=[{"name": "Yarn", "cost": 12.0}], photo_url="https://example.com/scarf.jpg")
}

def get_all() -> List[Project]:
    return list(_store.values())

def get_by_id(id: int) -> Project | None:
    return _store.get(id)

def save(project: Project) -> None:
    _store[project.id] = project

def delete(id: int) -> bool:
    if id in _store:
        del _store[id]
        return True
    return False