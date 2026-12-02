import React, { useState } from 'react';
import { NEED_CATEGORIES, RESOURCE_NEEDS, COMMUNITIES } from '../data/mockData';
import { IconGift, IconHeart, IconPencil, IconBackpack, IconBook, IconSun, IconGraduation, IconBoat } from './Icons';
import { MobileCarousel } from './MobileCarousel';

export const NeedsCatalog = ({ onDonateItem }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filterCommunity, setFilterCommunity] = useState('all');

  const filteredResources = RESOURCE_NEEDS.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesCommunity = filterCommunity === 'all' ||
      resource.associatedCommunities.some(c => c.toLowerCase().includes(filterCommunity.toLowerCase())) ||
      resource.associatedCommunities.includes('Todas las 18 comunidades');
    return matchesCategory && matchesCommunity;
  });

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'pencil': return <IconPencil size={22} />;
      case 'backpack': return <IconBackpack size={22} />;
      case 'book': return <IconBook size={22} />;
      case 'sun': return <IconSun size={22} />;
      case 'graduation': return <IconGraduation size={22} />;
      case 'boat': return <IconBoat size={22} />;
      default: return <IconGift size={22} />;
    }
  };

  return (
    <section id="necesidades" className="needs-editorial section-padding">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="editorial-kicker">04 · Lista de Necesidades</span>
            <h2 className="editorial-title">
              Cada útil abre un <em>universo entero</em>
            </h2>
          </div>
          <p className="editorial-lead">
            Revisa en tiempo real el progreso de recolección por comunidad y apadrina cuadernos, mochilas impermeables, libros o combustible fluvial.
          </p>
        </div>

        {/* Control Bar */}
        <div className="manifest-controls">
          <div className="cat-pills">
            {NEED_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                className={`cat-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="comm-select-wrap">
            <label htmlFor="filter-comm">Comunidad:</label>
            <select
              id="filter-comm"
              className="form-select compact-select"
              value={filterCommunity}
              onChange={(e) => setFilterCommunity(e.target.value)}
            >
              <option value="all">Todas (18 escuelas)</option>
              {COMMUNITIES.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Supply Manifest Cards / Mobile Carousel */}
        <MobileCarousel className="supply-grid" itemCount={filteredResources.length} theme="light" slideWidth="84%">
          {filteredResources.map(res => {
            const pct = Math.min(100, Math.round((res.collected / res.goal) * 100));
            const isCritical = res.urgency === 'Crítica';

            return (
              <div key={res.id} className="supply-card">
                <div className="supply-top">
                  <div className="supply-icon">{getIcon(res.icon)}</div>
                  <div className="supply-badges">
                    <span className="cost-tag">{res.costEstimate}</span>
                    <span className={`urg-tag ${isCritical ? 'critical' : ''}`}>
                      {isCritical && <span className="crit-dot" />}
                      {res.urgency}
                    </span>
                  </div>
                </div>

                <h3 className="supply-title">{res.title}</h3>
                <p className="supply-desc">{res.description}</p>

                <div className="supply-meter">
                  <div className="meter-head">
                    <span><strong>{res.collected.toLocaleString()}</strong> / {res.goal.toLocaleString()} {res.unit}</span>
                    <span className="meter-pct">{pct}%</span>
                  </div>
                  <div className="meter-track">
                    <div className="meter-bar" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <div className="supply-dest">
                  <small>Destino fluvial:</small>
                  <div className="dest-row">
                    {res.associatedCommunities.map((c, idx) => (
                      <span key={idx} className="dest-pill">{c}</span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-accent btn-sm w-full supply-cta"
                  onClick={() => onDonateItem(res)}
                >
                  <IconHeart size={15} fill={true} />
                  <span>Apadrinar este recurso</span>
                </button>
              </div>
            );
          })}
        </MobileCarousel>

        {/* Bottom Physical Dropoff Banner */}
        <div className="acopio-banner">
          <div className="acopio-ico"><IconGift size={26} /></div>
          <div className="acopio-copy">
            <h4>¿Tienes útiles nuevos o libros infantiles listos para donar?</h4>
            <p>
              Recibimos donaciones físicas en nuestros centros de acopio en <strong>Iquitos</strong> y <strong>Lima</strong>. Nosotros impermeabilizamos cada paquete y lo embarcaremos contigo o nuestras brigadas.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .needs-editorial {
          background-color: var(--bg-cream);
        }

        .manifest-controls {
          display: flex; align-items: center; justify-content: space-between;
          gap: 1.25rem; flex-wrap: wrap;
          padding: 1.15rem 1.5rem;
          background: var(--bg-ivory);
          border: 1px solid var(--line-dark);
          border-radius: 20px;
          margin-bottom: 3rem;
        }
        .cat-pills { display: flex; flex-wrap: wrap; gap: 0.45rem; }
        @media (max-width: 768px) {
          .cat-pills { flex-wrap: nowrap; overflow-x: auto; width: 100%; scrollbar-width: none; padding-bottom: 0.25rem; }
          .cat-pills::-webkit-scrollbar { display: none; }
          .cat-pill { flex: 0 0 auto; }
        }
        .cat-pill {
          padding: 0.48rem 1rem; border-radius: 999px;
          border: 1px solid var(--line-dark); background: var(--c-white);
          font-size: 0.82rem; font-weight: 700; color: var(--ink-muted);
          cursor: pointer; transition: all 0.2s ease;
        }
        .cat-pill:hover { border-color: var(--ink); color: var(--ink); }
        .cat-pill.active { background: var(--bg-forest); border-color: var(--bg-forest); color: #ffffff; }

        .comm-select-wrap { display: flex; align-items: center; gap: 0.65rem; min-width: 0; }
        .comm-select-wrap label { font-size: 0.82rem; font-weight: 700; color: var(--ink); }
        .compact-select { padding: 0.5rem 0.9rem; min-width: 0; width: 210px; max-width: 100%; font-size: 0.85rem; }
        @media (max-width: 768px) {
          .comm-select-wrap { width: 100%; }
          .compact-select { width: 100%; flex: 1; }
        }

        .supply-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem; margin-bottom: 3.5rem;
        }
        @media (max-width: 1024px) { .supply-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px)  { .supply-grid { grid-template-columns: 1fr; } }

        .supply-card {
          background: var(--c-white);
          border: 1px solid var(--line-dark);
          border-radius: 22px;
          padding: 1.8rem;
          display: flex; flex-direction: column;
          transition: all 0.35s var(--ease);
        }
        .supply-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-editorial);
          border-color: rgba(35, 155, 86, 0.35);
        }

        .supply-top {
          display: flex; justify-content: space-between; align-items: flex-start;
          margin-bottom: 1.2rem;
        }
        .supply-icon {
          width: 48px; height: 48px; border-radius: 14px;
          background: var(--bg-forest); color: var(--c-mint);
          display: flex; align-items: center; justify-content: center;
        }
        .supply-badges { display: flex; flex-direction: column; align-items: flex-end; gap: 0.35rem; }
        .cost-tag {
          font-size: 0.74rem; font-weight: 800;
          background: var(--bg-cream); color: var(--ink);
          padding: 0.25rem 0.7rem; border-radius: 999px;
          border: 1px solid var(--line-dark);
        }
        .urg-tag {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.72rem; font-weight: 800;
          background: var(--c-mint-soft); color: var(--bg-forest);
          padding: 0.22rem 0.65rem; border-radius: 999px;
        }
        .urg-tag.critical { background: #fde8e4; color: #b42318; }
        .crit-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--c-terracotta);
          animation: pulseRing 1.8s infinite;
        }

        .supply-title { font-size: 1.25rem; color: var(--ink); margin-bottom: 0.55rem; line-height: 1.25; }
        .supply-desc { font-size: 0.88rem; color: var(--ink-muted); line-height: 1.55; margin-bottom: 1.25rem; flex-grow: 1; }

        .supply-meter {
          background: var(--bg-ivory); padding: 0.9rem 1rem;
          border-radius: 14px; border: 1px solid var(--line-dark);
          margin-bottom: 1.15rem;
        }
        .meter-head {
          display: flex; justify-content: space-between; align-items: center;
          font-size: 0.8rem; color: var(--ink-muted); margin-bottom: 0.45rem;
        }
        .meter-head strong { color: var(--ink); }
        .meter-pct { font-weight: 800; color: var(--c-emerald); }
        .meter-track { height: 8px; background: var(--bg-sand); border-radius: 999px; overflow: hidden; }
        .meter-bar {
          height: 100%; border-radius: 999px;
          background: linear-gradient(90deg, var(--c-emerald), var(--c-gold));
        }

        .supply-dest { margin-bottom: 1.35rem; }
        .supply-dest small {
          display: block; font-size: 0.7rem; font-weight: 800;
          text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-soft);
          margin-bottom: 0.4rem;
        }
        .dest-row { display: flex; flex-wrap: wrap; gap: 0.35rem; }
        .dest-pill {
          font-size: 0.74rem; font-weight: 600;
          background: var(--bg-cream); color: var(--ink);
          padding: 0.2rem 0.55rem; border-radius: 6px;
        }
        .supply-cta { margin-top: auto; }

        .acopio-banner {
          display: flex; align-items: center; gap: 1.75rem;
          background: var(--bg-forest); color: #ffffff;
          border-radius: 24px; padding: 2.2rem 2.6rem;
        }
        @media (max-width: 720px) { .acopio-banner { flex-direction: column; text-align: center; padding: 1.8rem; } }
        .acopio-ico {
          width: 60px; height: 60px; border-radius: 50%;
          background: var(--c-gold-bright); color: var(--bg-jungle);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .acopio-copy h4 { color: #ffffff; font-size: 1.35rem; margin-bottom: 0.35rem; }
        .acopio-copy p { color: rgba(255, 255, 255, 0.8); font-size: 0.96rem; line-height: 1.6; }
        .acopio-copy strong { color: var(--c-gold-bright); }
        @media (max-width: 768px) {
          .manifest-controls { padding: 0.85rem 1rem; border-radius: 16px; margin-bottom: 1.65rem; gap: 0.75rem; }
          .cat-pill { font-size: 0.74rem; padding: 0.4rem 0.8rem; }
          .comm-select-wrap label { font-size: 0.76rem; }
          .compact-select { font-size: 0.8rem; padding: 0.45rem 0.75rem; }
          .supply-card { padding: 1.2rem; border-radius: 18px; }
          .supply-icon { width: 40px; height: 40px; border-radius: 12px; }
          .cost-tag, .urg-tag { font-size: 0.68rem; padding: 0.2rem 0.58rem; }
          .supply-title { font-size: 1.04rem; }
          .supply-desc { font-size: 0.8rem; line-height: 1.48; margin-bottom: 0.9rem; }
          .supply-meter { padding: 0.7rem 0.85rem; margin-bottom: 0.9rem; }
          .meter-head { font-size: 0.74rem; }
          .dest-pill { font-size: 0.68rem; }
          .acopio-banner { padding: 1.35rem; gap: 0.95rem; border-radius: 18px; }
          .acopio-ico { width: 46px; height: 46px; }
          .acopio-copy h4 { font-size: 1.06rem; }
          .acopio-copy p { font-size: 0.82rem; line-height: 1.5; }
        }
      `}</style>
    </section>
  );
};
