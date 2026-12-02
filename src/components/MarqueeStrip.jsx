import React from 'react';

export const MarqueeStrip = () => {
  const items = [
    'EXPEDICIÓN ACTIVA · RÍO NANAY',
    '3,420+ ESCOLARES EQUIPADOS EN LORETO',
    '18 COMUNIDADES RURALES CONECTADAS',
    'SEMBRANDO OPORTUNIDADES, CONSTRUYENDO FUTUROS',
    '12 BIBLIOTECAS FLOTANTES Y COMUNALES',
    'PRÓXIMO ZARPE · 15 ENERO 2027',
  ];

  return (
    <div className="editorial-ticker">
      <div className="ticker-track">
        {[...items, ...items, ...items].map((text, i) => (
          <span key={i} className="ticker-segment">
            <span className="ticker-label">{text}</span>
            <span className="ticker-star">✦</span>
          </span>
        ))}
      </div>

      <style>{`
        .editorial-ticker {
          background: var(--c-gold-bright);
          color: var(--bg-jungle);
          overflow: hidden;
          padding: 0.9rem 0;
          white-space: nowrap;
          border-top: 1px solid rgba(7, 24, 15, 0.15);
          border-bottom: 1px solid rgba(7, 24, 15, 0.15);
        }
        .ticker-track {
          display: inline-flex;
          align-items: center;
          animation: riverDrift 36s linear infinite;
        }
        .ticker-track:hover { animation-play-state: paused; }
        .ticker-segment {
          display: inline-flex;
          align-items: center;
          gap: 1.8rem;
          padding-right: 1.8rem;
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.14em;
        }
        @media (max-width: 768px) {
          .editorial-ticker { padding: 0.62rem 0; }
          .ticker-segment { font-size: 0.68rem; letter-spacing: 0.1em; gap: 1.1rem; padding-right: 1.1rem; }
        }
        .ticker-star { color: var(--c-terracotta-dk); font-size: 0.85rem; }
      `}</style>
    </div>
  );
};
