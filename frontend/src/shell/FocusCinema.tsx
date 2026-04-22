import { JANSA_FONTS } from '../tokens';

interface FocusCinemaProps {
  show: boolean;
  on: boolean;
}

export default function FocusCinema({ show, on }: FocusCinemaProps) {
  if (!show) return null;
  return (
    <div style={{
      position:'fixed', inset: 0, zIndex: 500, pointerEvents:'none',
      animation:'focusCinemaRise 650ms cubic-bezier(.2,.7,.2,1) forwards',
    }}>
      <div style={{
        position:'absolute', inset:0,
        background: on
          ? 'radial-gradient(circle at 50% 50%, rgba(10,132,255,0.28) 0%, rgba(10,132,255,0.04) 40%, transparent 70%)'
          : 'radial-gradient(circle at 50% 50%, rgba(10,132,255,0.14) 0%, transparent 65%)',
        animation:'focusCinemaFade 650ms cubic-bezier(.2,.7,.2,1) forwards',
      }}/>
      <svg width="100%" height="100%" style={{ position:'absolute', inset:0 }}>
        <circle cx="50%" cy="50%" r="60" fill="none"
          stroke="rgba(10,132,255,0.55)" strokeWidth="1.5"
          style={{ transformOrigin:'center', animation:'focusCinemaRing 650ms cubic-bezier(.2,.7,.2,1) forwards' }}/>
        <circle cx="50%" cy="50%" r="120" fill="none"
          stroke="rgba(10,132,255,0.3)" strokeWidth="1"
          style={{ transformOrigin:'center', animation:'focusCinemaRing 700ms cubic-bezier(.2,.7,.2,1) 50ms forwards' }}/>
        <circle cx="50%" cy="50%" r="220" fill="none"
          stroke="rgba(10,132,255,0.15)" strokeWidth="1"
          style={{ transformOrigin:'center', animation:'focusCinemaRing 800ms cubic-bezier(.2,.7,.2,1) 100ms forwards' }}/>
      </svg>
      <div style={{
        position:'absolute', top:'50%', left:'50%',
        transform:'translate(-50%, -50%)',
        fontFamily: JANSA_FONTS.ui,
        fontSize: 14, fontWeight: 600, letterSpacing:'.22em',
        color: 'var(--accent)', textTransform: 'uppercase',
        animation:'focusCinemaLabel 650ms cubic-bezier(.2,.7,.2,1) forwards',
      }}>
        {on ? 'Focus · ON' : 'Focus · OFF'}
      </div>
    </div>
  );
}
