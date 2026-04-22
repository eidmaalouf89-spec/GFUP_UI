import { OvCard, OvEyebrow, OvDelta, ovFonts } from './shared';

interface BestPerformerCardProps {
  eyebrow: string;
  name: string;
  value: number;
  delta: number;
  medal: string;
  accent: string;
  onClick?: () => void;
}

export default function BestPerformerCard({ eyebrow, name, value, delta, accent, onClick }: BestPerformerCardProps) {
  const initials = name.split(/[\s—·]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <OvCard
      onClick={onClick}
      style={{ cursor:'pointer', transition:'transform 0.2s, border-color 0.2s' }}
    >
      <div style={{
        position:'absolute', top: -80, right: -80, width: 200, height: 200,
        background: `radial-gradient(circle, ${accent}33, transparent 60%)`,
        pointerEvents:'none',
      }}/>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
        <OvEyebrow>{eyebrow}</OvEyebrow>
        {delta != null && <OvDelta value={delta} suffix="pt"/>}
      </div>

      <div style={{ display:'flex', alignItems:'center', gap: 14, marginTop: 14 }}>
        <div style={{ position:'relative', flexShrink: 0 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14,
            background: `linear-gradient(135deg, ${accent}, ${accent}aa)`,
            display:'flex', alignItems:'center', justifyContent:'center',
            color:'#fff', fontWeight: 700, fontSize: 18, letterSpacing:'-.02em',
            boxShadow: `0 8px 24px -8px ${accent}88`,
          }}>{initials}</div>
          <svg width="18" height="14" viewBox="0 0 18 14" style={{
            position:'absolute', top: -8, left: -4,
            filter: `drop-shadow(0 2px 4px ${accent}80)`,
          }}>
            <path d="M1 12 L3 4 L6 8 L9 2 L12 8 L15 4 L17 12 Z" fill={accent} stroke={accent} strokeWidth="0.5" strokeLinejoin="round"/>
            <circle cx="3" cy="4" r="1.2" fill="#fff"/>
            <circle cx="9" cy="2" r="1.2" fill="#fff"/>
            <circle cx="15" cy="4" r="1.2" fill="#fff"/>
          </svg>
        </div>

        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{
            fontSize: 14.5, fontWeight: 600, color:'var(--text)', letterSpacing:'-.01em',
            whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
          }}>{name}</div>
          <div style={{
            display:'flex', alignItems:'baseline', gap: 6, marginTop: 6,
          }}>
            <span style={{
              fontFamily: ovFonts.ui, fontSize: 32, fontWeight: 300,
              letterSpacing:'-.03em', color:'var(--text)', lineHeight: 1,
            }}>{value}</span>
            <span style={{ fontSize: 13, color: 'var(--text-2)' }}>%</span>
            <span style={{ fontSize: 11, color:'var(--text-3)', marginLeft: 6 }}>taux de conformité</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 14, height: 6, borderRadius: 99, background:'var(--bg-chip)', overflow:'hidden' }}>
        <div style={{
          width: `${value}%`, height:'100%',
          background: `linear-gradient(90deg, ${accent}, ${accent}88)`,
          borderRadius: 99,
          animation:'fadeInUp 0.8s cubic-bezier(.4,0,.2,1)',
        }}/>
      </div>
    </OvCard>
  );
}
