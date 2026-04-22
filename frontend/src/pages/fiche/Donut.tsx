import type { Bloc3 } from '../../api';
import { C, FONT_UI, FONT_NUM, Eyebrow, Dot, TOK, type T } from './shared';

interface DonutProps { b3: Bloc3; t: T; }

export default function Donut({ b3, t }: DonutProps) {
  const total = b3.donut_total;
  const r = 54, K = 2 * Math.PI * r;
  const lateDash = total ? (b3.donut_late / total) * K : 0;
  const okDash   = total ? (b3.donut_ok   / total) * K : 0;

  return (
    <div style={{
      padding: 20, background: C.surf,
      border: `1px solid ${C.line}`, borderRadius: 16
    }}>
      <Eyebrow style={{ marginBottom: 14 }}>{t.pending}</Eyebrow>

      <div style={{ display:"flex", alignItems:"center", gap:18 }}>
        <svg viewBox="0 0 160 160" style={{ width:128, flexShrink:0 }}>
          <circle cx="80" cy="80" r={r} fill="none" stroke={C.surf3} strokeWidth="12"/>
          {b3.donut_late > 0 && (
            <circle cx="80" cy="80" r={r} fill="none"
                    stroke={TOK.REF.bar} strokeWidth="12" strokeLinecap="round"
                    strokeDasharray={`${lateDash} ${K}`}
                    transform="rotate(-90 80 80)"/>
          )}
          {b3.donut_ok > 0 && (
            <circle cx="80" cy="80" r={r} fill="none"
                    stroke={TOK.OPEN.bar} strokeWidth="12" strokeLinecap="round"
                    strokeDasharray={`${okDash} ${K}`}
                    strokeDashoffset={-lateDash}
                    transform="rotate(-90 80 80)"/>
          )}
          <text x="80" y="80" textAnchor="middle" dominantBaseline="central"
                fontFamily={FONT_UI} fontWeight="300" fontSize="34"
                letterSpacing="-0.02em" fill={C.text}>{total}</text>
          <text x="80" y="102" textAnchor="middle"
                fontFamily={FONT_UI} fontSize="9" fontWeight="500"
                letterSpacing=".1em" fill={C.text3}>{t.pendingDonut.toUpperCase()}</text>
        </svg>

        <div style={{ fontFamily: FONT_UI, fontSize:12, lineHeight:1.9 }}>
          <div style={{ color: TOK.OPEN.ink, display:"flex", gap:8, alignItems:"center" }}>
            <Dot c={TOK.OPEN.bar}/>
            <span style={{fontFamily:FONT_NUM}}>{b3.donut_ok}</span>
            <span style={{color:C.text2}}>{t.onTime}</span>
          </div>
          <div style={{ color: TOK.REF.ink, display:"flex", gap:8, alignItems:"center" }}>
            <Dot c={TOK.REF.bar}/>
            <span style={{fontFamily:FONT_NUM}}>{b3.donut_late}</span>
            <span style={{color:C.text2}}>{t.late}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
