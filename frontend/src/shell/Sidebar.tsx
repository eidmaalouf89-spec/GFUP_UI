import type { ReactNode } from 'react';
import { JANSA_FONTS } from '../tokens';

const icons = {
  overview: <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="6" height="6" rx="1.2"/><rect x="10" y="2" width="6" height="6" rx="1.2"/><rect x="2" y="10" width="6" height="6" rx="1.2"/><rect x="10" y="10" width="6" height="6" rx="1.2"/></svg>,
  executer: <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="9" r="7"/><path d="M7 6.5 L12 9 L7 11.5 Z" fill="currentColor" stroke="none"/></svg>,
  runs: <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2 15 L6 10 L9 12 L15 4"/><circle cx="15" cy="4" r="1.4"/></svg>,
  consultants: <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="6" r="3"/><path d="M3 16c0-3.3 2.7-5 6-5s6 1.7 6 5"/></svg>,
  contractors: <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="6.5" width="13" height="9" rx="1.2"/><path d="M5 6.5 V4.5 a4 4 0 018 0 V6.5"/></svg>,
  discrepancies: <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 2 L16.5 15 H1.5 Z"/><path d="M9 7 V10.5"/><circle cx="9" cy="13" r="0.6" fill="currentColor"/></svg>,
  reports: <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 1.5 H11 L15 5.5 V16 a0.5 0.5 0 01-0.5 0.5 H3.5 a0.5 0.5 0 01-0.5-0.5 V2 a0.5 0.5 0 01.5-.5 Z"/><path d="M11 1.5 V5.5 H15"/><path d="M6 9 H12 M6 12 H10"/></svg>,
  settings: <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="9" r="2.6"/><path d="M9 1.5 v2 M9 14.5 v2 M3.7 3.7 l1.4 1.4 M12.9 12.9 l1.4 1.4 M1.5 9 h2 M14.5 9 h2 M3.7 14.3 l1.4-1.4 M12.9 5.1 l1.4-1.4"/></svg>,
};

interface SidebarProps {
  active: string;
  onNav: (id: string) => void;
  focusMode: boolean;
  focusCount: number;
}

interface NavEntry {
  id: string;
  label: string;
  icon: ReactNode;
  badge: number | null;
}

export default function Sidebar({ active, onNav, focusMode, focusCount }: SidebarProps) {
  const items: Array<{ group: string; entries: NavEntry[] }> = [
    { group: 'Pilotage', entries: [
      { id:'Overview',    label:'Vue d\u2019ensemble', icon: icons.overview, badge: null },
      { id:'Executer',    label:'Exécuter',             icon: icons.executer, badge: null },
      { id:'Runs',        label:'Runs',                 icon: icons.runs,     badge: 42 },
    ]},
    { group: 'Acteurs', entries: [
      { id:'Consultants', label:'Consultants',          icon: icons.consultants, badge: 14 },
      { id:'Contractors', label:'Entreprises',          icon: icons.contractors, badge: 14 },
    ]},
    { group: 'Qualité', entries: [
      { id:'Discrepancies', label:'\u00C9carts',        icon: icons.discrepancies, badge: focusMode ? focusCount : null },
      { id:'Reports',     label:'Rapports',             icon: icons.reports,     badge: null },
    ]},
    { group: 'Système', entries: [
      { id:'Settings',    label:'Paramètres',           icon: icons.settings, badge: null },
    ]},
  ];

  return (
    <aside style={{
      width: 232, flexShrink: 0,
      background: 'var(--bg-elev)',
      borderRight: '1px solid var(--line)',
      display: 'flex', flexDirection: 'column',
      fontFamily: JANSA_FONTS.ui,
      position: 'relative', zIndex: 2,
    }}>
      <div style={{ padding: '22px 20px 24px', display:'flex', alignItems:'center', gap: 12 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 9,
          background: 'linear-gradient(135deg, #0A84FF 0%, #5E5CE6 55%, #BF5AF2 100%)',
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:'0 6px 18px -6px rgba(10,132,255,0.55)',
          position:'relative', overflow:'hidden',
        }}>
          <span style={{ fontFamily: JANSA_FONTS.ui, fontWeight: 700, color:'#fff', fontSize: 14, letterSpacing:'-.02em' }}>J</span>
          <div style={{
            position:'absolute', inset:0,
            background:'linear-gradient(135deg, rgba(255,255,255,0.25), transparent 45%)',
            pointerEvents:'none',
          }}/>
        </div>
        <div style={{ lineHeight: 1.15 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', letterSpacing: '-.01em' }}>JANSA</div>
          <div style={{ fontSize: 10.5, color: 'var(--text-3)', letterSpacing:'.08em', textTransform:'uppercase' }}>VISASIST</div>
        </div>
      </div>

      <div style={{ padding: '0 16px 12px' }}>
        <div style={{
          padding: '10px 12px', borderRadius: 10,
          background: 'var(--bg-elev-2)', border: '1px solid var(--line)',
          display:'flex', alignItems:'center', gap: 10,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: 99, background: 'var(--good)', boxShadow:'0 0 6px var(--good)', flexShrink:0 }}/>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>P17&CO</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>Tranche 2 · Run #42</div>
          </div>
        </div>
      </div>

      <nav style={{ padding: '4px 8px 16px', flex: 1, overflowY:'auto' }}>
        {items.map((grp, gi) => (
          <div key={gi} style={{ marginBottom: 14 }}>
            <div style={{
              padding: '10px 12px 6px',
              fontSize: 10, fontWeight: 600, color: 'var(--text-3)',
              letterSpacing: '.1em', textTransform: 'uppercase',
            }}>{grp.group}</div>

            {grp.entries.map(e => {
              const isActive = active === e.id;
              return (
                <button key={e.id}
                  onClick={() => onNav(e.id)}
                  style={{
                    width: '100%', display:'flex', alignItems:'center', gap: 11,
                    padding: '9px 12px', margin: '1px 0',
                    borderRadius: 9, border: 'none', background: 'transparent',
                    cursor: 'pointer', textAlign: 'left',
                    color: isActive ? 'var(--text)' : 'var(--text-2)',
                    fontFamily: 'inherit', fontSize: 13,
                    fontWeight: isActive ? 600 : 500,
                    position: 'relative', overflow: 'hidden',
                    transition: 'background 0.18s, color 0.18s',
                  }}
                  onMouseEnter={ev => { if (!isActive) ev.currentTarget.style.background = 'var(--bg-elev-2)'; }}
                  onMouseLeave={ev => { if (!isActive) ev.currentTarget.style.background = 'transparent'; }}
                >
                  {isActive && (
                    <div style={{
                      position:'absolute', left: 0, top: 6, bottom: 6, width: 3,
                      background: 'linear-gradient(180deg, #0A84FF, #5E5CE6)',
                      borderRadius: '0 3px 3px 0',
                    }}/>
                  )}
                  {isActive && (
                    <div style={{
                      position:'absolute', inset: 0,
                      background: 'linear-gradient(90deg, rgba(10,132,255,0.10), rgba(10,132,255,0.02) 70%)',
                      pointerEvents:'none',
                    }}/>
                  )}
                  <span style={{ color: isActive ? 'var(--accent)' : 'var(--text-3)', display:'inline-flex', position:'relative' }}>{e.icon}</span>
                  <span style={{ position:'relative', flex: 1 }}>{e.label}</span>
                  {e.badge != null && (
                    <span style={{
                      position:'relative',
                      fontSize: 10, padding:'2px 7px', borderRadius: 99,
                      background: isActive ? 'var(--accent-soft)' : 'var(--bg-chip)',
                      color: isActive ? 'var(--accent)' : 'var(--text-3)',
                      fontFamily: JANSA_FONTS.num, fontVariantNumeric:'tabular-nums',
                      fontWeight: 500,
                    }}>{e.badge}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div style={{
        padding: '14px 16px', borderTop: '1px solid var(--line)',
        display:'flex', alignItems:'center', gap: 10,
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: '50%',
          background:'linear-gradient(135deg, #FF9500, #FF375F)',
          display:'flex', alignItems:'center', justifyContent:'center',
          color:'#fff', fontSize: 11, fontWeight: 700,
        }}>EM</div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>Eid Maalouf</div>
          <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>OPC — Contrôle Visa</div>
        </div>
      </div>
    </aside>
  );
}
