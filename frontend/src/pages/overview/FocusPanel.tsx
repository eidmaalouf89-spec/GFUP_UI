import type { OverviewPayload } from '../../api';
import { OvCard, OvEyebrow } from './shared';
import FocusRadial from './FocusRadial';
import FocusByConsultant from './FocusByConsultant';

interface FocusPanelProps {
  data: OverviewPayload;
  onNavigate: (id: string) => void;
}

export default function FocusPanel({ data, onNavigate }: FocusPanelProps) {
  const f = data.focus;

  return (
    <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap: 14, marginBottom: 20 }}>
      <OvCard padding={24}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom: 14 }}>
          <div>
            <OvEyebrow style={{ color:'var(--accent)' }}>◎ Focus · Triage</OvEyebrow>
            <div style={{ fontSize: 16, fontWeight: 600, color:'var(--text)', marginTop: 4 }}>Répartition par urgence</div>
          </div>
          <span style={{ fontSize: 12, color:'var(--text-3)' }}>Total focus · <b style={{ color:'var(--text)' }}>{f.focused}</b></span>
        </div>
        <FocusRadial f={f}/>
      </OvCard>

      <OvCard padding={24}>
        <OvEyebrow style={{ color:'var(--accent)' }}>◎ Focus · par consultant</OvEyebrow>
        <div style={{ fontSize: 16, fontWeight: 600, color:'var(--text)', marginTop: 4, marginBottom: 14 }}>
          Qui doit faire quoi
        </div>
        <FocusByConsultant items={f.by_consultant} onNavigate={onNavigate}/>
      </OvCard>
    </div>
  );
}
