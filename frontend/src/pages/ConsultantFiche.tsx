import { useQuery } from '@tanstack/react-query';
import type { ConsultantRow, FicheData } from '../api';
import { fetchFiche } from '../api';
import { L, C, FONT_UI, FONT_NUM, Eyebrow, pct, signed, type Lang, type T } from './fiche/shared';
import Masthead from './fiche/Masthead';
import HeroStats from './fiche/HeroStats';
import Bloc1 from './fiche/Bloc1';
import Bloc2 from './fiche/Bloc2';
import Bloc3 from './fiche/Bloc3';

interface NarrativeProps { data: FicheData; t: T; lang: Lang; }
function Narrative({ data, t, lang }: NarrativeProps) {
  const h = data.header;
  const d = data.week_delta || {};
  const refusRate = pct(h.s3_count, h.answered);
  const text = lang === "fr"
    ? `Semaine ${h.week_num} — ${signed(d.total||0)} document${Math.abs(d.total||0)>1?"s":""} soumis, ${signed((d.s1||0)+(d.s2||0)+(d.s3||0)+(d.hm||0))} avis rendus. Taux de refus ${refusRate}% (${signed(d.refus_rate_pct||0)} pt). Backlog en retard : ${h.open_late} (${signed(d.open_late||0)}).`
    : `Week ${h.week_num} — ${signed(d.total||0)} document${Math.abs(d.total||0)>1?"s":""} submitted, ${signed((d.s1||0)+(d.s2||0)+(d.s3||0)+(d.hm||0))} responses issued. Rejection rate ${refusRate}% (${signed(d.refus_rate_pct||0)} pt). Overdue backlog: ${h.open_late} (${signed(d.open_late||0)}).`;

  return (
    <section style={{ padding:"48px 0 8px" }}>
      <Eyebrow style={{ marginBottom: 14 }}>— {t.narrative}</Eyebrow>
      <p style={{
        fontFamily: FONT_UI, fontWeight: 400, color: C.text,
        fontSize: 28, lineHeight: 1.35, letterSpacing: "-.015em",
        maxWidth: "58ch", margin: 0
      }}>{text}</p>
    </section>
  );
}

interface ColophonProps { data: FicheData; t: T; }
function Colophon({ data, t }: ColophonProps) {
  const h = data.header, c = data.consultant;
  return (
    <footer style={{
      marginTop: 80, paddingTop: 24,
      borderTop: `1px solid ${C.line}`,
      display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12,
      fontFamily: FONT_NUM, fontSize: 10.5, color: C.text3, letterSpacing:".06em"
    }}>
      <span>JANSA · {t.source.toUpperCase()} {(c.merge_key ? t.merged : t.gedOnly).toUpperCase()}</span>
      <span>{c.slug} · W{h.week_num} · {h.data_date_str}</span>
    </footer>
  );
}

function FicheSkeleton() {
  return (
    <div style={{ padding: '0 56px 60px', maxWidth: 1200, margin: '0 auto' }}>
      {/* masthead */}
      <div className="sk" style={{ height: 18, width: 120, marginBottom: 24, marginTop: 32 }}/>
      <div className="sk" style={{ height: 56, width: 480, marginBottom: 12 }}/>
      <div className="sk" style={{ height: 18, width: 300, marginBottom: 40 }}/>
      {/* hero stats row */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap: 12, marginBottom: 32 }}>
        {[...Array(6)].map((_,i) => <div key={i} className="sk" style={{ height: 88, borderRadius: 12 }}/>)}
      </div>
      {/* bloc1 table */}
      <div className="sk" style={{ height: 240, borderRadius: 12, marginBottom: 20 }}/>
      {/* bloc2 chart */}
      <div className="sk" style={{ height: 200, borderRadius: 12, marginBottom: 20 }}/>
      {/* bloc3 table */}
      <div className="sk" style={{ height: 320, borderRadius: 12 }}/>
    </div>
  );
}

interface ConsultantFichePageProps {
  consultant: ConsultantRow | null;
  onBack?: () => void;
  lang?: Lang;
}

export default function ConsultantFichePage({ consultant, onBack, lang = 'fr' }: ConsultantFichePageProps) {
  const slug = consultant?.slug ?? '';
  const { data } = useQuery({
    queryKey: ['fiche', slug],
    queryFn: () => fetchFiche(slug),
    enabled: !!slug,
  });

  if (!data) return <FicheSkeleton />;

  const t = L[lang];
  return (
    <article style={{
      maxWidth: 1200, margin: "0 auto", padding: "0 56px 60px",
      background: "transparent", color: C.text, fontFamily: FONT_UI
    }}>
      <Masthead data={data} t={t} onBack={onBack}/>
      <HeroStats data={data} t={t}/>
      <Narrative data={data} t={t} lang={lang}/>
      <Bloc1 data={data} t={t}/>
      <Bloc2 data={data} t={t}/>
      <Bloc3 data={data} t={t}/>
      <Colophon data={data} t={t}/>
    </article>
  );
}
