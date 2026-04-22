import type { Focus } from '../../api';
import { ovFonts } from './shared';

interface FocusRadialProps { f: Focus; }

export default function FocusRadial({ f }: FocusRadialProps) {
  const rings = [
    { key:'p1_overdue', label:'P1 · en retard',  value: f.p1_overdue, color:'#FF453A', r: 98 },
    { key:'p2_urgent',  label:'P2 · urgent ≤5j',  value: f.p2_urgent,  color:'#FF9F0A', r: 80 },
    { key:'p3_soon',    label:'P3 · bientôt ≤15j',value: f.p3_soon,    color:'#FFD60A', r: 62 },
    { key:'p4_ok',      label:'P4 · ok',          value: f.p4_ok,      color:'#30D158', r: 44 },
  ];
  const total = rings.reduce((s, r) => s + r.value, 0);
  const maxValue = Math.max(...rings.map(r => r.value));

  return (
    <div style={{ display:'flex', gap: 28, alignItems:'center' }}>
      <svg viewBox="0 0 240 240" style={{ width: 240, height: 240, flexShrink: 0 }}>
        {rings.map((ring) => {
          const pct = ring.value / maxValue;
          const circumference = 2 * Math.PI * ring.r;
          return (
            <g key={ring.key} style={{ transformOrigin:'120px 120px', transform: 'rotate(-90deg)' }}>
              <circle cx="120" cy="120" r={ring.r} fill="none"
                stroke="var(--bg-chip)" strokeWidth="9"/>
              <circle cx="120" cy="120" r={ring.r} fill="none"
                stroke={ring.color} strokeWidth="9" strokeLinecap="round"
                strokeDasharray={`${pct * circumference} ${circumference}`}
                style={{
                  transition:'stroke-dasharray 1s cubic-bezier(.4,0,.2,1)',
                  filter:`drop-shadow(0 0 6px ${ring.color}66)`,
                }}/>
            </g>
          );
        })}
        <text x="120" y="118" textAnchor="middle" dominantBaseline="central"
          fontFamily={ovFonts.ui} fontWeight="200" fontSize="42"
          letterSpacing="-0.03em" fill="var(--text)">{f.focused}</text>
        <text x="120" y="142" textAnchor="middle"
          fontFamily={ovFonts.ui} fontSize="10" fontWeight="600"
          letterSpacing=".12em" fill="var(--text-3)">ACTIONS</text>
      </svg>

      <div style={{ display:'flex', flexDirection:'column', gap: 10, flex: 1 }}>
        {rings.map(ring => {
          const pct = total ? Math.round((ring.value / total) * 100) : 0;
          return (
            <div key={ring.key} style={{ display:'flex', alignItems:'center', gap: 10 }}>
              <span style={{ width: 10, height: 10, borderRadius: 99, background: ring.color, flexShrink: 0, boxShadow:`0 0 6px ${ring.color}aa` }}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, color:'var(--text)', fontWeight: 500 }}>{ring.label}</div>
                <div style={{ height: 3, marginTop: 4, borderRadius: 99, background:'var(--bg-chip)' }}>
                  <div style={{ width:`${pct}%`, height:'100%', background: ring.color, borderRadius: 99 }}/>
                </div>
              </div>
              <div style={{ fontFamily: ovFonts.num, fontSize: 13, fontWeight: 600, color: ring.color, fontVariantNumeric:'tabular-nums', minWidth: 28, textAlign:'right' }}>{ring.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
