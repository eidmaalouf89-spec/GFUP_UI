import type { FicheData } from '../../api';
import { C, FONT_UI, FONT_NUM, Eyebrow, fmt, type T } from './shared';

interface MastheadProps {
  data: FicheData;
  t: T;
  onBack?: () => void;
}

export default function Masthead({ data, t, onBack }: MastheadProps) {
  const c = data.consultant;
  const h = data.header;
  return (
    <header style={{
      padding: "32px 0 40px",
      borderBottom: `1px solid ${C.line}`
    }}>
      {onBack && (
        <button onClick={onBack} style={{
          display:"inline-flex", alignItems:"center", gap: 6,
          padding:"6px 12px 6px 10px", borderRadius: 99,
          background: C.surf2, border: `1px solid ${C.line}`,
          color: C.text2, fontFamily: FONT_UI, fontSize: 12, fontWeight: 500,
          cursor:"pointer", marginBottom: 20,
          transition:"border-color 0.2s, color 0.2s"
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--line-2)"; e.currentTarget.style.color = C.text; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = C.line; e.currentTarget.style.color = C.text2; }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.5 2 L3.5 6 L7.5 10"/>
          </svg>
          Retour aux consultants
        </button>
      )}
      <div style={{
        display:"flex", justifyContent:"space-between",
        fontFamily: FONT_NUM, fontSize: 11, color: C.text3, letterSpacing:".08em"
      }}>
        <span>{t.project.toUpperCase()} — {t.section.toUpperCase()}</span>
        <span>W{String(h.week_num).padStart(2,"0")} · {h.data_date_str}</span>
      </div>

      <div style={{ display:"flex", alignItems:"flex-end", gap:48, marginTop: 36 }}>
        <div style={{ flex: 1 }}>
          <Eyebrow style={{ marginBottom: 12 }}>
            {t.fiche} · {String(c.id).padStart(2,"0")} / 14
          </Eyebrow>
          <h1 style={{
            fontFamily: FONT_UI, fontWeight: 600, color: C.text,
            fontSize: 72, letterSpacing: "-.035em", lineHeight: 1,
            margin: "6px 0 14px"
          }}>{c.display_name}</h1>
          <div style={{
            fontFamily: FONT_UI, fontWeight: 400, fontSize: 17, color: C.text2
          }}>
            {c.role} · {c.merge_key ? t.merged : t.gedOnly}
          </div>
        </div>

        <div style={{ textAlign: "right", minWidth: 240 }}>
          <Eyebrow>{t.total}</Eyebrow>
          <div style={{
            fontFamily: FONT_UI, fontWeight: 200, color: C.text,
            fontSize: 104, letterSpacing: "-.05em", lineHeight: .92,
            marginTop: 6,
            background: "linear-gradient(180deg, #FFFFFF 0%, #9A9AA0 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>{fmt(h.total)}</div>
        </div>
      </div>
    </header>
  );
}
