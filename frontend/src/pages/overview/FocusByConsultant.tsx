import type { FocusConsultantRow } from '../../api';
import { ovFonts } from './shared';

interface FocusByConsultantProps {
  items: FocusConsultantRow[];
  onNavigate: (id: string) => void;
}

export default function FocusByConsultant({ items, onNavigate }: FocusByConsultantProps) {
  const max = Math.max(...items.map(c => c.p1 + c.p2 + c.p3 + c.p4));
  return (
    <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
      {items.map((c) => {
        const total = c.p1 + c.p2 + c.p3 + c.p4;
        return (
          <button key={c.slug}
            onClick={() => onNavigate('Consultants')}
            style={{
              display:'grid', gridTemplateColumns:'150px 1fr 36px', alignItems:'center', gap: 10,
              padding: '6px 8px', borderRadius: 8, border:'1px solid transparent',
              background:'transparent', cursor:'pointer', fontFamily:'inherit', textAlign:'left',
              transition:'background 0.15s, border-color 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-elev-2)'; e.currentTarget.style.borderColor = 'var(--line)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; }}
          >
            <span style={{ fontSize: 11.5, color:'var(--text-2)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{c.name}</span>
            <div style={{ display:'flex', height: 14, borderRadius: 4, overflow:'hidden', background:'var(--bg-chip)' }}>
              {[{ v:c.p1, c:'#FF453A' },{ v:c.p2, c:'#FF9F0A' },{ v:c.p3, c:'#FFD60A' },{ v:c.p4, c:'#30D158' }].map((s, k) => (
                <div key={k} style={{
                  width: `${(s.v / max) * 100}%`, height:'100%', background: s.c,
                  transition:'width 0.6s cubic-bezier(.4,0,.2,1)',
                }}/>
              ))}
            </div>
            <span style={{ fontFamily: ovFonts.num, fontSize: 12, fontWeight: 600, color:'var(--text)', textAlign:'right', fontVariantNumeric:'tabular-nums' }}>{total}</span>
          </button>
        );
      })}
    </div>
  );
}
