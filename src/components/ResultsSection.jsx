import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { IconCheck, IconClose } from './Icons';
import { MobileCarousel } from './MobileCarousel';

export const ResultsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activePhotoModal, setActivePhotoModal] = useState(null);
  const [beforeAfterMode, setBeforeAfterMode] = useState('despues');

  const galleryImages = [
    {
      url: '/images/ninos-canoa-rio.jpg',
      caption: 'Escolares navegando en canoa hacia su escuela rural en la cuenca del Nanay',
      community: 'Padre Cocha',
      span: 'bento-wide'
    },
    {
      url: '/images/aula-rural-clases.jpg',
      caption: 'Jornada de enseñanza en salón de madera multigrado de nuestra red rural',
      community: 'Dos de Mayo',
      span: ''
    },
    {
      url: '/images/comunidad-bienvenida.webp',
      caption: 'Cálida bienvenida comunitaria con carteles hechos a mano en Loreto',
      community: 'Santa Rosa',
      span: ''
    },
    {
      url: '/images/escuela-rural-patio.jpg',
      caption: 'Actividades educativas y recreativas en el patio de la escuela rural',
      community: 'San Rafael',
      span: ''
    },
    {
      url: '/images/rio-amazonas-aerea.jpg',
      caption: 'Vista aérea de las rutas fluviales amazónicas hacia los caseríos',
      community: 'Cuenca Amazonas',
      span: ''
    },
    {
      url: '/images/ninos-jugando-comunidad.jpg',
      caption: 'Cultura viva, deporte e identidad comunitaria junto a la escuela',
      community: 'Timicuro Grande',
      span: ''
    },
    {
      url: '/images/ninos-sonriendo-tronco.jpg',
      caption: 'Niños y niñas ribereños listos para aprender con nuevos materiales',
      community: 'Cuenca Nanay',
      span: ''
    },
    {
      url: '/images/ninos-abrazados-aldea.jpg',
      caption: 'Hermandad y alegría frente a las viviendas sobre pilotes de la comunidad',
      community: 'Orán',
      span: 'bento-wide'
    }
  ];

  return (
    <section id="resultados" className="results-editorial section-padding">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="editorial-kicker">08 · Resultados Reales</span>
            <h2 className="editorial-title">
              Sonrisas sembradas <em>en toda la Amazonía</em>
            </h2>
          </div>
          <p className="editorial-lead">
            Cada cifra representa a un escolar que permaneció en clases y a un maestro rural que comprobó que no camina solo.
          </p>
        </div>

        {/* Interactive Before / After Panel */}
        <div className="ba-panel">
          <div className="ba-bar">
            <h3>El antes y después en el aula rural</h3>
            <div className="ba-tabs">
              <button
                type="button"
                className={`ba-tab ${beforeAfterMode === 'antes' ? 'red' : ''}`}
                onClick={() => setBeforeAfterMode('antes')}
              >
                Realidad Anterior
              </button>
              <button
                type="button"
                className={`ba-tab ${beforeAfterMode === 'despues' ? 'green' : ''}`}
                onClick={() => setBeforeAfterMode('despues')}
              >
                Con Raíces del Futuro
              </button>
            </div>
          </div>

          <MobileCarousel className={`ba-grid ${beforeAfterMode}`} itemCount={4} theme="light" slideWidth="84%">
            {beforeAfterMode === 'antes' ? (
              <>
                <div className="ba-item red"><span>✕</span><div><strong>1 libro compartido entre 6 niños</strong><p>Turnos para copiar textos a mano en hojas sueltas.</p></div></div>
                <div className="ba-item red"><span>✕</span><div><strong>Útiles dañados por la lluvia</strong><p>Al navegar bajo chubascos, los cuadernos quedaban inservibles.</p></div></div>
                <div className="ba-item red"><span>✕</span><div><strong>Estudio con mecheros</strong><p>Humo tóxico y deserción nocturna en nivel secundaria.</p></div></div>
                <div className="ba-item red"><span>✕</span><div><strong>Aislamiento docente</strong><p>Maestros viajando horas por río costeando su propio material.</p></div></div>
              </>
            ) : (
              <>
                <div className="ba-item green"><span><IconCheck size={14} /></span><div><strong>Kits escolares individuales</strong><p>4 cuadernos, colores y lápices propios durante todo el año.</p></div></div>
                <div className="ba-item green"><span><IconCheck size={14} /></span><div><strong>Mochilas herméticas impermeables</strong><p>Cuadernos secos incluso en épocas de lluvia y creciente.</p></div></div>
                <div className="ba-item green"><span><IconCheck size={14} /></span><div><strong>Lámparas solares y rincones lectores</strong><p>Luz limpia para estudiar y más de 30 cuentos por aula.</p></div></div>
                <div className="ba-item green"><span><IconCheck size={14} /></span><div><strong>Brigadas pedagógicas fluviales</strong><p>Voluntarios acompañando a los maestros cada trimestre.</p></div></div>
              </>
            )}
          </MobileCarousel>
        </div>

        {/* National Geographic Bento Photo Exhibition */}
        <div className="bento-head">
          <h3>Crónica Fotográfica de Campo</h3>
          <span>Haz clic en cualquier fotografía para ampliar</span>
        </div>

        <MobileCarousel className="bento-gallery" itemCount={galleryImages.length} theme="light" slideWidth="84%">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              className={`bento-tile ${img.span}`}
              onClick={() => setActivePhotoModal(img)}
            >
              <img src={img.url} alt={img.caption} loading="lazy" />
              <div className="bento-scrim" />
              <span className="bento-loc">{img.community}</span>
              <p className="bento-cap">{img.caption}</p>
            </div>
          ))}
        </MobileCarousel>

        {/* Editorial Voices Showcase */}
        <div className="voices-stage">
          <div className="voices-left">
            <span className="voices-kicker">Voces desde el río</span>
            <blockquote className="voices-quote">
              “{TESTIMONIALS[activeTestimonial].quote}”
            </blockquote>
            <div className="voices-controls">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  className={`voice-pill ${activeTestimonial === idx ? 'active' : ''}`}
                  onClick={() => setActiveTestimonial(idx)}
                >
                  {t.name.split(' ').slice(0, 2).join(' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="voices-author-card">
            <img src={TESTIMONIALS[activeTestimonial].avatar} alt={TESTIMONIALS[activeTestimonial].name} />
            <div>
              <strong>{TESTIMONIALS[activeTestimonial].name}</strong>
              <span>{TESTIMONIALS[activeTestimonial].role}</span>
              <small>{TESTIMONIALS[activeTestimonial].community}</small>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {activePhotoModal && (
        <div className="modal-overlay" onClick={() => setActivePhotoModal(null)}>
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="lightbox-x" onClick={() => setActivePhotoModal(null)} aria-label="Cerrar">
              <IconClose size={22} />
            </button>
            <img src={activePhotoModal.url} alt={activePhotoModal.caption} />
            <div className="lightbox-meta">
              <span>{activePhotoModal.community}</span>
              <p>{activePhotoModal.caption}</p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .results-editorial { background-color: var(--bg-cream); }

        .ba-panel {
          background: var(--c-white);
          border: 1px solid var(--line-dark);
          border-radius: 26px;
          padding: 2.2rem;
          margin-bottom: 4.5rem;
          box-shadow: var(--shadow-sm);
        }
        .ba-bar {
          display: flex; align-items: center; justify-content: space-between;
          gap: 1rem; flex-wrap: wrap;
          padding-bottom: 1.5rem; margin-bottom: 1.8rem;
          border-bottom: 1px solid var(--line-dark);
        }
        .ba-bar h3 { font-size: 1.65rem; color: var(--ink); }
        .ba-tabs {
          display: inline-flex; background: var(--bg-cream);
          padding: 0.35rem; border-radius: 999px; border: 1px solid var(--line-dark);
        }
        .ba-tab {
          padding: 0.55rem 1.2rem; border-radius: 999px; border: none;
          background: transparent; font-size: 0.84rem; font-weight: 700;
          color: var(--ink-muted); cursor: pointer; transition: all 0.25s ease;
        }
        .ba-tab.red   { background: var(--c-terracotta); color: #ffffff; }
        .ba-tab.green { background: var(--bg-forest); color: #ffffff; }

        .ba-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.25rem; }
        @media (max-width: 720px) { .ba-grid { grid-template-columns: 1fr; } }
        .ba-item {
          display: flex; align-items: flex-start; gap: 0.9rem;
          padding: 1.15rem 1.3rem; border-radius: 16px;
        }
        .ba-item.red   { background: #fdf3f1; }
        .ba-item.green { background: var(--c-mint-soft); }
        .ba-item > span {
          width: 26px; height: 26px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 0.78rem; flex-shrink: 0; margin-top: 2px;
        }
        .ba-item.red > span   { background: #fad5ce; color: var(--c-terracotta-dk); }
        .ba-item.green > span { background: var(--bg-forest); color: #ffffff; }
        .ba-item strong { display: block; font-size: 0.98rem; color: var(--ink); margin-bottom: 0.2rem; }
        .ba-item p { font-size: 0.85rem; color: var(--ink-muted); line-height: 1.45; }

        /* ── BENTO GALLERY ── */
        .bento-head {
          display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 1rem;
          margin-bottom: 1.75rem;
        }
        .bento-head h3 { font-size: 2rem; color: var(--ink); }
        .bento-head span { font-size: 0.86rem; font-weight: 700; color: var(--c-emerald); }

        .bento-gallery {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 230px;
          gap: 1.1rem;
          margin-bottom: 4.5rem;
        }
        @media (max-width: 960px) { .bento-gallery { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 220px; } }
        @media (max-width: 768px) {
          .bento-tile { height: 270px; }
        }
        @media (max-width: 540px) { .bento-gallery { grid-template-columns: 1fr; grid-auto-rows: 240px; } }

        .bento-tile {
          position: relative; border-radius: 20px; overflow: hidden; cursor: pointer;
          border: 1px solid var(--line-dark);
        }
        .bento-wide { grid-column: span 2; }
        @media (max-width: 540px) { .bento-wide { grid-column: span 1; } }

        .bento-tile img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s var(--ease); }
        .bento-tile:hover img { transform: scale(1.07); }
        .bento-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 35%, rgba(7, 24, 15, 0.92) 100%);
        }
        .bento-loc {
          position: absolute; top: 0.9rem; left: 0.9rem;
          background: rgba(7, 24, 15, 0.82); color: var(--c-gold-bright);
          font-size: 0.72rem; font-weight: 800; padding: 0.28rem 0.75rem; border-radius: 999px;
        }
        .bento-cap {
          position: absolute; bottom: 0.9rem; left: 1rem; right: 1rem;
          color: #ffffff; font-size: 0.84rem; line-height: 1.38; font-weight: 500;
        }

        /* ── TESTIMONIAL STAGE ── */
        .voices-stage {
          background: var(--bg-forest);
          color: #ffffff;
          border-radius: 28px;
          padding: 3.2rem;
          display: grid;
          grid-template-columns: 1.35fr 0.65fr;
          gap: 3rem;
          align-items: center;
          box-shadow: var(--shadow-editorial);
        }
        @media (max-width: 860px) { .voices-stage { grid-template-columns: 1fr; padding: 2.2rem; gap: 2rem; } }
        @media (max-width: 768px) {
          .ba-panel { padding: 1.25rem; border-radius: 18px; margin-bottom: 2.5rem; }
          .ba-bar { padding-bottom: 1rem; margin-bottom: 1.15rem; }
          .ba-bar h3 { font-size: 1.22rem; }
          .ba-tab { padding: 0.45rem 0.85rem; font-size: 0.74rem; }
          .ba-item { padding: 0.95rem 1rem; }
          .ba-item strong { font-size: 0.88rem; }
          .ba-item p { font-size: 0.78rem; }
          .bento-head { margin-bottom: 1.1rem; }
          .bento-head h3 { font-size: 1.38rem; }
          .bento-head span { font-size: 0.76rem; }
          .bento-tile { height: 220px; border-radius: 16px; }
          .bento-loc { font-size: 0.66rem; padding: 0.22rem 0.6rem; }
          .bento-cap { font-size: 0.76rem; }
          .voices-stage { padding: 1.35rem; gap: 1.25rem; border-radius: 20px; }
          .voices-kicker { font-size: 0.68rem; margin-bottom: 0.6rem; }
          .voices-quote { font-size: 1rem; line-height: 1.48; margin-bottom: 1.15rem; }
          .voice-pill { font-size: 0.72rem; padding: 0.36rem 0.75rem; }
          .voices-author-card { padding: 1.15rem; border-radius: 16px; gap: 0.7rem; }
          .voices-author-card img { width: 62px; height: 62px; }
          .voices-author-card strong { font-size: 0.98rem; }
          .voices-author-card span { font-size: 0.74rem; }
          .voices-author-card small { font-size: 0.68rem; }
        }

        .voices-kicker {
          display: inline-block; font-size: 0.74rem; font-weight: 800;
          text-transform: uppercase; letter-spacing: 0.12em; color: var(--c-gold-bright);
          margin-bottom: 1rem;
        }
        .voices-quote {
          font-family: var(--font-h); font-style: italic;
          font-size: clamp(1.25rem, 2.2vw, 1.65rem); line-height: 1.45;
          color: #ffffff; margin-bottom: 1.8rem;
        }
        .voices-controls { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .voice-pill {
          padding: 0.45rem 1rem; border-radius: 999px;
          border: 1px solid rgba(183, 240, 207, 0.3);
          background: transparent; color: rgba(255, 255, 255, 0.75);
          font-size: 0.8rem; font-weight: 700; cursor: pointer;
          transition: all 0.2s ease;
        }
        .voice-pill.active {
          background: var(--c-gold-bright); border-color: var(--c-gold-bright); color: var(--bg-jungle);
        }

        .voices-author-card {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(183, 240, 207, 0.2);
          border-radius: 22px; padding: 1.75rem;
          display: flex; flex-direction: column; align-items: center; text-align: center; gap: 1rem;
        }
        .voices-author-card img {
          width: 84px; height: 84px; border-radius: 50%; object-fit: cover;
          border: 3px solid var(--c-gold-bright);
        }
        .voices-author-card strong { display: block; font-size: 1.15rem; color: #ffffff; }
        .voices-author-card span { display: block; font-size: 0.82rem; color: var(--c-mint); margin: 0.2rem 0; }
        .voices-author-card small { font-size: 0.76rem; color: rgba(255, 255, 255, 0.65); }

        /* Lightbox */
        .lightbox-box {
          background: var(--bg-jungle); border-radius: 24px; overflow: hidden;
          max-width: 860px; width: 100%; position: relative;
          border: 1px solid rgba(183, 240, 207, 0.25);
        }
        .lightbox-box img { width: 100%; max-height: 70vh; object-fit: contain; background: #000; }
        .lightbox-x {
          position: absolute; top: 1rem; right: 1rem;
          width: 40px; height: 40px; border-radius: 50%; border: none;
          background: rgba(255, 255, 255, 0.9); color: var(--ink);
          display: flex; align-items: center; justify-content: center; cursor: pointer;
        }
        .lightbox-meta { padding: 1.25rem 1.75rem; color: #ffffff; }
        .lightbox-meta span { font-size: 0.74rem; font-weight: 800; color: var(--c-gold-bright); text-transform: uppercase; }
        .lightbox-meta p { font-size: 1rem; margin-top: 0.25rem; }
      `}</style>
    </section>
  );
};
