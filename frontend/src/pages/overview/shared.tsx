import type { CSSProperties, ReactNode } from 'react';
import { JANSA_FONTS } from '../../tokens';

export const ovFonts = JANSA_FONTS;

export const ovFmt = (n: number | null | undefined): string =>
  (n ?? 0).toLocaleString('fr-FR').replace(/,/g, '\u202f');

export const ovSigned = (n: number): string => (n > 0 ? `+${n}` : `${n}`);

interface OvCardProps {
  children: ReactNode;
  style?: CSSProperties;
  padding?: number;
  dense?: boolean;
  onClick?: () => void;
  onMouseEnter?: (e: React.MouseEvent<HTMLDivElement>) => void;
  onMouseLeave?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export function OvCard({ children, style, padding = 22, dense, onClick, onMouseEnter, onMouseLeave }: OvCardProps) {
  return (
    <div
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        background: 'var(--bg-elev)',
        border: '1px solid var(--line)',
        borderRadius: 18,
        padding: dense ? 16 : padding,
        position:'relative', overflow:'hidden',
        ...style,
      }}>{children}</div>
  );
}

interface OvEyebrowProps { children: ReactNode; style?: CSSProperties; }
export function OvEyebrow({ children, style }: OvEyebrowProps) {
  return <div style={{
    fontFamily: ovFonts.ui, fontSize: 10.5, fontWeight: 600,
    letterSpacing:'.12em', textTransform:'uppercase',
    color:'var(--text-3)', ...style,
  }}>{children}</div>;
}

interface OvDeltaProps { value: number; suffix?: string; invert?: boolean; }
export function OvDelta({ value, suffix = '', invert = false }: OvDeltaProps) {
  const good = invert ? value < 0 : value > 0;
  const neut = value === 0 || value == null;
  const color = neut ? 'var(--text-3)' : good ? 'var(--good)' : 'var(--bad)';
  const bg    = neut ? 'var(--neutral-soft)' : good ? 'var(--good-soft)' : 'var(--bad-soft)';
  const arrow = neut ? '—' : value > 0 ? '↑' : '↓';
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap: 4,
      padding:'3px 8px', borderRadius: 99,
      background: bg, color,
      fontFamily: ovFonts.num, fontSize: 11, fontWeight: 600,
      fontVariantNumeric:'tabular-nums',
    }}>{arrow} {ovSigned(value)}{suffix}</span>
  );
}

interface OvSparkProps { values: number[]; color?: string; height?: number; }
export function OvSpark({ values, color = 'var(--accent)', height = 34 }: OvSparkProps) {
  const id = 'sp-' + Math.random().toString(36).slice(2, 8);
  if (!values || !values.length) return null;
  const max = Math.max(...values), min = Math.min(...values);
  const W = 280, H = height, pad = 2;
  const n = values.length;
  const xs = values.map((_, i) => pad + (i * (W - 2*pad)) / (n - 1 || 1));
  const ys = values.map(v => max === min ? H/2 : pad + (H - 2*pad) * (1 - (v - min) / (max - min)));
  const line = values.map((_, i) => `${i?'L':'M'}${xs[i].toFixed(1)},${ys[i].toFixed(1)}`).join(' ');
  const area = `${line} L${xs[n-1]},${H} L${xs[0]},${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height, display:'block' }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".32"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`}/>
      <path d={line} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round"
        strokeDasharray="1000" style={{ animation: 'drawLine 1.2s cubic-bezier(.4,0,.2,1) forwards' }}/>
      <circle cx={xs[n-1]} cy={ys[n-1]} r="3" fill={color}/>
    </svg>
  );
}
