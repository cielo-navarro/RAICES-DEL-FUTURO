import React, { useState } from 'react';
import { IconCheck, IconArrowRight } from './Icons';
import { MobileCarousel } from './MobileCarousel';

export const Mission = ({ onOpenHelpModal }) => {
  const [narrativeMode, setNarrativeMode] = useState('respuesta'); // 'realidad' | 'respuesta'

  const chapters = [
    {
      num: '01',
      title: 'Equipamiento Escolar Digno',
      desc: 'Mochilas de lona impermeable, cuadernos resistentes a la humedad amazónica y libros ilustrados para estudiar sin límites.',
    },
    {
      num: '02',
      title: 'Acompañamiento Pedagógico',
      desc: 'Brigadas de voluntarios docentes y universitarios navegan hacia las escuelas rurales para dictar talleres de lectura y ciencia.',
    },
    {
      num: '03',
      title: 'Puentes Fluviales Directos',
      desc: 'Superamos de 2 a 8 horas de aislamiento en peque-peque llegando directamente a las cuencas del Nanay, Amazonas e Itaya.',
    },
    {
      num: '04',
      title: 'Identidad en Lengua Originaria',
      desc: 'Impulsamos literatura bilingüe Kukama y Kichwa junto a huertos escolares que fortalecen el orgullo por las raíces.',
    },
  ];

  return (
    <section id="mision" className="mission-editorial section-padding">
      <div className="container">
        {/* Asymmetric Editorial Header */}
        <div className="editorial-header">
          <div>
            <span className="editorial-kicker">01 · Nuestra Misión</span>
            <h2 className="editorial-title">
              Transformar la distancia en <em>oportunidades reales</em>
            </h2>
          </div>
          <p className="editorial-lead">
            En Loreto, la región más extensa del Perú, el río da vida pero también aísla. Trabajamos para que nacer en una comunidad ribereña nunca limite el futuro de un niño.
          </p>
        </div>

        {/* Magazine Photo + Interactive Manifesto Spread */}
        <div className="manifesto-spread">
          {/* Left: Framed Classroom Photo with Oversized 70% Stat */}
          <div className="manifesto-photo-col">
            <div className="arch-photo-card">
              <img src="/images/aula-rural-clases.jpg" alt="Aula rural multigrado en comunidad de Loreto" />
              <div className="photo-stat-overlay">
                <span className="stat-huge">70%</span>
                <p>de escuelas rurales de Loreto son multigrado o unidocentes</p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Narrative Switcher */}
          <div className="manifesto-text-col">
            <div className="manifesto-switcher">
              <button
                type="button"
                className={`sw-tab ${narrativeMode === 'respuesta' ? 'active-green' : ''}`}
                onClick={() => setNarrativeMode('respuesta')}
              >
                Nuestra Respuesta Comunal
              </button>
              <button
                type="button"
                className={`sw-tab ${narrativeMode === 'realidad' ? 'active-red' : ''}`}
                onClick={() => setNarrativeMode('realidad')}
              >
                La Realidad en Loreto
              </button>
            </div>

            {narrativeMode === 'respuesta' ? (
              <div className="manifesto-panel">
                <h3>El poder de sembrar junto a cada comunidad</h3>
                <p className="panel-intro">
                  <strong>RAÍCES DEL FUTURO</strong> no entrega ayuda asistencial pasajera: construye un modelo participativo con maestros rurales, padres de familia y voluntarios.
                </p>
                <ul className="panel-points green">
                  <li><span className="p-ico"><IconCheck size={14} /></span> Alianzas directas con los Apus (líderes comunales) y directores locales.</li>
                  <li><span className="p-ico"><IconCheck size={14} /></span> Materiales impermeabilizados pensados para la creciente y lluvia tropical.</li>
                  <li><span className="p-ico"><IconCheck size={14} /></span> Seguimiento nominal de matrícula y permanencia escolar todo el año.</li>
                </ul>
              </div>
            ) : (
              <div className="manifesto-panel">
                <h3>La brecha educativa que nos impulsa a actuar</h3>
                <p className="panel-intro">
                  Un solo docente enseña hasta 6 grados en un salón de madera sobre pilotes mientras las familias luchan contra el aislamiento geográfico.
                </p>
                <ul className="panel-points red">
                  <li><span className="p-ico">✕</span> De 2 a 8 horas navegando para llegar a una librería o centro de acopio.</li>
                  <li><span className="p-ico">✕</span> Economías de subsistencia donde un cuaderno resulta inalcanzable.</li>
                  <li><span className="p-ico">✕</span> Lluvias torrenciales que destruyen útiles sin protección impermeable.</li>
                </ul>
              </div>
            )}

            <div className="manifesto-quote">
              <p>«La educación es la semilla más fértil que podemos plantar en la Amazonía.»</p>
              <button type="button" className="btn btn-primary" onClick={onOpenHelpModal}>
                <span>Sumarme a la causa</span>
                <IconArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Architectural Numbered Chapters 01–04 */}
        <MobileCarousel className="chapters-strip" itemCount={chapters.length} theme="light" slideWidth="82%">
          {chapters.map((ch) => (
            <div key={ch.num} className="chapter-cell">
              <span className="chapter-num">{ch.num}</span>
              <h4 className="chapter-title">{ch.title}</h4>
              <p className="chapter-desc">{ch.desc}</p>
            </div>
          ))}
        </MobileCarousel>
      </div>

      <style>{`
        .mission-editorial {
          background-color: var(--bg-cream);
        }

        .manifesto-spread {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 4rem;
          align-items: center;
          margin-bottom: 5rem;
        }
        @media (max-width: 960px) {
          .manifesto-spread { grid-template-columns: 1fr; gap: 2.5rem; }
        }

        .arch-photo-card {
          position: relative;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: var(--shadow-editorial);
          aspect-ratio: 4 / 3.4;
          border: 1px solid var(--line-dark);
        }
        .arch-photo-card img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.8s var(--ease);
        }
        .arch-photo-card:hover img { transform: scale(1.04); }

        .photo-stat-overlay {
          position: absolute; bottom: 1.25rem; left: 1.25rem; right: 1.25rem;
          background: rgba(7, 24, 15, 0.9);
          backdrop-filter: blur(12px);
          color: #ffffff;
          padding: 1.25rem 1.5rem;
          border-radius: 18px;
          display: flex; align-items: center; gap: 1.2rem;
          border: 1px solid rgba(183, 240, 207, 0.25);
        }
        .stat-huge {
          font-family: var(--font-h); font-size: 3.1rem; font-weight: 800;
          color: var(--c-gold-bright); line-height: 1; flex-shrink: 0;
        }
        .photo-stat-overlay p {
          font-size: 0.88rem; color: rgba(255, 255, 255, 0.88); line-height: 1.4; font-weight: 500;
        }

        .manifesto-switcher {
          display: inline-flex;
          background: var(--bg-sand);
          padding: 0.35rem;
          border-radius: 999px;
          margin-bottom: 1.75rem;
          border: 1px solid var(--line-dark);
          flex-wrap: wrap;
        }
        .sw-tab {
          padding: 0.6rem 1.2rem;
          border-radius: 999px;
          border: none;
          background: transparent;
          font-size: 0.84rem;
          font-weight: 700;
          color: var(--ink-muted);
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .sw-tab.active-green { background: var(--bg-forest); color: #ffffff; }
        .sw-tab.active-red   { background: var(--c-terracotta); color: #ffffff; }

        .manifesto-panel h3 {
          font-size: 2rem; color: var(--ink); margin-bottom: 0.85rem; line-height: 1.15;
        }
        .panel-intro {
          font-size: 1rem; color: var(--ink-muted); line-height: 1.7; margin-bottom: 1.5rem;
        }
        .panel-points {
          list-style: none; display: flex; flex-direction: column; gap: 0.85rem;
          margin-bottom: 2.2rem;
        }
        .panel-points li {
          display: flex; align-items: flex-start; gap: 0.75rem;
          font-size: 0.95rem; color: var(--ink); line-height: 1.5;
        }
        .p-ico {
          width: 24px; height: 24px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.72rem; font-weight: 800; flex-shrink: 0; margin-top: 2px;
        }
        .panel-points.green .p-ico { background: var(--c-mint-soft); color: var(--c-emerald); }
        .panel-points.red .p-ico   { background: #fde8e4; color: var(--c-terracotta); }

        .manifesto-quote {
          border-top: 1px solid var(--line-dark);
          padding-top: 1.6rem;
          display: flex; align-items: center; justify-content: space-between; gap: 1.5rem;
          flex-wrap: wrap;
        }
        .manifesto-quote p {
          font-family: var(--font-h); font-style: italic;
          font-size: 1.18rem; color: var(--bg-forest); max-width: 360px; line-height: 1.4;
        }

        /* ── ARCHITECTURAL CHAPTERS ── */
        .chapters-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-top: 1px solid var(--line-dark);
          border-left: 1px solid var(--line-dark);
          background: var(--bg-ivory);
        }
        @media (max-width: 1024px) { .chapters-strip { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) {
          .manifesto-spread { gap: 1.6rem; margin-bottom: 2.2rem; }
          .arch-photo-card { border-radius: 20px; }
          .photo-stat-overlay { bottom: 0.75rem; left: 0.75rem; right: 0.75rem; padding: 0.75rem 0.95rem; gap: 0.75rem; border-radius: 14px; }
          .stat-huge { font-size: 2rem; }
          .photo-stat-overlay p { font-size: 0.74rem; line-height: 1.3; }
          .manifesto-switcher { margin-bottom: 1.1rem; }
          .sw-tab { padding: 0.48rem 0.85rem; font-size: 0.75rem; }
          .manifesto-panel h3 { font-size: 1.35rem; margin-bottom: 0.55rem; }
          .panel-intro { font-size: 0.88rem; line-height: 1.55; margin-bottom: 1rem; }
          .panel-points { gap: 0.65rem; margin-bottom: 1.35rem; }
          .panel-points li { font-size: 0.84rem; gap: 0.55rem; }
          .manifesto-quote { padding-top: 1.1rem; gap: 0.9rem; }
          .manifesto-quote p { font-size: 0.96rem; }
          .chapter-cell {
            border: 1px solid var(--line-dark);
            border-radius: 20px;
            background: var(--bg-ivory);
            padding: 1.35rem 1.2rem;
          }
          .chapter-num { font-size: 1.85rem; margin-bottom: 0.65rem; }
          .chapter-title { font-size: 1rem; }
          .chapter-desc { font-size: 0.8rem; }
        }

        .chapter-cell {
          padding: 2.4rem 1.8rem;
          border-right: 1px solid var(--line-dark);
          border-bottom: 1px solid var(--line-dark);
          transition: all 0.35s var(--ease);
        }
        .chapter-cell:hover {
          background: var(--bg-forest);
          color: #ffffff;
        }
        .chapter-num {
          display: block; font-family: var(--font-h); font-style: italic;
          font-size: 2.6rem; font-weight: 700; color: var(--c-emerald);
          line-height: 1; margin-bottom: 1.2rem;
          transition: color 0.3s ease;
        }
        .chapter-cell:hover .chapter-num { color: var(--c-gold-bright); }
        .chapter-title {
          font-size: 1.18rem; color: var(--ink); margin-bottom: 0.6rem;
          transition: color 0.3s ease;
        }
        .chapter-cell:hover .chapter-title { color: #ffffff; }
        .chapter-desc {
          font-size: 0.88rem; color: var(--ink-muted); line-height: 1.6;
          transition: color 0.3s ease;
        }
        .chapter-cell:hover .chapter-desc { color: rgba(255, 255, 255, 0.78); }
      `}</style>
    </section>
  );
};
