import React, { useState, useEffect, useRef } from 'react';
import { IconHeart, IconArrowRight, IconSparkles, IconBoat, IconShield } from './Icons';
import { IMPACT_METRICS } from '../data/mockData';
import { MobileCarousel } from './MobileCarousel';

export const Hero = ({ onOpenHelpModal, onExploreCommunities, onQuickPledge }) => {
  const [counters, setCounters] = useState(IMPACT_METRICS.map(() => 0));
  const [pledgeAmount, setPledgeAmount] = useState(75);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;
    const targets = IMPACT_METRICS.map(m => {
      const num = parseFloat(m.number.replace(/[^0-9.]/g, ''));
      return isNaN(num) ? 0 : num;
    });
    const steps = 55;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      setCounters(targets.map(t => Math.round(t * eased)));
      if (step >= steps) clearInterval(timer);
    }, 28);
    return () => clearInterval(timer);
  }, []);

  const pledgePresets = [
    { amount: 35, label: 'Kit Escolar', impact: '4 cuadernos, lápices y colores resistentes a la humedad para 1 niño.' },
    { amount: 75, label: 'Mochila + Kit', impact: '1 mochila impermeable y útiles secos para navegar en canoa.' },
    { amount: 150, label: 'Padrinazgo', impact: 'Útiles de todo el año, 3 cuentos bilingües y calzado para 1 escolar.' },
    { amount: 450, label: 'Biblioteca', impact: '30 libros infantiles y estantería de madera para un aula rural.' },
  ];
  const currentPreset = pledgePresets.find(p => p.amount === pledgeAmount) || pledgePresets[1];

  const formatCounter = (metric, count) => {
    const raw = metric.number;
    const suffix = raw.match(/[^0-9]+$/)?.[0] ?? '';
    return `${count.toLocaleString('es-PE')}${suffix}`;
  };

  return (
    <section id="inicio" className="hero-editorial">
      {/* Atmospheric River Backdrop */}
      <div className="hero-backdrop-img" />
      <div className="hero-backdrop-vignette" />

      <div className="container hero-container">
        <div className="hero-main-grid">
          {/* LEFT: Monumental Editorial Copy */}
          <div className="hero-copy-col">
            <div className="hero-eyebrow">
              <span className="eyebrow-pulse" />
              <span>Loreto, Perú · Cuencas del Amazonas, Nanay y Ucayali</span>
            </div>

            <h1 className="hero-display-title">
              Sembrando{' '}
              <span className="title-italic-gold">oportunidades,</span>
              <br />
              construyendo futuros.
            </h1>

            <p className="hero-lead">
              Donde los caminos son ríos y las escuelas se sostienen sobre el agua,{' '}
              <strong>RAÍCES DEL FUTURO</strong> une a voluntarios, donantes e instituciones
              para llevar mochilas impermeables, libros y esperanza a la niñez amazónica.
            </p>

            <div className="hero-cta-row">
              <button type="button" className="btn btn-accent btn-lg hero-btn-main" onClick={onOpenHelpModal}>
                <IconHeart size={20} fill={true} />
                <span>Quiero ayudar</span>
              </button>
              <button type="button" className="btn btn-outline-light btn-lg" onClick={onExploreCommunities}>
                <span>Explorar comunidades</span>
                <IconArrowRight size={18} />
              </button>
            </div>

            <div className="hero-proof-row">
              <span className="proof-item"><IconShield size={15} /> Actas firmadas por los Apus</span>
              <span className="proof-sep">·</span>
              <span className="proof-item"><IconBoat size={15} /> Entrega fluvial directa</span>
            </div>
          </div>

          {/* RIGHT: Iconic Asymmetric Photo Triptych */}
          <div className="hero-triptych">
            {/* Primary Arched Portrait */}
            <div className="triptych-main-arch">
              <img
                src="/images/ninos-sonriendo-tronco.jpg"
                alt="Niños amazónicos de Loreto sonriendo juntos"
                className="triptych-img"
              />
              <div className="triptych-caption-bar">
                <span className="cap-loc">Loreto · Amazonía Viva</span>
                <p>«Cada cuaderno que cruza el río multiplica un sueño.»</p>
              </div>
            </div>

            {/* Tilted Secondary Photo: Canoe */}
            <div className="triptych-float-canoe">
              <img src="/images/ninos-canoa-rio.jpg" alt="Niños navegando en canoa hacia su escuela" />
              <div className="float-canoe-tag">
                <strong>Río Nanay</strong>
                <span>Camino a clases en canoa</span>
              </div>
            </div>

            {/* Compact Badge: Classroom */}
            <div className="triptych-float-class">
              <img src="/images/aula-rural-clases.jpg" alt="Aula rural amazónica" />
              <div>
                <span className="class-kicker">Impacto Directo</span>
                <strong>+3,420 Escolares</strong>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM DOCK: Animated Metrics + Tactile Quick Impact Simulator */}
        <div className="hero-dock">
          <MobileCarousel className="dock-metrics" itemCount={IMPACT_METRICS.length} theme="light" slideWidth="58%">
            {IMPACT_METRICS.map((m, idx) => (
              <div key={idx} className="dock-metric-item">
                <span className="dock-num">{formatCounter(m, counters[idx])}</span>
                <span className="dock-lbl">{m.label}</span>
              </div>
            ))}
          </MobileCarousel>

          <div className="dock-simulator">
            <div className="sim-top">
              <span className="sim-tag"><IconSparkles size={13} /> Simulador de Impacto</span>
              <span className="sim-price">S/. {pledgeAmount}</span>
            </div>
            <div className="sim-pills">
              {pledgePresets.map(p => (
                <button
                  key={p.amount}
                  type="button"
                  className={`sim-chip ${pledgeAmount === p.amount ? 'active' : ''}`}
                  onClick={() => setPledgeAmount(p.amount)}
                >
                  {p.label} · <strong>S/{p.amount}</strong>
                </button>
              ))}
            </div>
            <div className="sim-footer">
              <p>{currentPreset.impact}</p>
              <button type="button" className="btn btn-gold btn-sm" onClick={() => onQuickPledge(pledgeAmount)}>
                Apadrinar →
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-editorial {
          position: relative;
          min-height: 100vh;
          padding: clamp(92px, 11vh, 126px) 0 clamp(2.5rem, 5vh, 4rem);
          background-color: var(--bg-jungle);
          overflow: hidden;
          display: flex;
          align-items: center;
        }
        .hero-backdrop-img {
          position: absolute; inset: 0;
          background-image: url('/images/rio-amazonas-aerea.jpg');
          background-size: cover;
          background-position: center;
          opacity: 0.24;
          filter: saturate(1.15) contrast(1.05);
          transform: scale(1.03);
        }
        .hero-backdrop-vignette {
          position: absolute; inset: 0;
          background:
            radial-gradient(circle at 75% 30%, rgba(35, 155, 86, 0.22) 0%, transparent 55%),
            linear-gradient(105deg, rgba(7, 24, 15, 0.96) 0%, rgba(7, 24, 15, 0.85) 52%, rgba(7, 24, 15, 0.72) 100%),
            linear-gradient(180deg, rgba(7, 24, 15, 0.6) 0%, transparent 25%, #07180f 100%);
        }
        .hero-container { position: relative; z-index: 2; min-width: 0; width: 100%; }

        .hero-main-grid {
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: clamp(2rem, 4vw, 4.5rem);
          align-items: center;
          margin-bottom: clamp(2.2rem, 4vw, 4rem);
        }
        .hero-main-grid > * { min-width: 0; }
        @media (max-width: 1024px) {
          .hero-main-grid { grid-template-columns: 1fr; gap: 3.5rem; }
        }

        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 0.65rem;
          padding: 0.45rem 1rem;
          border-radius: 999px;
          background: rgba(183, 240, 207, 0.1);
          border: 1px solid rgba(183, 240, 207, 0.25);
          color: var(--c-mint);
          font-size: 0.78rem; font-weight: 700; letter-spacing: 0.05em;
          margin-bottom: 1.75rem;
        }
        .eyebrow-pulse {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--c-gold-bright);
          box-shadow: 0 0 12px var(--c-gold-bright);
          animation: pulseGlow 2s infinite;
        }

        .hero-display-title {
          font-size: clamp(2.9rem, 5.6vw, 5.1rem);
          font-weight: 800;
          color: #ffffff;
          line-height: 1.02;
          letter-spacing: -0.03em;
          margin-bottom: 1.6rem;
        }
        .title-italic-gold {
          font-style: italic;
          font-weight: 600;
          color: var(--c-gold-bright);
          position: relative;
          display: inline-block;
        }
        .title-italic-gold::after {
          content: '';
          position: absolute; left: 0; right: 0; bottom: 4px;
          height: 4px; border-radius: 999px;
          background: linear-gradient(90deg, var(--c-gold), var(--c-terracotta));
          opacity: 0.85;
        }

        .hero-lead {
          font-size: 1.12rem;
          line-height: 1.75;
          color: rgba(242, 247, 244, 0.8);
          max-width: 560px;
          margin-bottom: 2.3rem;
        }
        .hero-lead strong { color: var(--c-mint); font-weight: 700; }

        .hero-cta-row {
          display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;
          margin-bottom: 1.8rem;
        }
        .hero-btn-main { animation: pulseRing 2.6s infinite; }

        .hero-proof-row {
          display: flex; align-items: center; gap: 0.85rem; flex-wrap: wrap;
          font-size: 0.84rem; color: rgba(242, 247, 244, 0.65); font-weight: 600;
        }
        .proof-item { display: inline-flex; align-items: center; gap: 0.4rem; }
        .proof-item svg { color: var(--c-sage); }
        .proof-sep { opacity: 0.4; }

        /* ── TRIPTYCH RIGHT ── */
        .hero-triptych {
          position: relative;
          padding: 1rem 0 2rem;
        }
        .triptych-main-arch {
          position: relative;
          border-radius: 220px 220px 28px 28px;
          overflow: hidden;
          border: 3px solid rgba(247, 197, 72, 0.45);
          box-shadow: var(--shadow-deep);
          aspect-ratio: 4 / 4.6;
          max-width: 440px;
          margin-left: auto;
        }
        .triptych-img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.9s var(--ease);
        }
        .triptych-main-arch:hover .triptych-img { transform: scale(1.05); }

        .triptych-caption-bar {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 2.5rem 1.75rem 1.5rem;
          background: linear-gradient(180deg, transparent 0%, rgba(7, 24, 15, 0.94) 100%);
          color: #ffffff;
        }
        .cap-loc {
          display: inline-block; font-size: 0.7rem; font-weight: 800;
          text-transform: uppercase; letter-spacing: 0.1em;
          color: var(--c-gold-bright); margin-bottom: 0.3rem;
        }
        .triptych-caption-bar p {
          font-family: var(--font-h); font-style: italic;
          font-size: 1rem; color: #ffffff; line-height: 1.4;
        }

        .triptych-float-canoe {
          position: absolute;
          bottom: 0; left: -12px;
          width: 210px;
          background: var(--bg-ivory);
          padding: 0.55rem 0.55rem 0.75rem;
          border-radius: 16px;
          transform: rotate(-4deg);
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
          border: 1px solid rgba(255, 255, 255, 0.8);
          transition: transform 0.4s var(--ease);
          z-index: 3;
        }
        .triptych-float-canoe:hover { transform: rotate(0deg) translateY(-6px); }
        .triptych-float-canoe img {
          width: 100%; height: 118px; object-fit: cover; border-radius: 10px; margin-bottom: 0.5rem;
        }
        .float-canoe-tag strong { display: block; font-size: 0.85rem; color: var(--ink); line-height: 1.1; }
        .float-canoe-tag span { font-size: 0.72rem; color: var(--c-emerald); font-weight: 700; }

        .triptych-float-class {
          position: absolute;
          top: 28px; left: 10px;
          display: flex; align-items: center; gap: 0.75rem;
          background: rgba(13, 42, 27, 0.9);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(183, 240, 207, 0.25);
          padding: 0.65rem 1rem 0.65rem 0.65rem;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
          animation: floatSlow 5.5s ease-in-out infinite;
          z-index: 3;
        }
        .triptych-float-class img {
          width: 48px; height: 48px; border-radius: 10px; object-fit: cover;
        }
        .class-kicker {
          display: block; font-size: 0.66rem; text-transform: uppercase;
          letter-spacing: 0.08em; color: var(--c-mint); font-weight: 700;
        }
        .triptych-float-class strong { font-size: 0.96rem; color: #ffffff; }

        @media (max-width: 1024px) {
          .hero-triptych { max-width: 480px; width: 100%; margin: 0 auto; }
          .triptych-main-arch { margin: 0 auto; max-width: 400px; }
          .triptych-float-canoe { left: 0; }
          .triptych-float-class { left: 0; }
        }
        @media (max-width: 560px) {
          .triptych-float-canoe, .triptych-float-class { display: none; }
          .hero-cta-row { flex-direction: column; align-items: stretch; }
        }

        /* ── HERO BOTTOM DOCK ── */
        .hero-dock {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 2rem;
          background: var(--bg-ivory);
          border-radius: 26px;
          padding: 1.6rem 2rem;
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.45);
          align-items: center;
          width: 100%;
          max-width: 100%;
        }
        .hero-dock > * { min-width: 0; max-width: 100%; }
        @media (max-width: 980px) {
          .hero-dock { grid-template-columns: 1fr; padding: 1.5rem; }
        }

        .dock-metrics {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          padding-right: 1.5rem;
          border-right: 1px solid var(--line-dark);
        }
        @media (max-width: 980px) {
          .dock-metrics { border-right: none; border-bottom: 1px solid var(--line-dark); padding-right: 0; padding-bottom: 1.25rem; }
        }
        @media (max-width: 768px) {
          .hero-editorial { padding: 82px 0 3rem; min-height: auto; }
          .hero-main-grid { gap: 2rem; margin-bottom: 2rem; }
          .hero-eyebrow { font-size: 0.68rem; padding: 0.35rem 0.8rem; margin-bottom: 1rem; max-width: 100%; white-space: normal; }
          .hero-display-title { font-size: clamp(1.9rem, 7.8vw, 2.55rem); line-height: 1.05; margin-bottom: 0.95rem; overflow-wrap: break-word; }
          .hero-lead { font-size: 0.92rem; line-height: 1.58; margin-bottom: 1.4rem; }
          .hero-cta-row { margin-bottom: 1.15rem; gap: 0.75rem; }
          .hero-proof-row { font-size: 0.74rem; gap: 0.55rem; }
          .triptych-main-arch { max-width: 320px; aspect-ratio: 4 / 3.8; border-radius: 150px 150px 22px 22px; }
          .triptych-caption-bar { padding: 1.6rem 1.1rem 1rem; }
          .triptych-caption-bar p { font-size: 0.86rem; }
          .hero-dock { padding: 1.05rem; gap: 1rem; border-radius: 18px; }
          .dock-metrics { border-bottom: none; padding-bottom: 0.35rem; }
          .dock-metric-item {
            background: var(--bg-cream);
            border: 1px solid var(--line-dark);
            border-radius: 14px;
            padding: 0.8rem 0.9rem;
          }
          .dock-num { font-size: 1.55rem; }
          .dock-lbl { font-size: 0.7rem; }
          .sim-tag { font-size: 0.66rem; }
          .sim-price { font-size: 1.25rem; }
          .sim-pills {
            flex-wrap: nowrap;
            overflow-x: auto;
            scrollbar-width: none;
            padding-bottom: 0.2rem;
            max-width: 100%;
          }
          .sim-pills::-webkit-scrollbar { display: none; }
          .sim-chip { flex: 0 0 auto; font-size: 0.7rem; padding: 0.32rem 0.62rem; }
          .sim-footer p { font-size: 0.76rem; }
        }

        .dock-metric-item { display: flex; flex-direction: column; gap: 0.2rem; }
        .dock-num {
          font-family: var(--font-h); font-size: 2.1rem; font-weight: 800;
          color: var(--bg-forest); line-height: 1;
        }
        .dock-lbl { font-size: 0.78rem; font-weight: 700; color: var(--ink-muted); line-height: 1.3; }

        .dock-simulator { display: flex; flex-direction: column; gap: 0.7rem; }
        .sim-top { display: flex; align-items: center; justify-content: space-between; }
        .sim-tag {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.72rem; font-weight: 800; text-transform: uppercase;
          letter-spacing: 0.08em; color: var(--c-emerald);
        }
        .sim-price {
          font-family: var(--font-h); font-size: 1.55rem; font-weight: 800;
          color: var(--c-terracotta); line-height: 1;
        }
        .sim-pills { display: flex; gap: 0.4rem; flex-wrap: wrap; }
        .sim-chip {
          padding: 0.38rem 0.7rem; border-radius: 999px;
          border: 1px solid var(--line-dark); background: var(--bg-cream);
          font-size: 0.76rem; color: var(--ink); cursor: pointer;
          transition: all 0.2s ease;
        }
        .sim-chip.active {
          background: var(--bg-forest); border-color: var(--bg-forest); color: #ffffff;
        }
        .sim-footer {
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
        }
        .sim-footer p { font-size: 0.82rem; color: var(--ink-muted); line-height: 1.4; }
        @media (max-width: 560px) {
          .sim-footer { flex-direction: column; align-items: stretch; }
        }
      `}</style>
    </section>
  );
};
