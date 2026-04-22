import { useQuery } from '@tanstack/react-query';
import type { ConsultantRow } from '../api';
import { fetchConsultants } from '../api';
import { JANSA_FONTS } from '../tokens';
import Section from './consultants/Section';
import MoexCard from './consultants/MoexCard';
import PrimaryCard from './consultants/PrimaryCard';
import SecondaryChip from './consultants/SecondaryChip';

interface ConsultantsPageProps {
  onOpen: (c: ConsultantRow) => void;
}

function ConsultantsSkeleton() {
  const F = JANSA_FONTS;
  return (
    <div style={{ padding: '32px 40px 60px' }}>
      <div className="sk" style={{ height: 14, width: 220, marginBottom: 10 }}/>
      <div className="sk" style={{ height: 40, width: 300, marginBottom: 32 }}/>
      {/* MOEX big card */}
      <div className="sk" style={{ height: 140, borderRadius: 14, marginBottom: 28 }}/>
      {/* Primary grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))', gap: 14, marginBottom: 28 }}>
        {[...Array(4)].map((_,i) => <div key={i} className="sk" style={{ height: 110, borderRadius: 14 }}/>)}
      </div>
      {/* Secondary chips */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px,1fr))', gap: 10 }}>
        {[...Array(8)].map((_,i) => <div key={i} className="sk" style={{ height: 68, borderRadius: 10 }}/>)}
      </div>
      <div style={{ display:'none', fontFamily: F.ui }}/>
    </div>
  );
}

export default function ConsultantsPage({ onOpen }: ConsultantsPageProps) {
  const { data: all } = useQuery({ queryKey: ['consultants'], queryFn: fetchConsultants });
  if (!all) return <ConsultantsSkeleton />;

  const moex      = all.filter(c => c.group === 'MOEX');
  const primary   = all.filter(c => c.group === 'Primary');
  const secondary = all.filter(c => c.group === 'Secondary');

  const F = JANSA_FONTS;

  return (
    <div style={{
      padding: '32px 40px 60px',
      animation:'fadeInUp 0.4s cubic-bezier(.4,0,.2,1)',
    }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 11, color:'var(--text-3)', fontFamily: F.num, letterSpacing:'.08em' }}>
          CONSULTANTS · P17&CO · {all.length} ÉQUIPES
        </div>
        <h1 style={{
          fontFamily: F.ui, fontSize: 44, fontWeight: 300,
          letterSpacing:'-.035em', color:'var(--text)', margin:'6px 0 8px',
        }}>L\u2019équipe d\u2019études.</h1>
        <div style={{ fontSize: 13.5, color:'var(--text-2)', maxWidth: '52ch' }}>
          Organisée en trois cercles : la maîtrise d'œuvre au centre, les consultants principaux autour, les spécialistes en appui.
        </div>
      </div>

      <Section num="01" title="Maîtrise d\u2019œuvre d\u2019exécution" sub="Pilotage central · coordonne tous les consultants">
        {moex.map(c => <MoexCard key={c.slug} c={c} onOpen={onOpen}/>)}
      </Section>

      <Section num="02" title="Consultants principaux" sub={`${primary.length} équipes · structure, fluides, électricité, architecture`}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
          {primary.map(c => <PrimaryCard key={c.slug} c={c} onOpen={onOpen}/>)}
        </div>
      </Section>

      <Section num="03" title="Spécialistes" sub={`${secondary.length} expertises ponctuelles · appels ponctuels sur documents`}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
          {secondary.map(c => <SecondaryChip key={c.slug} c={c} onOpen={onOpen}/>)}
        </div>
      </Section>
    </div>
  );
}
