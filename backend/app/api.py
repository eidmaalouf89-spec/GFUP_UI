"""
api.py — FastAPI route handlers for the JANSA VisaSist dashboard.

Each handler loads the latest RunContext via bootstrap, calls the gf_core
reporting functions, and hands the raw dict through an adapter to reshape
it into the JSON contract declared in handoff/spec/data-contracts.md
(mirrored as Pydantic models in app/models.py).
"""
from __future__ import annotations

import asyncio
from functools import lru_cache

from fastapi import APIRouter, HTTPException

from app.models import (
    HealthResponse,
    OverviewPayload,
    ConsultantRow,
    FicheData,
    Run,
)
from app.bootstrap import (
    get_latest_context,
    compute_project_kpis,
    compute_weekly_timeseries,
    compute_consultant_summary,
    build_consultant_fiche,
    resolve_consultant_name,
    get_all_runs,
    RUN_MEMORY_DB,
)
from app import adapters
from app.pipeline_runner import run_pipeline_sync

router = APIRouter()


def _clear_api_caches() -> None:
    _overview_for_run.cache_clear()
    _consultants_for_run.cache_clear()
    _fiche_for_run.cache_clear()


@lru_cache(maxsize=4)
def _overview_for_run(run_number: int) -> dict:
    ctx = get_latest_context()
    kpis = compute_project_kpis(ctx)
    weekly_ts = compute_weekly_timeseries(ctx)
    summary = compute_consultant_summary(ctx)
    runs = get_all_runs(RUN_MEMORY_DB)
    return adapters.build_overview(
        kpis=kpis,
        weekly_ts=weekly_ts,
        consultants=summary,
        total_runs=len(runs),
        data_date=ctx.data_date,
    )


@lru_cache(maxsize=4)
def _consultants_for_run(run_number: int) -> list[dict]:
    ctx = get_latest_context()
    summary = compute_consultant_summary(ctx)
    return adapters.build_consultant_rows(summary)


@lru_cache(maxsize=64)
def _fiche_for_run(run_number: int, slug: str) -> dict:
    ctx = get_latest_context()
    summary = compute_consultant_summary(ctx)
    row = adapters._pick_consultant_for_slug(summary, slug)
    if row is None:
        raise HTTPException(status_code=404, detail=f"Consultant '{slug}' not found")
    resolved = resolve_consultant_name(row["name"])
    try:
        fiche_raw = build_consultant_fiche(ctx, resolved)
    except Exception as exc:  # gf_core can raise on edge-case date types
        raise HTTPException(
            status_code=500,
            detail=f"gf_core.build_consultant_fiche failed for '{row['name']}': {exc}",
        )
    return adapters.build_fiche(fiche_raw, slug)


@router.get("/health", response_model=HealthResponse)
def health():
    return {"ok": True, "version": "0.1.0"}


@router.get("/overview", response_model=OverviewPayload)
def overview():
    ctx = get_latest_context()
    return _overview_for_run(ctx.run_number)


@router.get("/consultants", response_model=list[ConsultantRow])
def consultants():
    ctx = get_latest_context()
    return _consultants_for_run(ctx.run_number)


@router.get("/consultants/{slug}/fiche", response_model=FicheData)
def fiche(slug: str):
    ctx = get_latest_context()
    return _fiche_for_run(ctx.run_number, slug)


@router.get("/runs", response_model=list[Run])
def runs():
    raw = get_all_runs(RUN_MEMORY_DB)
    return adapters.build_runs(raw)


@router.post("/runs/trigger")
async def trigger_run(pull_from_ged: bool = True):
    """
    Kick off a fresh pipeline run. Pulls from GED (if configured) and
    re-runs the gf_core workflow. The pandas/Excel work runs on a thread
    so the event loop stays responsive to the frontend.
    """
    result = await asyncio.to_thread(
        run_pipeline_sync,
        pull_from_ged,
        "user",
    )
    status_code = 200 if result.get("success") else 500
    if status_code != 200:
        raise HTTPException(status_code=status_code, detail=result)
    _clear_api_caches()
    return result
