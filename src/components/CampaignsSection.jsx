import React from 'react';
import { CAMPAIGNS } from '../data/mockData';
import { IconBoat, IconCalendar, IconHeart } from './Icons';
import { MobileCarousel } from './MobileCarousel';

export const CampaignsSection = ({ onParticipateCampaign }) => {
  const steps = [
    { step: '01', title: 'Recolección y Acopio', desc: 'Recepción y clasificación por grado escolar en Iquitos y Lima.' },
    { step: '02', title: 'Protección Tropical', desc: 'Empaquetado hermético impermeable contra lluvia y oleaje fluvial.' },
    { step: '03', title: 'Navegación Fluvial', desc: 'Zarpe en lanchas peque-peque junto a brigadas de voluntarios.' },
    { step: '04', title: 'Entrega y Talleres', desc: 'Entrega nominal al escolar, lectura compartida y acta con el Apu.' },
  ];

  return (
    <section id="campanas" className="campaigns-editorial section-padding">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="editorial-kicker">07 · Campañas Activas</span>
            <h2 className="editorial-title">
              De la ciudad al corazón de la selva: <em>cada entrega es fiesta</em>
            </h2>
          </div>
          <p className="editorial-lead">
            Sigue el ciclo completo de nuestras brigadas — desde el acopio hasta los talleres en comunidad — y únete a la próxima expedición.
          </p>
        </div>

        {/* 4-Step Editorial Process Strip / Mobile Carousel */}
        <MobileCarousel className="process-ribbon" itemCount={steps.length} theme="light" slideWidth="76%">
          {steps.map(st => (
            <div key={st.step} className="process-step">
              <span className="proc-num">{st.step}</span>
              <h4>{st.title}</h4>
              <p>{st.desc}</p>
            </div>
          ))}
        </MobileCarousel>

        {/* Campaigns Cards / Mobile Carousel */}
        <MobileCarousel className="camp-grid" itemCount={CAMPAIGNS.length} theme="light" slideWidth="85%">
          {CAMPAIGNS.map(camp => (
            <article key={camp.id} className="camp-card">
              <div className="camp-media">
                <img src={camp.image} alt={camp.title} loading="lazy" />
                <div className="camp-scrim" />
                <span className="camp-pill">{camp.status}</span>
                <span className="camp-pct-badge">{camp.progress}%</span>
              </div>

              <div className="camp-body">
                <div className="camp-dates">
                  <IconCalendar size={14} />
                  <span>{camp.dates}</span>
                </div>
                <h3 className="camp-title">{camp.title}</h3>
                <p className="camp-desc">{camp.description}</p>

                <div className="camp-route-box">
                  <IconBoat size={16} />
                  <div>
                    <strong>{camp.riverLocation}</strong>
                    <span>{camp.milestone}</span>
                  </div>
                </div>

                <div className="camp-bar-wrap">
                  <div className="camp-bar-track">
                    <div className="camp-bar-fill" style={{ width: `${camp.progress}%` }} />
                  </div>
                  <small>{camp.target}</small>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-sm w-full"
                  onClick={() => onParticipateCampaign(camp)}
                >
                  <IconHeart size={15} fill={true} />
                  <span>Sumarme a esta campaña</span>
                </button>
              </div>
            </article>
          ))}
        </MobileCarousel>
      </div>

      <style>{`
        .campaigns-editorial { background-color: var(--c-white); }

        .process-ribbon {
          display: grid; grid-template-columns: repeat(4, 1fr);
          background: var(--bg-cream);
          border: 1px solid var(--line-dark);
          border-radius: 22px;
          overflow: hidden;
          margin-bottom: 3.5rem;
        }
        @media (max-width: 900px) { .process-ribbon { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 540px) { .process-ribbon { grid-template-columns: 1fr; } }

        .process-step {
          padding: 2rem 1.6rem;
          border-right: 1px solid var(--line-dark);
        }
        .process-step:last-child { border-right: none; }
        @media (max-width: 900px) {
          .process-step:nth-child(2) { border-right: none; }
          .process-step { border-bottom: 1px solid var(--line-dark); }
        }
        @media (max-width: 768px) {
          .process-step {
            background: var(--bg-cream);
            border: 1px solid var(--line-dark);
            border-radius: 18px;
          }
        }
        .proc-num {
          display: block; font-family: var(--font-h); font-style: italic;
          font-size: 2rem; font-weight: 800; color: var(--c-terracotta);
          line-height: 1; margin-bottom: 0.75rem;
        }
        .process-step h4 { font-size: 1.08rem; color: var(--ink); margin-bottom: 0.4rem; }
        .process-step p { font-size: 0.85rem; color: var(--ink-muted); line-height: 1.5; }

        .camp-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        @media (max-width: 1024px) { .camp-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 680px)  { .camp-grid { grid-template-columns: 1fr; } }

        .camp-card {
          display: flex; flex-direction: column;
          background: var(--bg-ivory);
          border: 1px solid var(--line-dark);
          border-radius: 24px;
          overflow: hidden;
          transition: all 0.4s var(--ease);
        }
        .camp-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-editorial); }

        .camp-media { position: relative; height: 220px; overflow: hidden; }
        .camp-media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s var(--ease); }
        .camp-card:hover .camp-media img { transform: scale(1.06); }
        .camp-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(7,24,15,0.2) 0%, rgba(7,24,15,0.75) 100%);
        }
        .camp-pill {
          position: absolute; top: 1rem; left: 1rem;
          background: rgba(255, 255, 255, 0.94); color: var(--ink);
          font-size: 0.74rem; font-weight: 800; padding: 0.3rem 0.75rem; border-radius: 999px;
        }
        .camp-pct-badge {
          position: absolute; bottom: 0.9rem; right: 1rem;
          font-family: var(--font-h); font-size: 1.75rem; font-weight: 800;
          color: var(--c-gold-bright); line-height: 1;
        }

        .camp-body {
          padding: 1.6rem; display: flex; flex-direction: column; flex-grow: 1; gap: 0.85rem;
        }
        .camp-dates {
          display: inline-flex; align-items: center; gap: 0.4rem;
          font-size: 0.78rem; font-weight: 700; color: var(--c-emerald);
        }
        .camp-title { font-size: 1.3rem; color: var(--ink); line-height: 1.2; }
        .camp-desc { font-size: 0.88rem; color: var(--ink-muted); line-height: 1.55; flex-grow: 1; }

        .camp-route-box {
          display: flex; align-items: flex-start; gap: 0.65rem;
          background: var(--c-white); border: 1px solid var(--line-dark);
          padding: 0.8rem 0.95rem; border-radius: 12px;
        }
        .camp-route-box svg { color: var(--c-emerald); margin-top: 2px; flex-shrink: 0; }
        .camp-route-box strong { display: block; font-size: 0.82rem; color: var(--ink); }
        .camp-route-box span { font-size: 0.76rem; color: var(--ink-muted); }

        .camp-bar-wrap { margin-bottom: 0.4rem; }
        .camp-bar-track { height: 7px; background: var(--bg-sand); border-radius: 999px; overflow: hidden; margin-bottom: 0.4rem; }
        .camp-bar-fill { height: 100%; background: linear-gradient(90deg, var(--c-emerald), var(--c-gold)); border-radius: 999px; }
        .camp-bar-wrap small { font-size: 0.76rem; color: var(--ink-muted); line-height: 1.35; display: block; }
        @media (max-width: 768px) {
          .process-step { padding: 1.2rem 1.05rem; }
          .proc-num { font-size: 1.45rem; margin-bottom: 0.45rem; }
          .process-step h4 { font-size: 0.95rem; }
          .process-step p { font-size: 0.78rem; }
          .camp-media { height: 180px; }
          .camp-pill { font-size: 0.68rem; padding: 0.24rem 0.62rem; }
          .camp-pct-badge { font-size: 1.35rem; }
          .camp-body { padding: 1.15rem; gap: 0.65rem; }
          .camp-dates { font-size: 0.72rem; }
          .camp-title { font-size: 1.06rem; }
          .camp-desc { font-size: 0.8rem; line-height: 1.48; }
          .camp-route-box { padding: 0.65rem 0.8rem; }
          .camp-route-box strong { font-size: 0.76rem; }
          .camp-route-box span { font-size: 0.7rem; }
          .camp-bar-wrap small { font-size: 0.7rem; }
        }
      `}</style>
    </section>
  );
};
