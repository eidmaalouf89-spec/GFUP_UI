import { JANSA_FONTS } from '../tokens';
import type { Focus } from '../api';

const focusIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 5 V2 h3 M11 2 h3 v3 M14 11 v3 h-3 M5 14 H2 v-3"/>
    <circle cx="8" cy="8" r="2"/>
  </svg>
);

interface FocusToggleProps {
  focusMode: boolean;
  setFocusMode: (updater: (prev: boolean) => boolean) => void;
  stats: Focus | null;
}

export default function FocusToggle({ focusMode, setFocusMode, stats }: FocusToggleProps) {
  return (
    <button onClick={() => setFocusMode(m => !m)}
      style={{
        position:'relative',
        display:'flex', alignItems:'center', gap: 9,
        padding: '7px 13px', borderRadius: 99,
        background: focusMode
          ? 'linear-gradient(135deg, rgba(10,132,255,0.18), rgba(94,92,230,0.14))'
          : 'var(--bg-elev-2)',
        border: `1px solid ${focusMode ? 'rgba(10,132,255,0.45)' : 'var(--line)'}`,
        color: focusMode ? 'var(--accent)' : 'var(--text-2)',
        cursor:'pointer', fontFamily:'inherit', fontSize: 12, fontWeight: 600,
        letterSpacing:'.02em',
        transition:'all 0.22s cubic-bezier(.4,0,.2,1)',
        boxShadow: focusMode ? '0 0 0 4px rgba(10,132,255,0.08), 0 4px 12px -3px rgba(10,132,255,0.3)' : 'none',
      }}
    >
      <span style={{
        display:'inline-flex',
        transform: `rotate(${focusMode ? 45 : 0}deg)`,
        transition:'transform 0.35s cubic-bezier(.4,0,.2,1)',
      }}>{focusIcon}</span>
      <span>Focus</span>
      {focusMode && stats && (
        <span style={{
          fontFamily: JANSA_FONTS.num, fontVariantNumeric:'tabular-nums',
          fontSize: 11, color: 'var(--text)',
          padding:'1px 7px', borderRadius: 99,
          background:'rgba(255,255,255,0.06)',
          border:'1px solid var(--line)',
        }}>{stats.focused}
          {stats.p1_overdue > 0 && <span style={{ color:'var(--bad)', marginLeft: 4 }}>· {stats.p1_overdue}</span>}
        </span>
      )}
    </button>
  );
}
