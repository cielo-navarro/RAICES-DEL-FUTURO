import React, { useState } from 'react';
import { COMMUNITIES } from '../data/mockData';
import { IconUsers, IconBoat, IconHeart, IconArrowRight } from './Icons';
import { MobileCarousel } from './MobileCarousel';

export const Communities = ({ onSelectCommunity, onDonateToCommunity }) => {
  const [selectedCuenca, setSelectedCuenca] = useState('all');

  const cuencas = [
    { id: 'all', label: 'Todas las cuencas' },
    { id: 'Río Nanay', label: 'Río Nanay' },
    { id: 'Río Amazonas', label: 'Río Amazonas' },
    { id: 'Río Ucayali', label: 'Río Ucayali' },
  ];

  const filteredCommunities = selectedCuenca === 'all'
    ? COMMUNITIES
    : COMMUNITIES.filter(c => c.cuenca.toLowerCase().includes(selectedCuenca.toLowerCase()));

  return (
    <section id="comunidades" className="communities-editorial section-padding">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="editorial-kicker">03 · Comunidades Aliadas</span>
            <h2 className="editorial-title">
              Escuelas rurales que <em>laten con fuerza</em>
            </h2>
          </div>
          <p className="editorial-lead">
            Cada caserío ribereño tiene su propia geografía, lengua y urgencias. Conoce sus escuelas y elige dónde sembrar tu apoyo hoy.
          </p>
        </div>

        {/* Basin Filter Pills */}
        <div className="basin-bar">
          {cuencas.map(c => (
            <button
              key={c.id}
              type="button"
              className={`basin-pill ${selectedCuenca === c.id ? 'active' : ''}`}
              onClick={() => setSelectedCuenca(c.id)}
            >
              <IconBoat size={14} />
              <span>{c.label}</span>
            </button>
          ))}
        </div>

        {/* Editorial Poster Grid / Mobile Carousel */}
        <MobileCarousel className="poster-grid" itemCount={filteredCommunities.length} theme="light" slideWidth="85%">
          {filteredCommunities.map(comm => (
            <article key={comm.id} className="poster-card">
              {/* Photo Stage */}
              <div className="poster-media" onClick={() => onSelectCommunity(comm)}>
                <img src={comm.image} alt={comm.name} loading="lazy" />
                <div className="poster-scrim" />

                <div className="poster-top-tags">
                  <span className="p-cuenca">{comm.cuenca}</span>
                  <span className={`p-urgency ${comm.urgency === 'Muy Alta' || comm.urgency === 'Alta' ? 'urgent' : ''}`}>
                    {comm.urgency}
                  </span>
                </div>

                <div className="poster-media-caption">
                  <span className="p-school">{comm.schoolName}</span>
                  <h3 className="p-name">{comm.name}</h3>
                  <div className="p-students">
                    <IconUsers size={14} />
                    <span>{comm.students}</span>
                  </div>
                </div>
              </div>

              {/* Manifest Drawer */}
              <div className="poster-manifest">
                <p className="p-desc">{comm.description}</p>

                <div className="p-needs-row">
                  {comm.mainNeeds.slice(0, 3).map((need, idx) => (
                    <span key={idx} className="p-need-chip">{need}</span>
                  ))}
                </div>

                <div className="p-meta-line">
                  <IconBoat size={14} />
                  <span>{comm.distance}</span>
                </div>

                <div className="p-actions">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onSelectCommunity(comm)}
                  >
                    <span>Ver lista</span>
                    <IconArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onDonateToCommunity(comm)}
                  >
                    <IconHeart size={14} fill={true} />
                    <span>Apoyar escuela</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </MobileCarousel>
      </div>

      <style>{`
        .communities-editorial {
          background-color: var(--c-white);
        }

        .basin-bar {
          display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;
          margin-bottom: 3rem;
        }
        @media (max-width: 768px) {
          .basin-bar {
            flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none;
            padding-bottom: 0.35rem; margin-bottom: 2rem;
          }
          .basin-bar::-webkit-scrollbar { display: none; }
          .basin-pill { flex: 0 0 auto; }
        }
        .basin-pill {
          display: inline-flex; align-items: center; gap: 0.45rem;
          padding: 0.65rem 1.3rem;
          border-radius: 999px;
          border: 1px solid var(--line-dark);
          background: var(--bg-ivory);
          color: var(--ink-muted);
          font-size: 0.86rem; font-weight: 700;
          cursor: pointer; transition: all 0.25s var(--ease);
        }
        .basin-pill:hover { border-color: var(--ink); color: var(--ink); }
        .basin-pill.active {
          background: var(--bg-forest); border-color: var(--bg-forest); color: #ffffff;
        }

        .poster-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        @media (max-width: 1080px) { .poster-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 680px)  { .poster-grid { grid-template-columns: 1fr; } }

        .poster-card {
          display: flex; flex-direction: column;
          border-radius: 24px;
          overflow: hidden;
          background: var(--bg-ivory);
          border: 1px solid var(--line-dark);
          transition: all 0.45s var(--ease);
        }
        .poster-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-editorial);
          border-color: rgba(35, 155, 86, 0.35);
        }

        .poster-media {
          position: relative;
          height: 310px;
          overflow: hidden;
          cursor: pointer;
        }
        .poster-media img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.8s var(--ease);
        }
        .poster-card:hover .poster-media img { transform: scale(1.07); }

        .poster-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(7,24,15,0.28) 0%, rgba(7,24,15,0.12) 38%, rgba(7,24,15,0.94) 100%);
        }

        .poster-top-tags {
          position: absolute; top: 1rem; left: 1rem; right: 1rem;
          display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;
        }
        .p-cuenca {
          background: rgba(7, 24, 15, 0.78);
          backdrop-filter: blur(8px);
          color: var(--c-mint);
          font-size: 0.72rem; font-weight: 700;
          padding: 0.3rem 0.75rem; border-radius: 999px;
          border: 1px solid rgba(183, 240, 207, 0.25);
        }
        .p-urgency {
          background: var(--c-gold-bright); color: var(--bg-jungle);
          font-size: 0.72rem; font-weight: 800;
          padding: 0.3rem 0.75rem; border-radius: 999px;
        }
        .p-urgency.urgent {
          background: var(--c-terracotta); color: #ffffff;
        }

        .poster-media-caption {
          position: absolute; bottom: 1.25rem; left: 1.25rem; right: 1.25rem;
          color: #ffffff;
        }
        .p-school {
          display: block; font-size: 0.74rem; font-weight: 700;
          color: var(--c-gold-bright); letter-spacing: 0.04em; margin-bottom: 0.25rem;
        }
        .p-name {
          font-size: 1.45rem; color: #ffffff; line-height: 1.15; margin-bottom: 0.45rem;
        }
        .p-students {
          display: inline-flex; align-items: center; gap: 0.4rem;
          font-size: 0.78rem; color: rgba(255, 255, 255, 0.85); font-weight: 600;
        }

        .poster-manifest {
          padding: 1.4rem 1.5rem 1.5rem;
          display: flex; flex-direction: column; flex-grow: 1; gap: 1rem;
        }
        .p-desc {
          font-size: 0.88rem; color: var(--ink-muted); line-height: 1.55;
        }
        .p-needs-row { display: flex; flex-wrap: wrap; gap: 0.35rem; }
        .p-need-chip {
          font-size: 0.74rem; font-weight: 700;
          background: var(--c-mint-soft); color: var(--bg-forest);
          padding: 0.25rem 0.6rem; border-radius: 6px;
        }
        .p-meta-line {
          display: flex; align-items: center; gap: 0.45rem;
          font-size: 0.78rem; color: var(--ink-soft); font-weight: 600;
          padding-top: 0.65rem; border-top: 1px solid var(--line-dark);
          margin-top: auto;
        }
        .p-actions {
          display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem;
        }
        .p-actions .btn {
          white-space: nowrap;
          padding: 0.65rem 0.75rem;
          font-size: 0.8rem;
        }
        @media (max-width: 768px) {
          .basin-pill { padding: 0.48rem 0.9rem; font-size: 0.76rem; }
          .poster-media { height: 225px; }
          .p-cuenca, .p-urgency { font-size: 0.68rem; padding: 0.25rem 0.65rem; }
          .p-school { font-size: 0.68rem; }
          .p-name { font-size: 1.15rem; }
          .p-students { font-size: 0.72rem; }
          .poster-manifest { padding: 1.05rem 1.1rem 1.15rem; gap: 0.7rem; }
          .p-desc { font-size: 0.8rem; line-height: 1.48; }
          .p-need-chip { font-size: 0.68rem; padding: 0.2rem 0.5rem; }
          .p-meta-line { font-size: 0.72rem; padding-top: 0.5rem; }
          .p-actions .btn { font-size: 0.74rem; padding: 0.56rem 0.6rem; }
        }
      `}</style>
    </section>
  );
};
