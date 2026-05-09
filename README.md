# Craft Store

![badge0](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white) ![badge1](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white) ![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white) ![badge3](https://img.shields.io/badge/Python-3.11-3776ab?logo=python&logoColor=white) ![badge4](https://img.shields.io/badge/FastAPI-0.110-009688?logo=fastapi&logoColor=white)

Craft / DIY project tracker — projects with steps, materials list with cost, photos URLs, status (planned / in-progress / done), gallery of completed work.

## Architecture

This is a fullstack monorepo:

- **`frontend/`** — React + Vite + Redux Toolkit (TypeScript)
- **`backend/`** — Python + FastAPI

Each side has its own README inside its folder with stack-specific instructions.

## Quick start

```bash
# 1. Start the API
cd backend
pip install -r requirements.txt && uvicorn app.main:app --reload

# 2. In a second terminal, start the web app
cd frontend
npm install && npm run dev
```

The frontend expects the backend to be running on its default port. Adjust `VITE_API_URL` (or the equivalent env variable in `frontend/`) if you change it.

## Project structure

```
craft-store-app/
├── backend/         # Python + FastAPI
├── frontend/        # React + Vite + Redux Toolkit (TypeScript)
└── README.md        # this file
```

## License

MIT

## Author

Built by [@Edx0n](https://github.com/Edx0n)
