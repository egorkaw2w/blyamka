import React from 'react';
import type { StarData, ConfettiPiece, ParticleData } from '../lib/types';

interface BackgroundProps {
  stars: StarData[];
  confetti: ConfettiPiece[];
  particles: ParticleData[];
}

export default function Background({ stars, confetti, particles }: BackgroundProps) {
  return (
    <>
      {/* Nebula blobs */}
      <div className="nebula nebula-1" />
      <div className="nebula nebula-2" />
      <div className="nebula nebula-3" />
      <div className="nebula nebula-4" />

      {/* Shooting stars */}
      <div className="shooting-star shooting-star-1" />
      <div className="shooting-star shooting-star-2" />
      <div className="shooting-star shooting-star-3" />

      {/* Stars */}
      {stars.map((s) => (
        <div
          key={s.id}
          className={`star${s.glow === 2 ? ' star-bright' : s.glow === 1 ? ' star-mid' : ''}`}
          style={
            {
              top: s.top,
              left: s.left,
              '--d': s.d,
              '--delay': s.delay,
              '--op': s.op,
              '--sz': s.sz,
              '--col': s.col,
            } as React.CSSProperties
          }
        />
      ))}

      {confetti.map((c) => (
        <div
          key={c.id}
          className="confetti-piece"
          style={
            {
              background: c.color,
              '--cx': c.cx,
              '--cr': c.cr,
              '--cdelay': c.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={
            {
              left: p.x,
              top: p.y,
              '--px': p.px,
              '--py': p.py,
            } as React.CSSProperties
          }
        />
      ))}
    </>
  );
}
