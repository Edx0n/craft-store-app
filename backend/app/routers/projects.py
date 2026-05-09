from fastapi import APIRouter, HTTPException, status
from .. import store, schemas

router = APIRouter(prefix="/projects", tags=["projects"])

@router.get("")
def list_projects():
    return store.get_all()

@router.get("/stats")
def get_stats():
    projects = store.get_all()
    total_cost = sum(m.cost for p in projects for m in p.materials)
    return {"total_projects": len(projects), "total_cost": total_cost}

@router.get("/{id}")
def get_project(id: int):
    p = store.get_by_id(id)
    if not p: raise HTTPException(status_code=404)
    return p

@router.post("", status_code=201)
def create_project(data: schemas.ProjectCreate):
    new_id = max([p.id for p in store.get_all()] + [0]) + 1
    project = schemas.Project(id=new_id, **data.model_dump())
    store.save(project)
    return project

@router.delete("/{id}", status_code=204)
def delete_project(id: int):
    if not store.delete(id): raise HTTPException(status_code=404)
    return None