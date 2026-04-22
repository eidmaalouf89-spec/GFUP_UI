"""
pipeline_runner.py — invokes the gf_core pipeline from inside FastAPI.

Runs synchronously on a worker thread (never on the event loop) so pandas
and Excel I/O don't block incoming requests. Optionally refreshes
GED_export.xlsx from the AxeoBIM GED before each run.
"""
from __future__ import annotations

import logging
import os
from datetime import datetime
from typing import Any, Optional

from app import bootstrap  # ensures sys.path has gf_core on it
from app.bootstrap import BACKEND_DIR, INPUT_DIR

log = logging.getLogger(__name__)


def _resolve_input_paths() -> dict[str, Optional[str]]:
    ged_file = INPUT_DIR / "GED_export.xlsx"
    gf_file = INPUT_DIR / "Grandfichier_v3.xlsx"
    reports_dir = INPUT_DIR / "consultant_reports"
    return {
        "ged_path": str(ged_file) if ged_file.exists() else None,
        "gf_path": str(gf_file) if gf_file.exists() else None,
        "reports_dir": str(reports_dir) if reports_dir.exists() else None,
    }


def run_pipeline_sync(
    pull_from_ged: bool = False,
    triggered_by: str = "schedule",
) -> dict[str, Any]:
    """
    Re-run the gf_core pipeline against the current input/ folder.
    Returns the structured result from run_pipeline_controlled.
    """
    paths = _resolve_input_paths()
    if not paths["ged_path"]:
        return {
            "success": False,
            "run_number": None,
            "status": "FAILED",
            "errors": [f"Missing GED_export.xlsx at {INPUT_DIR}"],
            "warnings": [],
            "outputs": {"final_gf": None},
            "triggered_by": triggered_by,
            "started_at": datetime.utcnow().isoformat() + "Z",
        }

    # Lazy imports: only hit gf_core once we're on a worker thread
    from run_orchestrator import RUN_MODE_FULL, run_pipeline_controlled

    started = datetime.utcnow().isoformat() + "Z"
    log.info("Triggering gf_core pipeline (%s) at %s", triggered_by, started)

    if pull_from_ged:
        try:
            _refresh_ged_export()  # best-effort; failures don't block the run
        except Exception as exc:  # noqa: BLE001
            log.warning("GED refresh skipped: %s", exc)

    result = run_pipeline_controlled(
        run_mode=RUN_MODE_FULL,
        ged_path=paths["ged_path"],
        gf_path=paths["gf_path"],
        reports_dir=paths["reports_dir"],
    )
    result["triggered_by"] = triggered_by
    result["started_at"] = started
    result["finished_at"] = datetime.utcnow().isoformat() + "Z"

    # Invalidate the bootstrap context cache so subsequent API reads
    # pick up the new run immediately.
    try:
        from gf_core.reporting import data_loader
        data_loader._cached_context = None
        data_loader._cached_run_number = None
    except Exception:  # noqa: BLE001
        pass

    return result


def _refresh_ged_export() -> None:
    """
    Placeholder GED → Excel refresh.

    The AxeoBIM response shape is not finalized in this repo, so the
    only thing this function does today is verify the GED is reachable.
    Once the response schema is pinned, convert the JSON to the columns
    expected by gf_core/read_raw.py:read_ged and overwrite
    input/GED_export.xlsx before returning.
    """
    import asyncio
    from app.ged_client import GEDClient

    if not os.getenv("GED_BASE_URL"):
        log.info("GED_BASE_URL not set — skipping GED refresh")
        return

    async def _probe() -> bool:
        client = GEDClient()
        return await client.healthcheck()

    ok = asyncio.run(_probe())
    log.info("GED reachable: %s (export write not yet implemented)", ok)
