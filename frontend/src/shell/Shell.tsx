import { useState, useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { JANSA_FONTS, applyTheme } from '../tokens';
import { fetchOverview } from '../api';
import type { ConsultantRow } from '../api';
import type { Theme } from './ThemeToggle';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import FocusCinema from './FocusCinema';
import OverviewPage from '../pages/Overview';
import ConsultantsPage from '../pages/Consultants';
import ConsultantFichePage from '../pages/ConsultantFiche';

interface StubPageProps { title: string; note: string; }
function StubPage({ title, note }: StubPageProps) {
  return (
    <div style={{ padding: 48, color: 'var(--text-2)' }}>
      <h1 style={{
        fontFamily: JANSA_FONTS.ui, fontSize: 40, fontWeight: 300,
        letterSpacing:'-.03em', color:'var(--text)', margin: 0,
      }}>{title}</h1>
      <p style={{ marginTop: 14, fontSize: 14 }}>{note}</p>
    </div>
  );
}

function pageTitle(id: string): string {
  const map: Record<string, string> = {
    Overview: 'Vue d\u2019ensemble', Executer: 'Exécuter', Runs: 'Runs',
    Consultants: 'Consultants', ConsultantFiche: 'Fiche Consultant',
    Contractors: 'Entreprises', Discrepancies: 'Écarts',
    Reports: 'Rapports', Settings: 'Paramètres',
  };
  return map[id] || id;
}

// Any object compatible with FicheData.consultant (also accepts ConsultantRow entries)
type SelectedConsultant = ConsultantRow | null;

export default function Shell() {
  const [active, setActive] = useState<string>(() => localStorage.getItem('jansa_page') || 'Overview');
  const [focusMode, setFocusModeRaw] = useState<boolean>(() => localStorage.getItem('jansa_focus') === '1');
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('jansa_theme') as Theme) || 'dark');
  const [cinemaKey, setCinemaKey] = useState(0);
  const [cinemaOn, setCinemaOn] = useState(false);
  const [selectedConsultant, setSelectedConsultant] = useState<SelectedConsultant>(null);

  useEffect(() => { applyTheme(theme); localStorage.setItem('jansa_theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('jansa_page', active); }, [active]);
  useEffect(() => { localStorage.setItem('jansa_focus', focusMode ? '1' : '0'); }, [focusMode]);

  const setFocusMode = useCallback((updater: (prev: boolean) => boolean) => {
    setFocusModeRaw(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      setCinemaOn(next);
      setCinemaKey(k => k + 1);
      return next;
    });
  }, []);

  const { data: overview } = useQuery({ queryKey: ['overview'], queryFn: fetchOverview });
  const focusStats = overview?.focus ?? null;

  const navigateTo = (id: string, payload?: ConsultantRow) => {
    if (id === 'ConsultantFiche') {
      setSelectedConsultant(payload || null);
    }
    setActive(id);
  };

  return (
    <div style={{
      display:'flex', height:'100vh', width:'100vw',
      background:'var(--bg)', color:'var(--text)',
      fontFamily: JANSA_FONTS.ui,
      overflow:'hidden',
      transition:'background 0.35s ease',
    }}>
      <Sidebar active={active} onNav={navigateTo} focusMode={focusMode} focusCount={focusStats?.focused ?? 0}/>

      <main style={{
        flex: 1, display:'flex', flexDirection:'column',
        minWidth: 0, position:'relative',
        transform: focusMode ? 'scale(0.995)' : 'scale(1)',
        transition:'transform 0.5s cubic-bezier(.2,.7,.2,1)',
      }}>
        <Topbar
          page={pageTitle(active)} focusMode={focusMode} setFocusMode={setFocusMode}
          theme={theme} setTheme={setTheme}
          focusStats={focusMode ? focusStats : null}
        />

        <div style={{
          position:'absolute', inset: '60px 0 0 0', pointerEvents:'none', zIndex: 4,
          boxShadow: focusMode ? 'inset 0 0 0 1px rgba(10,132,255,0.3), inset 0 0 120px rgba(10,132,255,0.08)' : 'inset 0 0 0 0 transparent',
          transition:'box-shadow 0.5s cubic-bezier(.2,.7,.2,1)',
        }}/>

        <div style={{ flex: 1, overflowY:'auto', position:'relative' }}>
          {active === 'Overview'       && <OverviewPage focusMode={focusMode} onNavigate={navigateTo}/>}
          {active === 'Consultants'    && <ConsultantsPage onOpen={(c) => navigateTo('ConsultantFiche', c)}/>}
          {active === 'ConsultantFiche'&& <ConsultantFichePage consultant={selectedConsultant} onBack={() => navigateTo('Consultants')}/>}
          {active === 'Contractors'    && <StubPage title="Entreprises" note="Laissé intact volontairement dans cette itération."/>}
          {active === 'Executer'       && <StubPage title="Exécuter" note="Pipeline — non retravaillé dans cette maquette."/>}
          {active === 'Runs'           && <StubPage title="Runs" note="Historique des runs — non retravaillé dans cette maquette."/>}
          {active === 'Discrepancies'  && <StubPage title="Écarts" note="Gestion des écarts — non retravaillé dans cette maquette."/>}
          {active === 'Reports'        && <StubPage title="Rapports" note="Export & livrables — non retravaillé dans cette maquette."/>}
          {active === 'Settings'       && <StubPage title="Paramètres" note="Préférences — non retravaillé dans cette maquette."/>}
        </div>
      </main>

      <FocusCinema key={cinemaKey} show={cinemaKey > 0} on={cinemaOn}/>

      <style>{`
        @keyframes focusCinemaRise {
          0% { opacity: 0; }
          20% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes focusCinemaFade {
          0% { opacity: 0; transform: scale(0.6); }
          30% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.4); }
        }
        @keyframes focusCinemaRing {
          0% { opacity: 0; transform: scale(0.3); }
          30% { opacity: 1; }
          100% { opacity: 0; transform: scale(2.2); }
        }
        @keyframes focusCinemaLabel {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); letter-spacing: .08em; }
          30% { opacity: 1; transform: translate(-50%, -50%) scale(1); letter-spacing: .22em; }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1.1); letter-spacing: .32em; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes drawLine {
          from { stroke-dashoffset: 1000; }
          to   { stroke-dashoffset: 0; }
        }
        ::-webkit-scrollbar { width: 10px; height: 10px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--line-2); border-radius: 10px; border: 2px solid transparent; background-clip: padding-box; }
        ::-webkit-scrollbar-thumb:hover { background: var(--line-3); background-clip: padding-box; border: 2px solid transparent; }
      `}</style>
    </div>
  );
}
