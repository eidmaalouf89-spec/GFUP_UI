const sun = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="8" r="3"/>
    <path d="M8 1 v1.5 M8 13.5 V15 M1 8 h1.5 M13.5 8 H15 M2.8 2.8 l1 1 M12.2 12.2 l1 1 M2.8 13.2 l1-1 M12.2 3.8 l1-1"/>
  </svg>
);

const moon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 10 A6 6 0 113 6 a5 5 0 0010 4 Z"/>
  </svg>
);

export type Theme = 'dark' | 'light';

interface ThemeToggleProps {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

export default function ThemeToggle({ theme, setTheme }: ThemeToggleProps) {
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
      style={{
        position:'relative', width: 34, height: 34, borderRadius: 99,
        background:'var(--bg-elev-2)', border: '1px solid var(--line)',
        color: 'var(--text-2)', cursor:'pointer', padding: 0,
        display:'flex', alignItems:'center', justifyContent:'center',
        overflow:'hidden',
      }}>
      <span style={{
        position:'absolute', display:'inline-flex',
        transition:'transform 0.4s cubic-bezier(.4,0,.2,1), opacity 0.3s',
        transform: theme === 'dark' ? 'translateY(0) rotate(0)' : 'translateY(-200%) rotate(-60deg)',
        opacity: theme === 'dark' ? 1 : 0,
      }}>{moon}</span>
      <span style={{
        position:'absolute', display:'inline-flex',
        transition:'transform 0.4s cubic-bezier(.4,0,.2,1), opacity 0.3s',
        transform: theme === 'light' ? 'translateY(0) rotate(0)' : 'translateY(200%) rotate(60deg)',
        opacity: theme === 'light' ? 1 : 0,
      }}>{sun}</span>
    </button>
  );
}
