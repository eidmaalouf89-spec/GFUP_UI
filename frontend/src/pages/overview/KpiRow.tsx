import type { OverviewPayload } from '../../api';
import { ovFmt } from './shared';
import HeroKpi from './HeroKpi';
import BestPerformerCard from './BestPerformerCard';

interface KpiRowProps {
  data: OverviewPayload;
  onNavigate: (id: string) => void;
}

export default function KpiRow({ data, onNavigate }: KpiRowProps) {
  const trend = data.weekly.map(w => w.closed);
  const pendTrend = data.weekly.map(w => w.opened - w.closed).map((_, i, a) => {
    return Math.max(0, 400 + a.slice(0, i + 1).reduce((s, v) => s + v, 0));
  });

  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
      <HeroKpi
        eyebrow="Documents soumis"
        value={ovFmt(data.total_docs)}
        delta={data.total_docs_delta}
        sub={`Semaine ${data.week_num} · run #${data.run_number}`}
        spark={trend}
        accent="#0A84FF"
      />
      <HeroKpi
        eyebrow="Bloquants en attente"
        value={ovFmt(data.pending_blocking)}
        delta={data.pending_blocking_delta}
        invertDelta
        sub="dont 127 en retard"
        spark={pendTrend}
        accent="#FF453A"
      />
      <BestPerformerCard
        eyebrow="Consultant de la semaine"
        name={data.best_consultant.name}
        value={data.best_consultant.pass_rate}
        delta={data.best_consultant.delta}
        medal="A"
        accent="#30D158"
        onClick={() => onNavigate('Consultants')}
      />
      <BestPerformerCard
        eyebrow="Entreprise de la semaine"
        name={data.best_contractor.name}
        value={data.best_contractor.pass_rate}
        delta={data.best_contractor.delta}
        medal="B"
        accent="#FFD60A"
        onClick={() => onNavigate('Contractors')}
      />
    </div>
  );
}
