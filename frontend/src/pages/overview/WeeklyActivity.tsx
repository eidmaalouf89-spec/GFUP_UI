import type { OverviewPayload } from '../../api';
import { OvCard, OvEyebrow, ovFonts } from './shared';

interface WeeklyActivityProps { data: OverviewPayload; focusMode: boolean; }

export default function WeeklyActivity({ data, focusMode }: WeeklyActivityProps) {
  const W = 820, H = 220, pad = { l: 36, r: 16, t: 20, b: 34 };
  const weeks = focusMode ? data.weekly.slice(-12) : data.weekly;
  const maxVal = Math.max(...weeks.flatMap(w => [w.opened, w.closed]));
  const n = weeks.length;

  const xStep = (W - pad.l - pad.r) / n;
  const xBar = (i: number, offset = 0) => pad.l + i * xStep + offset;
  const yOf = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - v / maxVal);

  const closedLine = weeks.map((w, i) => `${i ? 'L' : 'M'}${xBar(i, xStep/2)},${yOf(w.closed)}`).join(' ');
  const closedArea = `${closedLine} L${xBar(n-1, xStep/2)},${H - pad.b} L${xBar(0, xStep/2)},${H - pad.b} Z`;

  const refLine = weeks.map((w, i) => `${i ? 'L' : 'M'}${xBar(i, xStep/2)},${yOf(w.refused * 8)}`).join(' ');

  const yTicks = [0, .25, .5, .75, 1].map(k => Math.round(maxVal * k));

  return (
    <OvCard>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 18 }}>
        <div>
          <OvEyebrow>{focusMode ? 'Activité · 12 dernières semaines' : 'Activité hebdomadaire'}</OvEyebrow>
          <div style={{ fontSize: 15, fontWeight: 600, color:'var(--text)', marginTop: 4 }}>
            Ouverts · Fermés · Refusés
          </div>
        </div>
        <div style={{ display:'flex', gap: 16, fontSize: 11.5, color:'var(--text-2)' }}>
          <span style={{ display:'inline-flex', gap: 6, alignItems:'center' }}>
            <span style={{ width: 10, height: 10, background:'var(--accent)', borderRadius: 2, display:'inline-block' }}/> Ouverts
          </span>
          <span style={{ display:'inline-flex', gap: 6, alignItems:'center' }}>
            <span style={{ width: 10, height: 10, background:'var(--good)', borderRadius: 2, display:'inline-block' }}/> Fermés
          </span>
          <span style={{ display:'inline-flex', gap: 6, alignItems:'center' }}>
            <span style={{ width: 12, height: 2, background:'var(--bad)', display:'inline-block' }}/> Refusés (×8)
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', display:'block' }}>
        <defs>
          <linearGradient id="weeklyClosed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#30D158" stopOpacity=".5"/>
            <stop offset="100%" stopColor="#30D158" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="weeklyBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A84FF" stopOpacity="1"/>
            <stop offset="100%" stopColor="#0A84FF" stopOpacity=".65"/>
          </linearGradient>
        </defs>

        {yTicks.map((v, i) => (
          <g key={i}>
            <line x1={pad.l} x2={W - pad.r} y1={yOf(v)} y2={yOf(v)}
              stroke="var(--line)" strokeWidth="1"/>
            <text x={pad.l - 8} y={yOf(v) + 3} textAnchor="end"
              fontFamily={ovFonts.num} fontSize="9.5" fill="var(--text-3)">{v}</text>
          </g>
        ))}

        {weeks.map((w, i) => {
          const h = (H - pad.t - pad.b) * (w.opened / maxVal);
          return <rect key={i}
            x={xBar(i, xStep*0.2)} y={H - pad.b - h}
            width={xStep * 0.6} height={h}
            rx="2" fill="url(#weeklyBar)" opacity="0.85"/>;
        })}

        <path d={closedArea} fill="url(#weeklyClosed)"/>
        <path d={closedLine} fill="none" stroke="#30D158" strokeWidth="1.8"
          strokeDasharray="2000" style={{ animation: 'drawLine 1.4s cubic-bezier(.4,0,.2,1) forwards' }}/>

        <path d={refLine} fill="none" stroke="#FF453A" strokeWidth="1.4"
          strokeDasharray="4 3" opacity="0.85"/>

        {weeks.map((w, i) => {
          if (focusMode ? false : (i % 2 !== 0 && i !== weeks.length - 1)) return null;
          return <text key={i}
            x={xBar(i, xStep/2)} y={H - pad.b + 18}
            textAnchor="middle" fontFamily={ovFonts.num}
            fontSize="9.5" fill={w.label.includes('26-S14') ? 'var(--accent)' : 'var(--text-3)'}
            fontWeight={w.label.includes('26-S14') ? 600 : 400}>
            {w.label}
          </text>;
        })}
      </svg>
    </OvCard>
  );
}
