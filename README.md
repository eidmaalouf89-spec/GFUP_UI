# JANSA · VisaSist

Internal visa-flow dashboard for P17&CO Tranche 2.

## Dev quick-start

```bash
# Backend only
pip install -r backend/requirements.txt
uvicorn app.main:app --reload --port 8000 --app-dir backend

# Full stack (Docker)
docker compose up --build
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/health | Health check |
| GET | /api/overview | Dashboard KPIs |
| GET | /api/consultants | Consultant table |
| GET | /api/consultants/{slug}/fiche | Fiche detail |
| GET | /api/runs | Import run history |
