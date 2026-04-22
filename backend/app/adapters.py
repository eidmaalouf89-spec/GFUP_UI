"""
adapters.py — transform gf_core return shapes into the JSON contracts declared
in `handoff/spec/data-contracts.md` (mirrored in `app/models.py`).

The gf_core functions return dicts/lists shaped for the legacy pywebview UI.
The React frontend expects slightly different shapes (extra keys like
`has_hm`, `contractor`, `name="TOTAL"`, slugs, groups, trends). This module
is the single place those translations happen, so api.py stays thin.
"""
from __future__ import annotations

import re
import unicodedata
from datetime import date, datetime
from typing import Any, Iterable


# ─────────────────────────────────────────────────────────────
# Helpers
# ─────────────────────────────────────────────────────────────

def _slugify(s: str) -> str:
    if not s:
        return "unknown"
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"[^A-Za-z0-9]+", "-", s).strip("-").lower()
    return s or "unknown"


def _fmt_date_fr(d) -> str:
    if isinstance(d, (date, datetime)):
        return d.strftime("%d/%m/%Y")
    return str(d) if d else ""


def _week_num(d) -> int:
    if isinstance(d, (date, datetime)):
        return d.isocalendar()[1]
    return 0


def _classify_group(name: str) -> str:
    """Bucket a consultant name into MOEX / Primary / Secondary."""
    n = (name or "").upper()
    if "MOEX" in n:
        return "MOEX"
    primary_markers = ("BET ", "BUREAU", "ARCHITECTE", "CONTRACTOR", "STRUCTURE", "CVC", "ELEC")
    if any(m in n for m in primary_markers):
        return "Primary"
    return "Secondary"


def _safe_pct(num: float, den: float) -> float:
    return round((num / den) * 100, 1) if den else 0.0


# ─────────────────────────────────────────────────────────────
# /api/overview
# ─────────────────────────────────────────────────────────────

def build_overview(kpis: dict, weekly_ts: list[dict], consultants: list[dict],
                   total_runs: int, data_date) -> dict:
    by_visa = kpis.get("by_visa_global", {}) or {}
    by_visa_pct = kpis.get("by_visa_global_pct", {}) or {}

    total_docs = int(kpis.get("total_docs_current", 0))
    vso = int(by_visa.get("VSO", 0))
    vao = int(by_visa.get("VAO", 0))
    ref = int(by_visa.get("REF", 0))
    hm = int(by_visa.get("HM", 0))
    open_count = int(by_visa.get("Open", 0))
    answered = vso + vao + ref + hm

    # Totals across consultants for on_time / late split
    open_late = sum(int(c.get("open_blocking", 0)) for c in consultants)  # rough proxy
    on_time = max(0, open_count - open_late)
    late = open_count - on_time

    # Best consultant by response_rate (min volume cutoff)
    eligible = [c for c in consultants if c.get("docs_answered", 0) >= 10]
    best = max(eligible, key=lambda c: c.get("response_rate", 0), default=None)
    if best:
        best_consultant = {
            "name": best["name"],
            "slug": _slugify(best["name"]),
            "pass_rate": round(best.get("response_rate", 0) * 100, 1),
            "delta": 0.0,
        }
    else:
        best_consultant = {"name": "—", "slug": "none", "pass_rate": 0.0, "delta": 0.0}

    # best_contractor: no contractor-level KPI available yet, stub
    best_contractor = {
        "code": "—", "name": "—",
        "pass_rate": 0.0, "delta": 0.0,
    }

    weekly = [
        {
            "label": str(row.get("month", "")).replace("2026-", "26-"),
            "opened": int(row.get("total", 0)),
            "closed": int(row.get("vso", 0)) + int(row.get("vao", 0)) + int(row.get("ref", 0)),
            "refused": int(row.get("ref", 0)) + int(row.get("sas_ref", 0)),
        }
        for row in weekly_ts[-8:]
    ]

    # Focus: engine not wired yet — return an empty skeleton
    focus = {
        "focused": 0, "p1_overdue": 0, "p2_urgent": 0, "p3_soon": 0, "p4_ok": 0,
        "total_dernier": 0, "excluded": 0, "stale": 0, "resolved": 0,
        "by_consultant": [],
    }

    return {
        "week_num": _week_num(data_date),
        "data_date_str": _fmt_date_fr(data_date),
        "run_number": int(kpis.get("run_number", 0)),
        "total_runs": int(total_runs),
        "total_docs": total_docs,
        "total_docs_delta": 0,
        "pending_blocking": int(kpis.get("docs_pending_sas", 0)),
        "pending_blocking_delta": 0,
        "refus_rate": round(float(by_visa_pct.get("REF", 0)) * 100, 2),
        "refus_rate_delta": 0.0,
        "best_consultant": best_consultant,
        "best_contractor": best_contractor,
        "visa_flow": {
            "submitted": total_docs,
            "answered": answered,
            "vso": vso, "vao": vao, "ref": ref, "hm": hm,
            "pending": open_count, "on_time": on_time, "late": late,
        },
        "weekly": weekly,
        "focus": focus,
    }


# ─────────────────────────────────────────────────────────────
# /api/consultants
# ─────────────────────────────────────────────────────────────

def build_consultant_rows(summary: list[dict]) -> list[dict]:
    rows: list[dict] = []
    for i, c in enumerate(summary, start=1):
        name = c.get("name", "")
        total = int(c.get("docs_called", 0))
        answered = int(c.get("docs_answered", 0))
        vso = int(c.get("vso", 0))
        pass_rate = _safe_pct(vso, answered)
        rows.append({
            "id": i,
            "slug": _slugify(name),
            "name": name,
            "role": name,
            "group": _classify_group(name),
            "total": total,
            "answered": answered,
            "pending": int(c.get("open", 0)),
            "pass_rate": pass_rate,
            "trend": [pass_rate] * 8,  # no historical series yet
            "badge": None,
        })
    return rows


# ─────────────────────────────────────────────────────────────
# /api/consultants/{slug}/fiche
# ─────────────────────────────────────────────────────────────

def _pick_consultant_for_slug(summary: list[dict], slug: str) -> dict | None:
    for c in summary:
        if _slugify(c.get("name", "")) == slug:
            return c
    return None


def _f(v, default=0.0) -> float:
    try:
        if v is None:
            return float(default)
        return float(v)
    except (TypeError, ValueError):
        return float(default)


def _i(v, default=0) -> int:
    try:
        if v is None:
            return int(default)
        return int(v)
    except (TypeError, ValueError):
        return int(default)


def _normalize_bloc1_row(r: dict) -> dict:
    return {
        "label":             str(r.get("label", "")),
        "nvx":               _i(r.get("nvx")),
        "doc_ferme":         _i(r.get("doc_ferme")),
        "s1":                _i(r.get("s1")),
        "s1_pct":            _f(r.get("s1_pct")),
        "s2":                _i(r.get("s2")),
        "s2_pct":            _f(r.get("s2_pct")),
        "s3":                _i(r.get("s3")),
        "s3_pct":            _f(r.get("s3_pct")),
        "hm":                _i(r.get("hm")),
        "hm_pct":            _f(r.get("hm_pct")),
        "open_ok":           _i(r.get("open_ok")),
        "open_late":         _i(r.get("open_late")),
        "open_blocking_ok":  _i(r.get("open_blocking_ok")),
        "open_blocking_late":_i(r.get("open_blocking_late")),
        "open_nb":           _i(r.get("open_nb")),
        "is_current":        bool(r.get("is_current", False)),
    }


def build_fiche(fiche: dict, slug: str) -> dict:
    c_raw = fiche.get("consultant", {}) or {}
    header = fiche.get("header", {}) or {}
    bloc2_raw = fiche.get("bloc2", {}) or {}
    bloc3_raw = fiche.get("bloc3", {}) or {}

    consultant = {
        "id": int(c_raw.get("id", 1)),
        "slug": c_raw.get("slug") or slug,
        "display_name": c_raw.get("display_name") or c_raw.get("name") or "—",
        "role": c_raw.get("role") or "",
        "merge_key": c_raw.get("merge_key") or "",
    }

    # bloc2 needs has_hm + s1/s2/s3 string labels; also coerce series to ints
    def _int_series(key: str) -> list[int]:
        return [_i(x) for x in (bloc2_raw.get(key) or [])]

    hm_series = _int_series("hm_series")
    bloc2 = {
        "labels":               [str(x) for x in (bloc2_raw.get("labels") or [])],
        "totals":               _int_series("totals"),
        "s1_series":            _int_series("s1_series"),
        "s2_series":            _int_series("s2_series"),
        "s3_series":            _int_series("s3_series"),
        "hm_series":            hm_series,
        "open_series":          _int_series("open_series"),
        "open_blocking_series": _int_series("open_blocking_series"),
        "open_nb_series":       _int_series("open_nb_series"),
        "has_hm": any(x > 0 for x in hm_series) or _i(header.get("hm_count")) > 0,
        "s1": header.get("s1", "VSO"),
        "s2": header.get("s2", "VAO"),
        "s3": header.get("s3", "REF"),
    }

    # bloc3 lots need a `contractor` field; total_row needs `name`
    lots = [
        {
            "name": lot.get("name", ""),
            "contractor": lot.get("contractor") or "—",
            "total": int(lot.get("total", 0)),
            "VSO": int(lot.get("VSO", 0)),
            "VAO": int(lot.get("VAO", 0)),
            "REF": int(lot.get("REF", 0)),
            "HM": int(lot.get("HM", 0)),
            "open_ok": int(lot.get("open_ok", 0)),
            "open_late": int(lot.get("open_late", 0)),
            "open_blocking_ok": int(lot.get("open_blocking_ok", 0)),
            "open_blocking_late": int(lot.get("open_blocking_late", 0)),
            "open_nb": int(lot.get("open_nb", 0)),
        }
        for lot in (bloc3_raw.get("lots") or [])
    ]

    tr_raw = bloc3_raw.get("total_row", {}) or {}
    total_row = {
        "name": "TOTAL",
        "total": int(tr_raw.get("total", 0)),
        "VSO": int(tr_raw.get("VSO", 0)),
        "VAO": int(tr_raw.get("VAO", 0)),
        "REF": int(tr_raw.get("REF", 0)),
        "HM": int(tr_raw.get("HM", 0)),
        "open_ok": int(tr_raw.get("open_ok", 0)),
        "open_late": int(tr_raw.get("open_late", 0)),
    }

    bloc3 = {
        "s1": bloc3_raw.get("s1") or header.get("s1", "VSO"),
        "s2": bloc3_raw.get("s2") or header.get("s2", "VAO"),
        "s3": bloc3_raw.get("s3") or header.get("s3", "REF"),
        "lots": lots,
        "total_row": total_row,
        "donut_ok": int(bloc3_raw.get("donut_ok", 0)),
        "donut_late": int(bloc3_raw.get("donut_late", 0)),
        "donut_nb": int(bloc3_raw.get("donut_nb", 0)),
        "donut_total": int(bloc3_raw.get("donut_total", 0)),
        "critical_lots": [
            {"name": str(x.get("name", "")), "open_late": int(x.get("open_late", 0))}
            for x in (bloc3_raw.get("critical_lots") or [])
        ],
        "refus_lots": bloc3_raw.get("refus_lots") or [],
    }

    # week_delta — ensure open_blocking_late is present (some paths omit it)
    wd_raw = fiche.get("week_delta", {}) or {}
    week_delta = {
        "total": int(wd_raw.get("total", 0)),
        "s1": int(wd_raw.get("s1", 0)),
        "s2": int(wd_raw.get("s2", 0)),
        "s3": int(wd_raw.get("s3", 0)),
        "hm": int(wd_raw.get("hm", 0)),
        "open": int(wd_raw.get("open", 0)),
        "open_late": int(wd_raw.get("open_late", 0)),
        "open_blocking_late": int(wd_raw.get("open_blocking_late", 0)),
        "refus_rate_pct": float(wd_raw.get("refus_rate_pct", 0.0)),
    }

    return {
        "consultant": consultant,
        "is_sas_fiche": bool(fiche.get("is_sas_fiche", False)),
        "header": header,
        "week_delta": week_delta,
        "bloc1": [_normalize_bloc1_row(r) for r in (fiche.get("bloc1") or [])],
        "bloc2": bloc2,
        "bloc3": bloc3,
    }


# ─────────────────────────────────────────────────────────────
# /api/runs
# ─────────────────────────────────────────────────────────────

_STATUS_MAP = {
    "COMPLETED": "success",
    "SUCCESS":   "success",
    "FAILED":    "failed",
    "ERROR":     "failed",
    "RUNNING":   "running",
    "PENDING":   "running",
}


def build_runs(raw: Iterable[dict]) -> list[dict]:
    out: list[dict] = []
    for r in raw:
        status = _STATUS_MAP.get(str(r.get("status", "")).upper(), "running")
        out.append({
            "id": int(r.get("run_number", 0)),
            "started_at": str(r.get("created_at") or ""),
            "finished_at": str(r.get("completed_at") or ""),
            "status": status,
            "docs_processed": 0,  # not tracked per-run in run_memory yet
            "triggered_by": str(r.get("run_type") or "schedule").lower(),
        })
    return out


__all__ = [
    "build_overview", "build_consultant_rows", "build_fiche", "build_runs",
    "_slugify", "_pick_consultant_for_slug",
]
