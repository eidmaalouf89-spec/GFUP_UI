# ── Stage 1: install dependencies ────────────────────────────────
FROM python:3.11-slim AS builder
WORKDIR /build
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

# ── Stage 2: runtime image ────────────────────────────────────────
FROM python:3.11-slim
WORKDIR /backend

# Copy installed packages from builder
COPY --from=builder /install /usr/local

# Copy application code (data/input/runs are mounted as volumes)
COPY app/ app/
COPY gf_core/ gf_core/

EXPOSE 8000

# One worker keeps the in-process report cache effective for this desktop dashboard.
CMD ["gunicorn", "app.main:app", \
     "-w", "1", \
     "-k", "uvicorn.workers.UvicornWorker", \
     "--bind", "0.0.0.0:8000", \
     "--access-logfile", "-", \
     "--error-logfile", "-"]
