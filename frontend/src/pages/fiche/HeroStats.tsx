import type { FicheData } from '../../api';
import { C, FONT_UI, FONT_NUM, Eyebrow, Sparkline, TOK, type ToneSet, fmt, signed, pct, type T } from './shared';

interface ChipProps { label: string; n: number | null; tone: ToneSet; }
function Chip({ label, n, tone }: ChipProps) {
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap: 6,
      padding: "4px 10px", borderRadius: 99,
      background: tone.tint,
      color: tone.ink,
      fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 500,
      border: `1px solid ${tone.tint}`
    }}>
      <span style={{ display:"inline-block", width:6, height:6, borderRadius:99, background: tone.bar, verticalAlign:"middle" }}/>
      <span>{label}</span>
      {n != null && (
        <span style={{ fontFamily: FONT_NUM, color: tone.ink, opacity:.85 }}>{n}</span>
      )}
    </span>
  );
}

interface DeltaBadgeProps { value: number; suffix?: string; invert?: boolean; }
function DeltaBadge({ value, suffix, invert }: DeltaBadgeProps) {
  const good = invert ? value < 0 : value > 0;
  const neut = value === 0;
  const tone = neut ? TOK.HM : good ? TOK.VSO : TOK.REF;
  const arrow = neut ? "—" : value > 0 ? "↑" : "↓";
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap: 4,
      padding:"3px 9px", borderRadius: 99,
      background: tone.tint, color: tone.ink,
      fontFamily: FONT_NUM, fontSize: 11, fontWeight: 500
    }}>
      {arrow} {signed(value)}{suffix || ''}
    </span>
  );
}

interface HeroStatsProps { data: FicheData; t: T; }

export default function HeroStats({ data, t }: HeroStatsProps) {
  const h = data.header;
  const d = data.week_delta || {};
  const refusRate = pct(h.s3_count, h.answered);

  const last = (data.bloc1 || []).slice(-12);
  const sparkRendered = last.map(r => r.doc_ferme);
  const sparkOpen = last.map(r => r.open_ok + r.open_late);
  const sparkRefus = last.map(r => (r.doc_ferme ? Math.round((r.s3/r.doc_ferme)*1000)/10 : 0));

  const stats: Array<{
    eyebrow: string;
    value: string;
    chips: Array<{ label: string; n: number | null; tone: ToneSet }>;
    delta: number;
    deltaSuffix?: string;
    invertDelta?: boolean;
    spark: number[];
    tone: ToneSet;
  }> = [
    {
      eyebrow: t.rendered,
      value: fmt(h.answered),
      chips: [
        { label: h.s1, n: h.s1_count, tone: TOK.VSO },
        { label: h.s2, n: h.s2_count, tone: TOK.VAO },
        { label: h.s3, n: h.s3_count, tone: TOK.REF },
        { label: "HM", n: h.hm_count, tone: TOK.HM }
      ],
      delta: (d.s1||0)+(d.s2||0)+(d.s3||0)+(d.hm||0),
      spark: sparkRendered, tone: TOK.VSO
    },
    {
      eyebrow: t.pending,
      value: fmt(h.open_count),
      chips: [
        { label: t.onTime, n: h.open_ok, tone: TOK.OPEN },
        { label: t.late,   n: h.open_late, tone: TOK.REF }
      ],
      delta: d.open ?? 0, invertDelta: true,
      spark: sparkOpen, tone: TOK.OPEN
    },
    {
      eyebrow: t.refus,
      value: `${refusRate}%`,
      chips: [
        { label: `${h.s3_count}/${h.answered}`, n: null, tone: TOK.REF }
      ],
      delta: d.refus_rate_pct ?? 0, deltaSuffix: "pt", invertDelta: true,
      spark: sparkRefus, tone: TOK.REF
    }
  ];

  return (
    <section style={{
      display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap: 14,
      marginTop: 40
    }}>
      {stats.map((s, i) => (
        <div key={i} style={{
          position: "relative",
          background: `linear-gradient(180deg, ${C.surf2} 0%, ${C.surf} 100%)`,
          border: `1px solid ${C.line}`,
          borderRadius: 20,
          padding: "22px 22px 20px",
          overflow: "hidden"
        }}>
          <div style={{
            position:"absolute", top:-80, right:-80, width:180, height:180,
            background:`radial-gradient(circle, ${s.tone.tint} 0%, transparent 60%)`,
            pointerEvents:"none"
          }}/>

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <Eyebrow>{s.eyebrow}</Eyebrow>
            {s.delta !== 0 && s.delta != null ? (
              <DeltaBadge value={s.delta} suffix={s.deltaSuffix||""} invert={s.invertDelta}/>
            ) : <span style={{color:C.text3, fontFamily:FONT_NUM, fontSize:11}}>—</span>}
          </div>

          <div style={{
            fontFamily: FONT_UI, fontWeight: 300, color: C.text,
            fontSize: 72, letterSpacing: "-.035em", lineHeight: 1,
            margin: "14px 0 6px"
          }}>{s.value}</div>

          <Sparkline values={s.spark} color={s.tone.bar}/>

          <div style={{
            display:"flex", flexWrap:"wrap", gap: 6, marginTop: 14
          }}>
            {s.chips.map((c, j) => (
              <Chip key={j} label={c.label} n={c.n} tone={c.tone}/>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
