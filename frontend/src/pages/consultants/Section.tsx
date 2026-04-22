import type { ReactNode } from 'react';
import { JANSA_FONTS } from '../../tokens';

interface SectionProps {
  num: string;
  title: string;
  sub?: string;
  children: ReactNode;
}

export default function Section({ num, title, sub, children }: SectionProps) {
  const F = JANSA_FONTS;
  return (
    <section style={{ marginTop: 40 }}>
      <div style={{
        display:'flex', alignItems:'baseline', gap: 16, marginBottom: 18,
        paddingBottom: 14, borderBottom:'1px solid var(--line)',
      }}>
        <span style={{ fontFamily: F.num, fontSize: 12, color:'var(--text-3)', letterSpacing:'.04em' }}>{num}</span>
        <div style={{ flex: 1 }}>
          <h2 style={{
            fontFamily: F.ui, fontSize: 24, fontWeight: 600,
            letterSpacing:'-.02em', color:'var(--text)', margin: 0,
          }}>{title}</h2>
          {sub && <div style={{ fontSize: 12.5, color:'var(--text-3)', marginTop: 4 }}>{sub}</div>}
        </div>
      </div>
      {children}
    </section>
  );
}
