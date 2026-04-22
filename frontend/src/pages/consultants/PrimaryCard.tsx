import type { ConsultantRow } from '../../api';
import { JANSA_FONTS } from '../../tokens';
import MiniSpark from './MiniSpark';

interface PrimaryCardProps {
  c: ConsultantRow;
  onOpen: (c: ConsultantRow) => void;
}

export default function PrimaryCard({ c, onOpen }: PrimaryCardProps) {
  const F = JANSA_FONTS;
  const initials = c.name.split(/[·—\s]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const tone = c.pass_rate >= 90 ? 'var(--good)' : c.pass_rate >= 85 ? 'var(--accent)' : 'var(--warn)';

  return (
    <div onClick={() => onOpen(c)} style={{
      cursor:'pointer', background:'var(--bg-elev)',
      border:'1px solid var(--line)', borderRadius: 16,
      padding: 20, display:'flex', flexDirection:'column', gap: 12,
      position:'relative', overflow:'hidden',
      transition:'border-color 0.2s, transform 0.2s',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--line-2)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--line)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ display:'flex', alignItems:'center', gap: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 10,
          background: `linear-gradient(135deg, ${tone}, ${tone}99)`,
          display:'flex', alignItems:'center', justifyContent:'center',
          color:'#fff', fontSize: 14, fontWeight: 700, letterSpacing:'-.02em',
          boxShadow: `0 6px 16px -6px ${tone}80`,
          flexShrink: 0,
        }}>{initials}</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, color:'var(--text)', letterSpacing:'-.01em', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
            {c.name}
          </div>
          <div style={{ fontSize: 11, color:'var(--text-3)', marginTop: 2 }}>{c.role}</div>
        </div>
      </div>

      <div style={{ height: 40, marginTop: 4 }}>
        <MiniSpark values={c.trend} color={tone} width={220} height={40}/>
      </div>

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', paddingTop: 10, borderTop:'1px solid var(--line)' }}>
        <div>
          <div style={{ fontFamily: F.ui, fontSize: 22, fontWeight: 300, letterSpacing:'-.02em', color:'var(--text)' }}>{c.pass_rate}<span style={{ fontSize: 13, color:'var(--text-2)' }}>%</span></div>
          <div style={{ fontSize: 10, color:'var(--text-3)', letterSpacing:'.1em', textTransform:'uppercase' }}>Conformité</div>
        </div>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontFamily: F.ui, fontSize: 18, fontWeight: 500, color:'var(--text)' }}>{c.total.toLocaleString('fr-FR').replace(/,/g,'\u202f')}</div>
          <div style={{ fontSize: 10, color:'var(--text-3)', letterSpacing:'.1em', textTransform:'uppercase' }}>Docs</div>
        </div>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontFamily: F.ui, fontSize: 18, fontWeight: 500, color: c.pending > 100 ? 'var(--bad)' : 'var(--text)' }}>{c.pending}</div>
          <div style={{ fontSize: 10, color:'var(--text-3)', letterSpacing:'.1em', textTransform:'uppercase' }}>Attente</div>
        </div>
      </div>
    </div>
  );
}
