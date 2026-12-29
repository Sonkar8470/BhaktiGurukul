# Bhakti Gurukul

Learning website for school students, with an admin panel.

| Folder | What it is | Runs at |
| --- | --- | --- |
| [`frontend`](frontend) | Website and admin panel (React, Vite) | http://localhost:8080 |
| [`backend`](backend) | API (NestJS, PostgreSQL) | http://localhost:3000 |

## Run it on your computer

You need Node.js 20+ and PostgreSQL.

**1. Backend** (set up the database and `.env` first, see [backend/README.md](backend/README.md))

```bash
cd backend
npm install
npm run migration:run
npm run start:dev
```

**2. Frontend**, in a second terminal

```bash
cd frontend
npm install
npm run dev
```

## Putting it online

- **Website:** every change to `frontend/` on `main` is published to GitHub Pages.
- **API:** deployed separately. On Render, set the Root Directory to `backend`.

This repository is public. Never commit `.env` files, passwords or keys.
