# Bhakti Gurukul

Learning website for school students, with an admin panel.

| Folder | What it is | Runs at |
| --- | --- | --- |
| [`frontend`](frontend) | Website and admin panel (React, Vite) | http://localhost:8080 |
| [`backend`](backend) | API (NestJS, PostgreSQL) | http://localhost:3000 |

## Run it on your computer

You need Node.js 20+ and PostgreSQL.

**First-time setup** (set up the database and `backend/.env` too, see [backend/README.md](backend/README.md))

```bash
npm run install:all
npm --prefix backend run migration:run
```

**Start both frontend and backend together**

```bash
npm run dev
```

Or run them separately:

- `npm run dev:backend` (runs `backend` on http://localhost:3000)
- `npm run dev:frontend` (runs `frontend` on http://localhost:8080)

## Putting it online

- **Website:** every change to `frontend/` on `main` is published to GitHub Pages.
- **API:** deployed separately. On Render, set the Root Directory to `backend`.

This repository is public. Never commit `.env` files, passwords or keys.
