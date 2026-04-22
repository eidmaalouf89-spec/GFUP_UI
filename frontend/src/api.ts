const BASE = (import.meta.env.VITE_API_URL as string | undefined) || '/api';

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${path}`);
  return res.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Shared types
// ---------------------------------------------------------------------------

export interface HealthResponse {
  ok: boolean;
  version: string;
}

// ---------------------------------------------------------------------------
// GET /overview
// ---------------------------------------------------------------------------

export interface BestConsultant {
  name: string;
  slug: string;
  pass_rate: number;
  delta: number;
}

export interface BestContractor {
  code: string;
  name: string;
  pass_rate: number;
  delta: number;
}

export interface VisaFlow {
  submitted: number;
  answered: number;
  vso: number;
  vao: number;
  ref: number;
  hm: number;
  pending: number;
  on_time: number;
  late: number;
}

export interface WeeklyRow {
  label: string;
  opened: number;
  closed: number;
  refused: number;
}

export interface FocusConsultantRow {
  slug: string;
  name: string;
  p1: number;
  p2: number;
  p3: number;
  p4: number;
}

export interface Focus {
  focused: number;
  p1_overdue: number;
  p2_urgent: number;
  p3_soon: number;
  p4_ok: number;
  total_dernier: number;
  excluded: number;
  stale: number;
  resolved: number;
  by_consultant: FocusConsultantRow[];
}

export interface OverviewPayload {
  week_num: number;
  data_date_str: string;
  run_number: number;
  total_runs: number;
  total_docs: number;
  total_docs_delta: number;
  pending_blocking: number;
  pending_blocking_delta: number;
  refus_rate: number;
  refus_rate_delta: number;
  best_consultant: BestConsultant;
  best_contractor: BestContractor;
  visa_flow: VisaFlow;
  weekly: WeeklyRow[];
  focus: Focus;
}

// ---------------------------------------------------------------------------
// GET /consultants
// ---------------------------------------------------------------------------

export interface ConsultantRow {
  id: number;
  slug: string;
  name: string;
  role: string;
  group: 'MOEX' | 'Primary' | 'Secondary';
  total: number;
  answered: number;
  pending: number;
  pass_rate: number;
  trend: number[];
  badge: string | null;
}

// ---------------------------------------------------------------------------
// GET /consultants/{slug}/fiche
// ---------------------------------------------------------------------------

export interface FicheConsultant {
  id: number;
  slug: string;
  display_name: string;
  role: string;
  merge_key: string;
}

export interface FicheHeader {
  total: number;
  s1: 'VSO' | 'FAV';
  s2: 'VAO' | 'SUS';
  s3: 'REF' | 'DEF';
  s1_count: number;
  s2_count: number;
  s3_count: number;
  hm_count: number;
  open_count: number;
  open_ok: number;
  open_late: number;
  open_blocking: number;
  open_blocking_ok: number;
  open_blocking_late: number;
  open_non_blocking: number;
  answered: number;
  week_num: number;
  data_date_str: string;
}

export interface FicheWeekDelta {
  total: number;
  s1: number;
  s2: number;
  s3: number;
  hm: number;
  open: number;
  open_late: number;
  open_blocking_late: number;
  refus_rate_pct: number;
}

export interface Bloc1Row {
  label: string;
  nvx: number;
  doc_ferme: number;
  s1: number;
  s1_pct: number;
  s2: number;
  s2_pct: number;
  s3: number;
  s3_pct: number;
  hm: number;
  hm_pct: number;
  open_ok: number;
  open_late: number;
  open_blocking_ok: number;
  open_blocking_late: number;
  open_nb: number;
  is_current: boolean;
}

export interface Bloc2 {
  labels: string[];
  totals: number[];
  s1_series: number[];
  s2_series: number[];
  s3_series: number[];
  hm_series: number[];
  open_series: number[];
  open_blocking_series: number[];
  open_nb_series: number[];
  has_hm: boolean;
  s1: string;
  s2: string;
  s3: string;
}

export interface LotRow {
  name: string;
  contractor: string;
  total: number;
  VSO: number;
  VAO: number;
  REF: number;
  HM: number;
  open_ok: number;
  open_late: number;
  open_blocking_ok: number;
  open_blocking_late: number;
  open_nb: number;
}

export interface TotalRow {
  name: 'TOTAL';
  total: number;
  VSO: number;
  VAO: number;
  REF: number;
  HM: number;
  open_ok: number;
  open_late: number;
}

export interface CriticalLot {
  name: string;
  open_late: number;
}

export interface Bloc3 {
  s1: string;
  s2: string;
  s3: string;
  lots: LotRow[];
  total_row: TotalRow;
  donut_ok: number;
  donut_late: number;
  donut_nb: number;
  donut_total: number;
  critical_lots: CriticalLot[];
  refus_lots: [{ name: string }, number][];
}

export interface FicheData {
  consultant: FicheConsultant;
  is_sas_fiche: boolean;
  header: FicheHeader;
  week_delta: FicheWeekDelta;
  bloc1: Bloc1Row[];
  bloc2: Bloc2;
  bloc3: Bloc3;
}

// ---------------------------------------------------------------------------
// GET /runs
// ---------------------------------------------------------------------------

export interface Run {
  id: number;
  started_at: string;
  finished_at: string;
  status: 'success' | 'failed' | 'running';
  docs_processed: number;
  triggered_by: string;
}

// ---------------------------------------------------------------------------
// Fetch helpers
// ---------------------------------------------------------------------------

export const fetchOverview = () => get<OverviewPayload>('/overview');
export const fetchConsultants = () => get<ConsultantRow[]>('/consultants');
export const fetchFiche = (slug: string) => get<FicheData>(`/consultants/${slug}/fiche`);
export const fetchRuns = () => get<Run[]>('/runs');
