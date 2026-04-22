import type { OverviewPayload } from '../../api';
import { OvCard, OvEyebrow, ovFmt, ovFonts } from './shared';

interface Segment { label: string; value: number; color: string; }

interface VisaStageProps { label: string; value: number; total: number; segments: Segment[]; }

function VisaStage({ label, value, total, segments }: VisaStageProps) {
  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 6 }}>
        <span style={{ fontSize: 11.5, color:'var(--text-2)', fontWeight: 500 }}>{label}</span>
        <span style={{ fontFamily: ovFonts.num, fontSize: 11.5, color:'var(--text-3)', fontVariantNumeric:'tabular-nums' }}>{ovFmt(value)}</span>
      </div>
      <div style={{ display:'flex', height: 22, borderRadius: 6, overflow:'hidden', gap: 2, background:'var(--bg-chip)' }}>
        {segments.map((s, i) => {
          const pct = (s.value / total) * 100;
          return (
            <div key={i} title={`${s.label}: ${ovFmt(s.value)} (${pct.toFixed(1)}%)`} style={{
              width: `${pct}%`, height:'100%',
              background: s.color,
              display:'flex', alignItems:'center', justifyContent:'flex-start',
              paddingLeft: pct > 8 ? 10 : 0,
              fontSize: 11, fontWeight: 600, color:'#000', fontFamily: ovFonts.num,
              fontVariantNumeric:'tabular-nums',
              minWidth: s.value > 0 ? 3 : 0,
              transition:'width 0.6s cubic-bezier(.4,0,.2,1)',
            }}>
              {pct > 12 && `${s.label} ${ovFmt(s.value)}`}
            </div>
          );
        })}
      </div>
      <div style={{ display:'flex', gap: 14, flexWrap:'wrap', marginTop: 6 }}>
        {segments.map((s, i) => {
          const pct = (s.value / total) * 100;
          return (
            <span key={i} style={{ display:'inline-flex', gap: 6, alignItems:'center', fontSize: 11, color:'var(--text-2)' }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: s.color, display:'inline-block' }}/>
              {s.label} · {ovFmt(s.value)} <span style={{ color:'var(--text-3)' }}>({pct.toFixed(1)}%)</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

interface VisaFlowProps { data: OverviewPayload; }

export default function VisaFlow({ data }: VisaFlowProps) {
  const f = data.visa_flow;
  const total = f.submitted;

  return (
    <OvCard>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 18 }}>
        <div>
          <OvEyebrow>Flux de visa · depuis R0</OvEyebrow>
          <div style={{ fontSize: 15, fontWeight: 600, color:'var(--text)', marginTop: 4 }}>
            Où vont les {ovFmt(total)} documents soumis
          </div>
        </div>
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
        <VisaStage label="Tous soumis" value={total} total={total} segments={[
          { label:'Tous', value: total, color:'var(--accent)' },
        ]}/>

        <VisaStage label="Distribution" value={total} total={total} segments={[
          { label:'Répondus', value: f.answered, color:'var(--good)' },
          { label:'En attente', value: f.pending, color:'var(--accent)' },
        ]}/>

        <VisaStage label="Avis rendus" value={f.answered} total={f.answered} segments={[
          { label:'VSO', value: f.vso, color:'#30D158' },
          { label:'VAO', value: f.vao, color:'#FFD60A' },
          { label:'REF', value: f.ref, color:'#FF453A' },
          { label:'HM',  value: f.hm,  color:'#8E8E93' },
        ]}/>

        <VisaStage label="En attente" value={f.pending} total={f.pending} segments={[
          { label:'Dans les délais', value: f.on_time, color:'#0A84FF' },
          { label:'En retard',       value: f.late,    color:'#FF453A' },
        ]}/>
      </div>
    </OvCard>
  );
}
