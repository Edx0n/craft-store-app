from fastapi import FastAPI
from .routers import projects

app = FastAPI(title="Craft Store API")
app.include_router(projects.router)

@app.get("/")
def root():
    return {"message": "Craft Store API operational"}