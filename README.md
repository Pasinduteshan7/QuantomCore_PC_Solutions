# Web Final Project

Short description

This repository contains a small full-stack web project with two top-level folders:

- `web final_frontend/` — React + Vite frontend
- `web final_backend/` — Node/Express backend

Quick structure

- `web final_frontend/package.json` — frontend dependencies and scripts
- `web final_frontend/src/` — React source files
- `web final_frontend/public/` — static assets
- `web final_backend/package.json` — backend dependencies
- `web final_backend/server.js` — backend entrypoint

Quickstart (Day 1 → Day 2)

1. Initialize git and push (Day 1 — you will run these locally):

```powershell
cd "D:\PROJECTS\web development project\web dev final project"
git init
git add .
git commit -m "chore: initial project skeleton"
# create a repo on GitHub (e.g. web-final-project) and then add remote:
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

2. Install and run frontend:

```powershell
cd "D:\PROJECTS\web development project\web dev final project\web final_frontend"
npm install
npm run dev
```

3. Install and run backend :

```powershell
cd "D:\PROJECTS\web development project\web dev final project\web final_backend"
npm install
node server.js
```

Notes and best practices

- Do NOT commit any `.env` files or `node_modules` (these are in `.gitignore`).
- Commit lockfiles (`package-lock.json`) so CI is deterministic.
- Replace the placeholder values in `LICENSE` with your name/year.


