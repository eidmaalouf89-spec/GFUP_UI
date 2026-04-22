"""
scheduler.py — APScheduler glue for periodic pipeline refreshes.

Uses AsyncIOScheduler bound to FastAPI's event loop. The interval is
configurable via the SCHEDULER_INTERVAL_MINUTES env var (default 60).
Set SCHEDULER_ENABLED=0 to disable entirely (useful in dev/tests).
"""
from __future__ import annotations

import asyncio
import logging
import os
from typing import Optional

from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.interval import IntervalTrigger

from app.pipeline_runner import run_pipeline_sync

log = logging.getLogger(__name__)

_scheduler: Optional[AsyncIOScheduler] = None


async def _scheduled_run() -> None:
    log.info("APScheduler firing pipeline run")
    try:
        result = await asyncio.to_thread(
            run_pipeline_sync,
            True,        # pull_from_ged
            "schedule",  # triggered_by
        )
        log.info(
            "Scheduled run finished: status=%s run_number=%s",
            result.get("status"), result.get("run_number"),
        )
    except Exception:  # noqa: BLE001
        log.exception("Scheduled pipeline run crashed")


def start_scheduler() -> Optional[AsyncIOScheduler]:
    global _scheduler
    if _scheduler is not None:
        return _scheduler
    if os.getenv("SCHEDULER_ENABLED", "1") == "0":
        log.info("Scheduler disabled via SCHEDULER_ENABLED=0")
        return None

    minutes = int(os.getenv("SCHEDULER_INTERVAL_MINUTES", "60"))
    sched = AsyncIOScheduler()
    sched.add_job(
        _scheduled_run,
        trigger=IntervalTrigger(minutes=minutes),
        id="gf_pipeline_refresh",
        replace_existing=True,
        max_instances=1,
        coalesce=True,
    )
    sched.start()
    _scheduler = sched
    log.info("APScheduler started — interval: every %d minute(s)", minutes)
    return sched


def stop_scheduler() -> None:
    global _scheduler
    if _scheduler is None:
        return
    try:
        _scheduler.shutdown(wait=False)
    finally:
        _scheduler = None
