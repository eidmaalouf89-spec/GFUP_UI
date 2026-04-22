interface MiniSparkProps {
  values: number[];
  color?: string;
  width?: number;
  height?: number;
}

export default function MiniSpark({ values, color = 'var(--accent)', width = 120, height = 30 }: MiniSparkProps) {
  if (!values || values.length < 2) return null;
  const max = Math.max(...values), min = Math.min(...values);
  const span = max - min || 1;
  const n = values.length;
  const xs = values.map((_, i) => (i * width) / (n - 1));
  const ys = values.map(v => height - 2 - ((v - min) / span) * (height - 4));
  const line = values.map((_, i) => `${i ? 'L' : 'M'}${xs[i].toFixed(1)},${ys[i].toFixed(1)}`).join(' ');
  const last = { x: xs[n-1], y: ys[n-1] };
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height, display:'block' }}>
      <path d={line} fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
      <circle cx={last.x} cy={last.y} r="2.5" fill={color}/>
    </svg>
  );
}
