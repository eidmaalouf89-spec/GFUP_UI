import { JANSA_FONTS } from '../tokens';
import type { Focus } from '../api';
import FocusToggle from './FocusToggle';
import ThemeToggle, { type Theme } from './ThemeToggle';

const searchIcon = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="6" r="4.2"/>
    <path d="M9.2 9.2 L12.5 12.5"/>
  </svg>
);

interface TopbarProps {
  page: string;
  focusMode: boolean;
  setFocusMode: (updater: (prev: boolean) => boolean) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  focusStats: Focus | null;
}

export default function Topbar({ page, focusMode, setFocusMode, theme, setTheme, focusStats }: TopbarProps) {
  return (
    <header style={{
      height: 60, flexShrink: 0,
      borderBottom: '1px solid var(--line)',
      background: 'var(--blur-bg)',
      backdropFilter: 'saturate(1.4) blur(20px)',
      WebkitBackdropFilter: 'saturate(1.4) blur(20px)',
      display:'flex', alignItems:'center', padding: '0 28px', gap: 20,
      fontFamily: JANSA_FONTS.ui,
      position:'sticky', top: 0, zIndex: 10,
    }}>
      <div style={{ display:'flex', alignItems:'baseline', gap: 10 }}>
        <span style={{ fontSize: 12, color: 'var(--text-3)', letterSpacing:'.08em', textTransform:'uppercase' }}>P17&CO</span>
        <span style={{ color: 'var(--text-3)' }}>/</span>
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', letterSpacing:'-.01em' }}>{page}</span>
      </div>

      <div style={{
        flex: 1, maxWidth: 420, margin: '0 auto',
        display:'flex', alignItems:'center', gap: 8,
        padding: '6px 12px', borderRadius: 8,
        background: 'var(--bg-elev-2)', border:'1px solid var(--line)',
        color: 'var(--text-3)',
      }}>
        {searchIcon}
        <input
          placeholder="Rechercher consultants, entreprises, documents…"
          style={{
            flex: 1, border:'none', outline:'none', background:'transparent',
            fontFamily:'inherit', fontSize: 12.5, color:'var(--text)',
          }}
        />
        <span style={{
          fontFamily: JANSA_FONTS.num, fontSize: 10,
          padding:'1px 6px', borderRadius: 4,
          background:'var(--bg-chip)', color:'var(--text-3)',
          border:'1px solid var(--line)',
        }}>⌘K</span>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
        <FocusToggle focusMode={focusMode} setFocusMode={setFocusMode} stats={focusStats}/>
        <ThemeToggle theme={theme} setTheme={setTheme}/>
      </div>
    </header>
  );
}
