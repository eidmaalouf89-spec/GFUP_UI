# JANSA VisaSist — Deployment Guide

## Prerequisites
- Docker Desktop installed and running
- You are inside the `jansa/` folder in your terminal

## First-time setup

Copy the example env file and fill in your GED credentials:

```
copy backend\.env.example backend\.env
```

Open `backend\.env` in Notepad and fill in `GED_BASE_URL`, `GED_TOKEN` (or `GED_USER` / `GED_PASSWORD`).

---

## Build

```
docker compose build
```

This compiles the Python backend and the React frontend into Docker images.
Run this once, then again whenever you update the code.

---

## Run

```
docker compose up -d
```

Open your browser at **http://localhost** — the dashboard is live.

---

## See logs

```
docker compose logs -f
```

Press `Ctrl+C` to stop following logs (the containers keep running).

---

## Update (after a `git pull` or code change)

```
git pull
docker compose up -d --build
```

Docker rebuilds only what changed, then replaces the running containers.

---

## Stop

```
docker compose down
```

Your data folders (`backend/data`, `backend/input`, `backend/runs`) are mounted
from disk — they are never deleted by `docker compose down`.
