"""
bootstrap.py — glue between FastAPI (`app/`) and the ported GF Updater v3 core (`gf_core/`).

Adds the backend root to sys.path so `gf_core` is importable as a top-level
package, then re-exports the reporting functions the API layer needs. Keeps
the import surface narrow so api.py does not reach into deep subpackages.
"""
from __future__ import annotations

import sys
from pathlib import Path

# ── Locate backend root (parent of this file's parent = jansa/backend/) ──
BACKEND_DIR = Path(__file__).resolve().parent.parent
GF_CORE_DIR = BACKEND_DIR / "gf_core"
# The gf_core modules use bare sibling imports (e.g. `from read_raw import ...`)
# because in the original layout they all lived at the top of src/. Add both
# the backend root (so `gf_core` is a package) and gf_core itself (so its
# internal bare imports resolve) to sys.path.
for _p in (BACKEND_DIR, GF_CORE_DIR):
    _s = str(_p)
    if _s not in sys.path:
        sys.path.insert(0, _s)

# ── Re-export gf_core reporting API ──
from gf_core.reporting.data_loader import load_run_context, RunContext  # noqa: E402
from gf_core.reporting.aggregator import (  # noqa: E402
    compute_project_kpis,
    compute_weekly_timeseries,
    compute_monthly_timeseries,
    compute_consultant_summary,
)
from gf_core.reporting.consultant_fiche import (  # noqa: E402
    resolve_consultant_name,
    build_consultant_fiche,
)
from gf_core.run_explorer import get_all_runs  # noqa: E402

# ── Well-known paths (used by api.py for DB lookups and GED ingestion) ──
DATA_DIR = BACKEND_DIR / "data"
RUN_MEMORY_DB = str(DATA_DIR / "run_memory.db")
REPORT_MEMORY_DB = str(DATA_DIR / "report_memory.db")
INPUT_DIR = BACKEND_DIR / "input"
RUNS_DIR = BACKEND_DIR / "runs"


def get_latest_context() -> RunContext:
    """Load the RunContext for the latest completed run."""
    return load_run_context(BACKEND_DIR, run_number=None)


__all__ = [
    "BACKEND_DIR", "DATA_DIR", "INPUT_DIR", "RUNS_DIR",
    "RUN_MEMORY_DB", "REPORT_MEMORY_DB",
    "RunContext", "load_run_context", "get_latest_context",
    "compute_project_kpis", "compute_weekly_timeseries",
    "compute_monthly_timeseries", "compute_consultant_summary",
    "resolve_consultant_name", "build_consultant_fiche",
    "get_all_runs",
]
