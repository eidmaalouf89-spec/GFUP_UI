import type { ConsultantRow } from '../../api';
import { JANSA_FONTS } from '../../tokens';
import MiniSpark from './MiniSpark';

interface StatBlockProps {
  label: string;
  value: string | number;
  color?: string;
  spark?: number[];
}

function StatBlock({ label, value, color, spark }: StatBlockProps) {
  const F = JANSA_FONTS;
  return (
    <div style={{ textAlign:'right', minWidth: 80 }}>
      <div style={{ fontSize: 10, color:'var(--text-3)', letterSpacing:'.1em', textTransform:'uppercase' }}>{label}</div>
      <div style={{
        fontFamily: F.ui, fontSize: 26, fontWeight: 300, letterSpacing:'-.02em',
        color: color || 'var(--text)', marginTop: 4, lineHeight: 1,
      }}>{value}</div>
      {spark && <div style={{ width: 80, marginTop: 6, marginLeft:'auto' }}>
        <MiniSpark values={spark} color={color || 'var(--accent)'} width={80} height={20}/>
      </div>}
    </div>
  );
}

interface MoexCardProps {
  c: ConsultantRow;
  onOpen: (c: ConsultantRow) => void;
}

export default function MoexCard({ c, onOpen }: MoexCardProps) {
  const F = JANSA_FONTS;
  return (
    <div onClick={() => onOpen(c)} style={{
      cursor:'pointer',
      background:'linear-gradient(135deg, var(--bg-elev) 0%, var(--bg-elev-2) 100%)',
      border:'1px solid var(--line)',
      borderRadius: 20, padding: 28,
      display:'grid', gridTemplateColumns:'auto 1fr auto', gap: 28,
      alignItems:'center', position:'relative', overflow:'hidden',
      transition:'border-color 0.2s, transform 0.2s',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--line)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{
        position:'absolute', top:-120, right:-120, width: 320, height: 320,
        background:'radial-gradient(circle, rgba(10,132,255,0.18), transparent 60%)',
        pointerEvents:'none',
      }}/>

      <svg viewBox="0 0 120 120" width="120" height="120" style={{ flexShrink: 0 }}>
        <defs>
          <linearGradient id="moex-core" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0A84FF"/>
            <stop offset="50%" stopColor="#5E5CE6"/>
            <stop offset="100%" stopColor="#BF5AF2"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="50" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 3"/>
        <circle cx="60" cy="60" r="34" fill="none" stroke="var(--line)" strokeWidth="1"/>
        <circle cx="60" cy="60" r="22" fill="url(#moex-core)"/>
        {[0, 72, 144, 216, 288].map((deg, i) => {
          const rad = deg * Math.PI / 180;
          const r = i % 2 ? 50 : 34;
          const x = 60 + Math.cos(rad) * r, y = 60 + Math.sin(rad) * r;
          return <circle key={i} cx={x} cy={y} r="3.5" fill={i === 0 ? '#FF453A' : i === 1 ? '#FFD60A' : '#30D158'}/>;
        })}
        <text x="60" y="64" textAnchor="middle" fontFamily={F.ui} fontWeight="700" fontSize="11" fill="#fff" letterSpacing=".08em">MOEX</text>
      </svg>

      <div style={{ minWidth: 0 }}>
        <div style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 10 }}>
          <span style={{
            fontSize: 10, padding:'3px 9px', borderRadius: 99,
            background:'var(--accent-soft)', color:'var(--accent)',
            fontFamily: F.ui, fontWeight: 700, letterSpacing:'.12em',
          }}>CERCLE 1 · PILOTE</span>
          {c.badge && <span style={{
            fontSize: 10, padding:'3px 9px', borderRadius: 99,
            background:'var(--good-soft)', color:'var(--good)',
            fontFamily: F.ui, fontWeight: 700, letterSpacing:'.12em',
          }}>{c.badge.toUpperCase()}</span>}
        </div>
        <h3 style={{
          fontFamily: F.ui, fontSize: 28, fontWeight: 600,
          letterSpacing:'-.025em', color:'var(--text)', margin: '0 0 4px',
        }}>{c.name}</h3>
        <div style={{ fontSize: 13, color:'var(--text-2)' }}>{c.role}</div>
      </div>

      <div style={{ display:'flex', gap: 24, flexShrink: 0, alignItems:'flex-end' }}>
        <StatBlock label="Documents" value={c.total.toLocaleString('fr-FR').replace(/,/g,'\u202f')}/>
        <StatBlock label="Répondus" value={c.answered.toLocaleString('fr-FR').replace(/,/g,'\u202f')}/>
        <StatBlock label="En attente" value={c.pending} color="var(--bad)"/>
        <StatBlock label="Conformité" value={`${c.pass_rate}%`} color="var(--good)" spark={c.trend}/>
      </div>
    </div>
  );
}
