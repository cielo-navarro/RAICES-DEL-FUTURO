import React, { useState } from 'react';
import { IconBoat, IconHeart, IconMapPin, IconUsers, IconBook } from './Icons';
import { MobileCarousel } from './MobileCarousel';

export const RiverJourney = ({ onDonateToStop }) => {
  const [activeStopIndex, setActiveStopIndex] = useState(1);

  const riverStops = [
    {
      id: 'zarpe',
      name: 'Puerto Bellavista Nanay (Iquitos)',
      river: 'Río Nanay · Km 0',
      time: 'Punto de Partida',
      badge: 'Centro Logístico',
      students: 'Hub de Acopio y Clasificación',
      teacher: 'Equipo de Voluntarios en Puerto',
      suppliesNeeded: 'Combustible fluvial, toldos impermeables y cajas selladas',
      quote: 'Desde aquí zarpan las embarcaciones con cargamentos de esperanza hacia las comunidades más apartadas.',
      image: '/images/rio-amazonas-aerea.jpg',
      distancePct: 6
    },
    {
      id: 'padre-cocha',
      name: 'Comunidad Nativa Padre Cocha',
      river: 'Río Nanay',
      time: '45 min en peque-peque',
      badge: 'Urgencia Alta',
      students: '280 escolares (Primaria y Secundaria)',
      teacher: 'Prof. Manuel Shahuano',
      suppliesNeeded: '35 mochilas impermeables, 120 cuadernos, lámparas solares',
      quote: 'Los niños navegan cada mañana en canoa. Verlos recibir sus libros es la mayor recompensa para un docente rural.',
      image: '/images/ninos-canoa-rio.jpg',
      distancePct: 24
    },
    {
      id: 'san-rafael',
      name: 'Comunidad Campesina San Rafael',
      river: 'Río Amazonas',
      time: '2.5 horas río abajo',
      badge: 'Urgencia Crítica',
      students: '195 estudiantes',
      teacher: 'Prof. Gladis Murayari',
      suppliesNeeded: '195 kits escolares integrales y 4 pizarras acrílicas',
      quote: 'Las inundaciones dañan los cuadernos. Necesitamos mochilas que mantengan los útiles secos.',
      image: '/images/escuela-rural-patio.jpg',
      distancePct: 44
    },
    {
      id: 'oran',
      name: 'Comunidad Ribereña Orán',
      river: 'Bajo Amazonas',
      time: '3.5 horas en lancha',
      badge: 'Rincón de Lectura',
      students: '220 niños y jóvenes',
      teacher: 'Prof. Jorge Inuma',
      suppliesNeeded: 'Cuentos infantiles ilustrados y enciclopedias amazónicas',
      quote: 'Impulsamos huertos escolares pero nos faltan libros de consulta para que los chicos investiguen.',
      image: '/images/ninos-abrazados-aldea.jpg',
      distancePct: 64
    },
    {
      id: 'dos-de-mayo',
      name: 'Caserío Dos de Mayo',
      river: 'Río Ucayali',
      time: '5 horas en motonave',
      badge: 'Escuela Unidocente',
      students: '140 escolares',
      teacher: 'Prof. Nery Tapullima',
      suppliesNeeded: 'Calzado escolar resistente, botiquín comunal y cuadernos',
      quote: 'Enseño a 6 grados en un solo salón de madera. Todo cuaderno y color aquí se cuida como un tesoro.',
      image: '/images/aula-rural-clases.jpg',
      distancePct: 82
    },
    {
      id: 'santa-rosa',
      name: 'Santa Rosa del Amazonas',
      river: 'Triple Frontera',
      time: '8 horas en deslizador',
      badge: 'Frontera Viva',
      students: '310 estudiantes',
      teacher: 'Prof. Carlos Pizango',
      suppliesNeeded: 'Material didáctico para ciencias, diccionarios y lupas',
      quote: 'Hacer patria en la frontera de Loreto es educar con dignidad a nuestros niños ribereños.',
      image: '/images/comunidad-bienvenida.webp',
      distancePct: 96
    }
  ];

  const currentStop = riverStops[activeStopIndex];

  return (
    <section id="ruta-fluvial" className="river-expedition section-padding">
      <div className="container">
        <div className="editorial-header on-dark">
          <div>
            <span className="editorial-kicker">02 · Mapa Fluvial Interactivo</span>
            <h2 className="editorial-title">
              La Ruta de la Esperanza <em>por el río</em>
            </h2>
          </div>
          <p className="editorial-lead">
            Selecciona cada puerto a lo largo de la expedición para seguir el recorrido de nuestras lanchas y conocer qué necesita cada escuela ribereña.
          </p>
        </div>

        {/* Interactive Nautical Track */}
        <div className="nautical-track">
          <div className="track-rail">
            <div className="track-progress" style={{ width: `${currentStop.distancePct}%` }} />
            <div className="track-boat" style={{ left: `${currentStop.distancePct}%` }}>
              <IconBoat size={18} />
            </div>
          </div>

          <MobileCarousel className="stops-row" itemCount={riverStops.length} theme="dark" slideWidth="62%">
            {riverStops.map((stop, idx) => (
              <button
                key={stop.id}
                type="button"
                className={`stop-node ${activeStopIndex === idx ? 'active' : ''}`}
                onClick={() => setActiveStopIndex(idx)}
              >
                <span className="node-index">0{idx + 1}</span>
                <span className="node-name">{stop.name.replace('Comunidad Nativa ', '').replace('Comunidad Campesina ', '').replace('Comunidad Ribereña ', '').replace('Caserío ', '')}</span>
                <span className="node-time">{stop.time}</span>
              </button>
            ))}
          </MobileCarousel>
        </div>

        {/* Field Dispatch Showcase */}
        <div className="dispatch-card">
          <div className="dispatch-photo">
            <img src={currentStop.image} alt={currentStop.name} />
            <div className="dispatch-photo-tag">
              <IconMapPin size={14} />
              <span>{currentStop.river} · {currentStop.time}</span>
            </div>
          </div>

          <div className="dispatch-body">
            <div className="dispatch-top">
              <span className="dispatch-badge">{currentStop.badge}</span>
              <span className="dispatch-coord">Parada 0{activeStopIndex + 1} / 06</span>
            </div>

            <h3 className="dispatch-title">{currentStop.name}</h3>
            <blockquote className="dispatch-quote">«{currentStop.quote}»</blockquote>

            <div className="dispatch-meta-grid">
              <div className="d-meta">
                <IconUsers size={16} />
                <div>
                  <small>Población Escolar</small>
                  <strong>{currentStop.students}</strong>
                </div>
              </div>
              <div className="d-meta">
                <IconBook size={16} />
                <div>
                  <small>Carga Prioritaria</small>
                  <strong>{currentStop.suppliesNeeded}</strong>
                </div>
              </div>
            </div>

            <div className="dispatch-footer">
              <span className="d-teacher">A cargo: <strong>{currentStop.teacher}</strong></span>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => onDonateToStop(currentStop)}
              >
                <IconHeart size={16} fill={true} />
                <span>Enviar ayuda a esta orilla</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .river-expedition {
          background: radial-gradient(ellipse at top right, #16422b 0%, #0a2014 55%, #07180f 100%);
          color: #ffffff;
        }

        .nautical-track {
          margin-bottom: 3rem;
        }
        .track-rail {
          position: relative;
          height: 6px;
          background: rgba(183, 240, 207, 0.16);
          border-radius: 999px;
          margin: 1.5rem 0 2rem;
        }
        .track-progress {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--c-sage), var(--c-gold-bright));
          transition: width 0.55s var(--ease);
        }
        .track-boat {
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 42px; height: 42px;
          border-radius: 50%;
          background: var(--c-gold-bright);
          color: var(--bg-jungle);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 24px rgba(247, 197, 72, 0.65);
          transition: left 0.55s var(--ease);
        }

        .stops-row {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.75rem;
        }
        @media (max-width: 1024px) { .stops-row { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 580px)  { .stops-row { grid-template-columns: repeat(2, 1fr); } }

        .stop-node {
          text-align: left;
          padding: 0.9rem 1rem;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(183, 240, 207, 0.14);
          color: rgba(255, 255, 255, 0.72);
          cursor: pointer;
          transition: all 0.3s var(--ease);
          display: flex; flex-direction: column; gap: 0.25rem;
        }
        .stop-node:hover {
          background: rgba(255, 255, 255, 0.09);
          border-color: rgba(183, 240, 207, 0.35);
          color: #ffffff;
        }
        .stop-node.active {
          background: var(--bg-ivory);
          border-color: var(--bg-ivory);
          color: var(--ink);
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.35);
        }
        .node-index {
          font-size: 0.7rem; font-weight: 800; color: var(--c-gold-bright);
        }
        .stop-node.active .node-index { color: var(--c-terracotta); }
        .node-name { font-weight: 700; font-size: 0.86rem; line-height: 1.25; }
        .node-time { font-size: 0.72rem; opacity: 0.7; }

        /* ── DISPATCH CARD ── */
        .dispatch-card {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          background: var(--bg-ivory);
          color: var(--ink);
          border-radius: 28px;
          overflow: hidden;
          box-shadow: var(--shadow-deep);
        }
        @media (max-width: 900px) { .dispatch-card { grid-template-columns: 1fr; } }

        .dispatch-photo { position: relative; min-height: 360px; }
        .dispatch-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .dispatch-photo-tag {
          position: absolute; bottom: 1.25rem; left: 1.25rem;
          display: inline-flex; align-items: center; gap: 0.45rem;
          background: rgba(7, 24, 15, 0.88);
          color: var(--c-mint);
          padding: 0.45rem 0.95rem;
          border-radius: 999px;
          font-size: 0.78rem; font-weight: 700;
        }

        .dispatch-body {
          padding: 2.8rem;
          display: flex; flex-direction: column; justify-content: space-between; gap: 1.25rem;
        }
        @media (max-width: 600px) { .dispatch-body { padding: 1.8rem; } }

        .dispatch-top { display: flex; justify-content: space-between; align-items: center; }
        .dispatch-badge {
          background: #fde8e4; color: var(--c-terracotta-dk);
          font-size: 0.75rem; font-weight: 800; padding: 0.3rem 0.85rem;
          border-radius: 999px;
        }
        .dispatch-coord {
          font-size: 0.78rem; font-weight: 800; color: var(--ink-soft); letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .dispatch-title { font-size: 2rem; color: var(--ink); line-height: 1.12; }
        .dispatch-quote {
          font-family: var(--font-h); font-style: italic;
          font-size: 1.08rem; color: var(--ink-muted); line-height: 1.55;
          border-left: 3px solid var(--c-gold); padding-left: 1rem;
        }

        .dispatch-meta-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;
          background: var(--bg-cream);
          padding: 1.1rem 1.25rem;
          border-radius: 16px;
          border: 1px solid var(--line-dark);
        }
        @media (max-width: 580px) { .dispatch-meta-grid { grid-template-columns: 1fr; } }

        .d-meta { display: flex; align-items: flex-start; gap: 0.65rem; }
        .d-meta svg { color: var(--c-emerald); margin-top: 3px; flex-shrink: 0; }
        .d-meta small { display: block; font-size: 0.72rem; color: var(--ink-soft); font-weight: 700; text-transform: uppercase; }
        .d-meta strong { font-size: 0.88rem; color: var(--ink); line-height: 1.35; display: block; }

        .dispatch-footer {
          display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;
          padding-top: 0.75rem; border-top: 1px solid var(--line-dark);
        }
        .d-teacher { font-size: 0.86rem; color: var(--ink-muted); }

        @media (max-width: 768px) {
          .nautical-track { margin-bottom: 1.35rem; }
          .track-rail { margin: 1rem 0 1.4rem; }
          .track-boat { width: 34px; height: 34px; }
          .stop-node { padding: 0.72rem 0.82rem; }
          .node-name { font-size: 0.78rem; }
          .node-time { font-size: 0.66rem; }
          .dispatch-card { border-radius: 20px; }
          .dispatch-photo { min-height: 215px; height: 215px; }
          .dispatch-photo-tag { font-size: 0.7rem; padding: 0.35rem 0.75rem; bottom: 0.75rem; left: 0.75rem; }
          .dispatch-body { padding: 1.25rem; gap: 0.85rem; }
          .dispatch-badge { font-size: 0.68rem; padding: 0.24rem 0.7rem; }
          .dispatch-coord { font-size: 0.7rem; }
          .dispatch-title { font-size: 1.32rem; }
          .dispatch-quote { font-size: 0.88rem; padding-left: 0.75rem; }
          .dispatch-meta-grid { padding: 0.85rem; gap: 0.65rem; }
          .d-meta small { font-size: 0.66rem; }
          .d-meta strong { font-size: 0.8rem; }
          .d-teacher { font-size: 0.78rem; }
        }
      `}</style>
    </section>
  );
};
