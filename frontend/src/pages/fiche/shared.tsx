import type { CSSProperties, ReactNode } from 'react';

export const L = {
  fr: {
    project: "P17&CO · Tranche 2", section: "Bilan Visa",
    week: "Semaine", total: "Documents soumis",
    rendered: "Avis rendus", pending: "En attente", refus: "Taux de refus",
    onTime: "dans les délais", late: "en retard",
    vs_lw: "vs sem. précédente", narrative: "Cette semaine",
    b1: "Activité mensuelle", b2: "Évolution cumulative", b3: "Performance par lot",
    month: "Mois", opened: "Ouverts", closed: "Fermés",
    ok: "ok", lateShort: "retard", noActivity: "aucune activité",
    lot: "Lot", tot: "Total",
    healthLots: "Santé par lot", pendingDonut: "en attente",
    critical: "Lots critiques — ouverts en retard",
    refRate: "Taux de refus — top 5",
    source: "Source",
    merged: "GED AxeoBIM + Rapports PDF", gedOnly: "GED AxeoBIM",
    fiche: "Fiche"
  },
  en: {
    project: "P17&CO · Phase 2", section: "Visa Report",
    week: "Week", total: "Submitted documents",
    rendered: "Responses issued", pending: "Pending", refus: "Rejection rate",
    onTime: "on time", late: "overdue",
    vs_lw: "vs prev. week", narrative: "This week",
    b1: "Monthly activity", b2: "Cumulative trend", b3: "Performance by lot",
    month: "Month", opened: "Opened", closed: "Closed",
    ok: "ok", lateShort: "late", noActivity: "no activity",
    lot: "Lot", tot: "Total",
    healthLots: "Lot health", pendingDonut: "pending",
    critical: "Critical lots — overdue",
    refRate: "Rejection rate — top 5",
    source: "Source",
    merged: "AxeoBIM DMS + PDF reports", gedOnly: "AxeoBIM DMS",
    fiche: "Report"
  }
};

export type Lang = keyof typeof L;
export type T = typeof L['fr'];

export const C = {
  bg:       "var(--bg)",
  surf:     "var(--bg-elev)",
  surf2:    "var(--bg-elev-2)",
  surf3:    "var(--bg-chip)",
  line:     "var(--line)",
  line2:    "var(--line-2)",
  text:     "var(--text)",
  text2:    "var(--text-2)",
  text3:    "var(--text-3)",
  accent:   "var(--accent)",
};

export interface ToneSet { ink: string; tint: string; bar: string; }

export const TOK: Record<string, ToneSet> = {
  VSO:{ ink:"var(--good)", tint:"var(--good-soft)",  bar:"#30D158" },
  FAV:{ ink:"var(--good)", tint:"var(--good-soft)",  bar:"#30D158" },
  VAO:{ ink:"var(--warn)", tint:"var(--warn-soft)",  bar:"#FFD60A" },
  SUS:{ ink:"var(--warn)", tint:"var(--warn-soft)",  bar:"#FFD60A" },
  REF:{ ink:"var(--bad)",  tint:"var(--bad-soft)",   bar:"#FF453A" },
  DEF:{ ink:"var(--bad)",  tint:"var(--bad-soft)",   bar:"#FF453A" },
  HM: { ink:"var(--neutral)", tint:"var(--neutral-soft)", bar:"#8E8E93" },
  OPEN:{ink:"var(--accent)", tint:"var(--accent-soft)",  bar:"#0A84FF" }
};

export const fmt = (n: number | null | undefined): string => (n ?? 0).toLocaleString("fr-FR").replace(/,/g, "\u202f");
export const pct = (n: number, d: number): number => (d ? Math.round((n / d) * 1000) / 10 : 0);
export const signed = (n: number): string => (n > 0 ? `+${n}` : `${n}`);

export const FONT_UI = "'SF Pro Display','SF Pro Text','Inter',-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif";
export const FONT_NUM = "'SF Mono','JetBrains Mono','Menlo',monospace";

interface DotProps { c: string; size?: number; }
export function Dot({ c, size = 8 }: DotProps) {
  return <span style={{
    display:"inline-block", width:size, height:size, borderRadius:99,
    background:c, verticalAlign:"middle"
  }}/>;
}

interface EyebrowProps { children: ReactNode; style?: CSSProperties; }
export function Eyebrow({ children, style }: EyebrowProps) {
  return <div style={{
    fontFamily: FONT_UI, fontSize: 11, fontWeight: 500,
    letterSpacing: ".08em", textTransform: "uppercase", color: C.text3,
    ...style
  }}>{children}</div>;
}

interface BlockHeadProps { num: string; title: string; right?: ReactNode; }
export function BlockHead({ num, title, right }: BlockHeadProps) {
  return (
    <div style={{
      display:"flex", alignItems:"baseline", justifyContent:"space-between",
      marginBottom: 24, paddingBottom: 16,
      borderBottom: `1px solid ${C.line}`
    }}>
      <div style={{ display:"flex", alignItems:"baseline", gap: 16 }}>
        <span style={{
          fontFamily: FONT_NUM, fontSize: 12, color: C.text3, letterSpacing:".04em"
        }}>{num}</span>
        <h2 style={{
          fontFamily: FONT_UI, fontSize: 28, fontWeight: 600, letterSpacing: "-.02em",
          color: C.text, margin: 0
        }}>{title}</h2>
      </div>
      {right}
    </div>
  );
}

interface SparklineProps { values: number[]; color?: string; height?: number; }
export function Sparkline({ values, color = C.accent, height = 32 }: SparklineProps) {
  if (!values || !values.length) return null;
  const max = Math.max(...values), min = Math.min(...values);
  const W = 240, H = height, pad = 2;
  const n = values.length;
  const xs = values.map((_, i) => pad + (i * (W - 2*pad)) / (n - 1 || 1));
  const ys = values.map(v => max === min ? H/2 :
    pad + (H - 2*pad) * (1 - (v - min) / (max - min)));
  const line = values.map((_, i) => `${i?"L":"M"}${xs[i].toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const area = `${line} L${xs[n-1]},${H} L${xs[0]},${H} Z`;
  const gid = "sg-" + Math.random().toString(36).slice(2,8);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width:"100%", height, display:"block" }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".32"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`}/>
      <path d={line} fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
      <circle cx={xs[n-1]} cy={ys[n-1]} r="2.6" fill={color}/>
    </svg>
  );
}

export const TH: CSSProperties = {
  fontFamily: FONT_UI, fontSize: 11, fontWeight: 600,
  letterSpacing: ".06em", textTransform: "uppercase", color: C.text3,
  padding: "12px 10px", textAlign: "right",
  borderBottom: `1px solid ${C.line2}`
};
export const TD: CSSProperties = {
  fontFamily: FONT_NUM, fontSize: 13,
  padding: "10px 10px", textAlign: "right",
  borderBottom: `1px solid ${C.line}`,
  color: C.text, fontVariantNumeric: "tabular-nums"
};
