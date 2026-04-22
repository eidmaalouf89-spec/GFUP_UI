import type { ConsultantRow } from '../../api';
import { JANSA_FONTS } from '../../tokens';

interface SecondaryChipProps {
  c: ConsultantRow;
  onOpen: (c: ConsultantRow) => void;
}

export default function SecondaryChip({ c, onOpen }: SecondaryChipProps) {
  const F = JANSA_FONTS;
  const initials = c.name.split(/[·—\s]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const tone = c.pass_rate >= 92 ? 'var(--good)' : 'var(--accent)';

  return (
    <div onClick={() => onOpen(c)} style={{
      cursor:'pointer', background:'var(--bg-elev)',
      border:'1px solid var(--line)', borderRadius: 12,
      padding:'12px 14px', display:'flex', alignItems:'center', gap: 12,
      transition:'border-color 0.2s, transform 0.15s, background 0.2s',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = tone; e.currentTarget.style.background = 'var(--bg-elev-2)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--line)'; e.currentTarget.style.background = 'var(--bg-elev)'; }}
    >
      <div style={{
        width: 32, height: 32, borderRadius: 8,
        background: `linear-gradient(135deg, ${tone}, ${tone}99)`,
        color:'#fff', fontSize: 11, fontWeight: 700, letterSpacing:'-.02em',
        display:'flex', alignItems:'center', justifyContent:'center',
        flexShrink: 0,
      }}>{initials}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color:'var(--text)', letterSpacing:'-.005em', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
          {c.name}
        </div>
        <div style={{ fontSize: 10.5, color:'var(--text-3)', marginTop: 2, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{c.role}</div>
      </div>
      <div style={{ textAlign:'right', flexShrink: 0 }}>
        <div style={{ fontFamily: F.ui, fontSize: 15, fontWeight: 600, color: tone, letterSpacing:'-.01em' }}>{c.pass_rate}%</div>
        <div style={{ fontFamily: F.num, fontSize: 10, color:'var(--text-3)', fontVariantNumeric:'tabular-nums' }}>{c.total}</div>
      </div>
    </div>
  );
}
