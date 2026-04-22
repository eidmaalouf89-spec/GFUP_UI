from __future__ import annotations
from typing import Literal, Optional
from pydantic import BaseModel


# ---------------------------------------------------------------------------
# Shared
# ---------------------------------------------------------------------------

class HealthResponse(BaseModel):
    ok: bool
    version: str


# ---------------------------------------------------------------------------
# GET /api/overview
# ---------------------------------------------------------------------------

class BestConsultant(BaseModel):
    name: str
    slug: str
    pass_rate: float
    delta: float


class BestContractor(BaseModel):
    code: str
    name: str
    pass_rate: float
    delta: float


class VisaFlow(BaseModel):
    submitted: int
    answered: int
    vso: int
    vao: int
    ref: int
    hm: int
    pending: int
    on_time: int
    late: int


class WeeklyRow(BaseModel):
    label: str
    opened: int
    closed: int
    refused: int


class FocusConsultantRow(BaseModel):
    slug: str
    name: str
    p1: int
    p2: int
    p3: int
    p4: int


class Focus(BaseModel):
    focused: int
    p1_overdue: int
    p2_urgent: int
    p3_soon: int
    p4_ok: int
    total_dernier: int
    excluded: int
    stale: int
    resolved: int
    by_consultant: list[FocusConsultantRow]


class OverviewPayload(BaseModel):
    week_num: int
    data_date_str: str
    run_number: int
    total_runs: int
    total_docs: int
    total_docs_delta: int
    pending_blocking: int
    pending_blocking_delta: int
    refus_rate: float
    refus_rate_delta: float
    best_consultant: BestConsultant
    best_contractor: BestContractor
    visa_flow: VisaFlow
    weekly: list[WeeklyRow]
    focus: Focus


# ---------------------------------------------------------------------------
# GET /api/consultants
# ---------------------------------------------------------------------------

class ConsultantRow(BaseModel):
    id: int
    slug: str
    name: str
    role: str
    group: Literal["MOEX", "Primary", "Secondary"]
    total: int
    answered: int
    pending: int
    pass_rate: float
    trend: list[float]
    badge: Optional[str]


# ---------------------------------------------------------------------------
# GET /api/consultants/{slug}/fiche
# ---------------------------------------------------------------------------

class FicheConsultant(BaseModel):
    id: int
    slug: str
    display_name: str
    role: str
    merge_key: str


class FicheHeader(BaseModel):
    total: int
    s1: Literal["VSO", "FAV"]
    s2: Literal["VAO", "SUS"]
    s3: Literal["REF", "DEF"]
    s1_count: int
    s2_count: int
    s3_count: int
    hm_count: int
    open_count: int
    open_ok: int
    open_late: int
    open_blocking: int
    open_blocking_ok: int
    open_blocking_late: int
    open_non_blocking: int
    answered: int
    week_num: int
    data_date_str: str


class FicheWeekDelta(BaseModel):
    total: int
    s1: int
    s2: int
    s3: int
    hm: int
    open: int
    open_late: int
    open_blocking_late: int
    refus_rate_pct: float


class Bloc1Row(BaseModel):
    label: str
    nvx: int
    doc_ferme: int
    s1: int
    s1_pct: float
    s2: int
    s2_pct: float
    s3: int
    s3_pct: float
    hm: int
    hm_pct: float
    open_ok: int
    open_late: int
    open_blocking_ok: int
    open_blocking_late: int
    open_nb: int
    is_current: bool


class Bloc2(BaseModel):
    labels: list[str]
    totals: list[int]
    s1_series: list[int]
    s2_series: list[int]
    s3_series: list[int]
    hm_series: list[int]
    open_series: list[int]
    open_blocking_series: list[int]
    open_nb_series: list[int]
    has_hm: bool
    s1: str
    s2: str
    s3: str


class LotRow(BaseModel):
    name: str
    contractor: str
    total: int
    VSO: int
    VAO: int
    REF: int
    HM: int
    open_ok: int
    open_late: int
    open_blocking_ok: int
    open_blocking_late: int
    open_nb: int


class TotalRow(BaseModel):
    name: Literal["TOTAL"]
    total: int
    VSO: int
    VAO: int
    REF: int
    HM: int
    open_ok: int
    open_late: int


class CriticalLot(BaseModel):
    name: str
    open_late: int


class Bloc3(BaseModel):
    s1: str
    s2: str
    s3: str
    lots: list[LotRow]
    total_row: TotalRow
    donut_ok: int
    donut_late: int
    donut_nb: int
    donut_total: int
    critical_lots: list[CriticalLot]
    refus_lots: list[list]  # [{name: str}, pct: float]


class FicheData(BaseModel):
    consultant: FicheConsultant
    is_sas_fiche: bool
    header: FicheHeader
    week_delta: FicheWeekDelta
    bloc1: list[Bloc1Row]
    bloc2: Bloc2
    bloc3: Bloc3


# ---------------------------------------------------------------------------
# GET /api/runs
# ---------------------------------------------------------------------------

class Run(BaseModel):
    id: int
    started_at: str
    finished_at: str
    status: Literal["success", "failed", "running"]
    docs_processed: int
    triggered_by: str
