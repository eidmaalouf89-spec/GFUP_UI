import { useQuery } from '@tanstack/react-query';
import { fetchOverview } from '../api';
import { ovFonts } from './overview/shared';
import KpiRow from './overview/KpiRow';
import FocusPanel from './overview/FocusPanel';
import VisaFlow from './overview/VisaFlow';
import WeeklyActivity from './overview/WeeklyActivity';

interface OverviewPageProps {
  focusMode: boolean;
  onNavigate: (id: string) => void;
}

function OverviewSkeleton() {
  return (
    <div style={{ padding: 32 }}>
      {/* header */}
      <div className="sk" style={{ height: 14, width: 180, marginBottom: 10 }}/>
      <div className="sk" style={{ height: 40, width: 340, marginBottom: 32 }}/>
      {/* KPI row */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
        {[...Array(4)].map((_,i) => (
          <div key={i} className="sk" style={{ height: 110, borderRadius: 14 }}/>
        ))}
      </div>
      {/* two chart cards */}
      <div style={{ display:'grid', gridTemplateColumns:'1.2fr 1fr', gap: 14 }}>
        <div className="sk" style={{ height: 220, borderRadius: 14 }}/>
        <div className="sk" style={{ height: 220, borderRadius: 14 }}/>
      </div>
    </div>
  );
}

export default function OverviewPage({ focusMode, onNavigate }: OverviewPageProps) {
  const { data } = useQuery({ queryKey: ['overview'], queryFn: fetchOverview });
  if (!data) return <OverviewSkeleton />;

  return (
    <div style={{ padding: 32, animation: 'fadeInUp 0.4s cubic-bezier(.4,0,.2,1)' }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, color:'var(--text-3)', fontFamily: ovFonts.num, letterSpacing:'.08em' }}>
          {focusMode ? 'MODE FOCUS · ' : ''}W{String(data.week_num).padStart(2,'0')} · {data.data_date_str}
        </div>
        <h1 style={{
          fontFamily: ovFonts.ui, fontSize: 44, fontWeight: 300,
          letterSpacing:'-.035em', color:'var(--text)', margin: '6px 0 0',
        }}>
          {focusMode ? 'Ce qui demande votre attention.' : 'Vue d\u2019ensemble.'}
        </h1>
      </div>

      <KpiRow data={data} onNavigate={onNavigate}/>

      {focusMode && <FocusPanel data={data} onNavigate={onNavigate}/>}

      <div style={{ display:'grid', gridTemplateColumns: focusMode ? '1fr' : '1.2fr 1fr', gap: 14, marginBottom: 20 }}>
        {!focusMode && <VisaFlow data={data}/>}
        <WeeklyActivity data={data} focusMode={focusMode}/>
      </div>
    </div>
  );
}
