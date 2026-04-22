"""
main.py — shim that makes gf_core's run_orchestrator importable under FastAPI.

run_orchestrator.py does ``import main as main_module`` and then mutates
attributes on that module (path constants, active run number, etc.).
This file exists so that pattern keeps working when the pipeline is
triggered from inside the FastAPI process instead of the old desktop
entrypoint.

Mirrors the surface of the legacy GF Updater v3 ``main.py`` — same
mutable globals, same `run_pipeline()` delegation.
"""
from __future__ import annotations

import sys
from pathlib import Path

# Ensure gf_core/ is on sys.path so bare sibling imports (`read_raw`,
# `run_memory`, `pipeline.*`) inside gf_core/ resolve.
_BACKEND_DIR = Path(__file__).resolve().parent
_GF_CORE_DIR = _BACKEND_DIR / "gf_core"
for _p in (_BACKEND_DIR, _GF_CORE_DIR):
    _s = str(_p)
    if _s not in sys.path:
        sys.path.insert(0, _s)

# Re-export path constants so run_orchestrator can read/mutate them via
# ``main_module.<PATH>``.
from pipeline.paths import *  # noqa: F401,F403,E402

OUTPUT_DIR.mkdir(exist_ok=True)  # noqa: F405
DEBUG_DIR.mkdir(exist_ok=True)   # noqa: F405

# Mutable globals read/written by run_orchestrator
_ACTIVE_RUN_NUMBER = None
_ACTIVE_RUN_FINALIZED = False
_RUN_CONTROL_CONTEXT = None

from run_memory import finalize_run_failure  # noqa: F401,E402


def run_pipeline(verbose: bool = True):
    """Thin wrapper — delegates to pipeline.runner (matches legacy main.py)."""
    from pipeline.runner import _run_pipeline_impl
    return _run_pipeline_impl(sys.modules[__name__], verbose)
