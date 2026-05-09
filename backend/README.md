# Craft Store App

![badge0](https://img.shields.io/badge/Python-3.11-3776ab?logo=python&logoColor=white)
![badge1](https://img.shields.io/badge/FastAPI-0.110-009688?logo=fastapi&logoColor=white)

## Overview
Craft Store is a DIY project tracker designed to help makers organize their creative workflow, manage material costs, and showcase completed projects.

## Features
- Manage projects with statuses (Planned, In-Progress, Done).
- Track material lists and associated costs.
- Gallery view for finished creations.
- Project progress analytics.

## Tech Stack
- Python 3.11
- FastAPI
- Pydantic

## Getting Started
1. Install dependencies: `pip install -r requirements.txt`
2. Run the server: `uvicorn app.main:app --reload`

## Project Structure
- `app/main.py`: App entry point.
- `app/routers/`: API endpoints.
- `app/schemas/`: Data validation models.
- `app/services/`: Business logic.
- `app/store.py`: In-memory storage.

## Available Scripts
- `uvicorn app.main:app --reload`: Start development server.

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)