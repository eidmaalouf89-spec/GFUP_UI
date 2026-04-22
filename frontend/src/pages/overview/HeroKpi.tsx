import type { ReactNode } from 'react';
import { OvCard, OvEyebrow, OvDelta, OvSpark, ovFonts } from './shared';

interface HeroKpiProps {
  eyebrow: string;
  value: ReactNode;
  suffix?: string;
  spark?: number[];
  delta?: number;
  deltaSuffix?: string;
  invertDelta?: boolean;
  accent?: string;
  sub?: string;
  onClick?: () => void;
}

export default function HeroKpi({ eyebrow, value, suffix, spark, delta, deltaSuffix, invertDelta, accent = 'var(--accent)', sub, onClick }: HeroKpiProps) {
  return (
    <OvCard
      style={{ cursor: onClick ? 'pointer' : 'default', transition:'transform 0.2s, border-color 0.2s' }}
      onClick={onClick}
      onMouseEnter={onClick ? (e) => { e.currentTarget.style.borderColor = 'var(--line-2)'; } : undefined}
      onMouseLeave={onClick ? (e) => { e.currentTarget.style.borderColor = 'var(--line)'; } : undefined}
    >
      <div style={{
        position:'absolute', top: -80, right: -80, width: 200, height: 200,
        background: `radial-gradient(circle, ${accent}33, transparent 60%)`,
        pointerEvents:'none',
      }}/>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
        <OvEyebrow>{eyebrow}</OvEyebrow>
        {delta != null && <OvDelta value={delta} suffix={deltaSuffix} invert={invertDelta}/>}
      </div>
      <div style={{
        fontFamily: ovFonts.ui, fontWeight: 300, color:'var(--text)',
        fontSize: 56, letterSpacing:'-.03em', lineHeight: 1.05,
        margin: '12px 0 4px', position:'relative',
      }}>
        {value}{suffix && <span style={{ fontSize: 22, color:'var(--text-2)', marginLeft: 4, fontWeight: 400 }}>{suffix}</span>}
      </div>
      {sub && <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 10 }}>{sub}</div>}
      {spark && <OvSpark values={spark} color={accent}/>}
    </OvCard>
  );
}
