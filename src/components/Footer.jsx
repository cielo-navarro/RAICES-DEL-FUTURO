import React from 'react';
import { IconSprout, IconHeart, IconMapPin, IconPhone, IconMail, IconShield } from './Icons';

const currentYear = 2026;

export const Footer = ({ onOpenHelpModal }) => {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="editorial-footer">
      {/* Bold Pre-Footer Callout */}
      <div className="footer-callout">
        <div className="container callout-inner">
          <div>
            <span className="callout-tag">Loreto nos necesita hoy</span>
            <h3>Cada donación y cada hora voluntaria <em>cambia una historia</em></h3>
          </div>
          <button type="button" className="btn btn-gold btn-lg" onClick={onOpenHelpModal}>
            <IconHeart size={18} fill={true} />
            <span>Quiero ayudar ahora</span>
          </button>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="footer-main">
        <div className="container footer-grid">
          <div className="f-brand-col">
            <div className="f-logo">
              <div className="f-seal"><IconSprout size={20} /></div>
              <div>
                <strong>RAÍCES DEL FUTURO</strong>
                <span>«Sembrando oportunidades, construyendo futuros»</span>
              </div>
            </div>
            <p className="f-desc">
              Iniciativa solidaria orientada a reducir la desigualdad educativa en las comunidades rurales de Loreto, Perú. Conectamos corazones para que ningún niño amazónico deje de estudiar.
            </p>
            <div className="f-trust">
              <IconShield size={14} />
              <span>Auditoría comunal en cada entrega</span>
            </div>
          </div>

          <div className="f-col">
            <h5>Navegación</h5>
            <ul>
              {[
                ['#inicio', 'Inicio'],
                ['#mision', 'Nuestra Misión'],
                ['#ruta-fluvial', 'Ruta Fluvial'],
                ['#comunidades', 'Comunidades'],
                ['#necesidades', 'Útiles y Recursos'],
                ['#resultados', 'Resultados'],
              ].map(([href, label]) => (
                <li key={href}><a href={href} onClick={e => handleScrollTo(e, href)}>{label}</a></li>
              ))}
            </ul>
          </div>

          <div className="f-col">
            <h5>Participación</h5>
            <ul>
              {[
                ['#voluntariado', 'Inscripción de Voluntarios'],
                ['#donaciones', 'Donar Materiales'],
                ['#donaciones', 'Padrinazgo Escolar'],
                ['#campanas', 'Campañas Activas'],
                ['#contacto', 'Preguntas Frecuentes'],
              ].map(([href, label], idx) => (
                <li key={idx}><a href={href} onClick={e => handleScrollTo(e, href)}>{label}</a></li>
              ))}
            </ul>
          </div>

          <div className="f-col">
            <h5>Sede Loreto</h5>
            <div className="f-contact">
              <div><IconMapPin size={15} /><span>Jr. Putumayo N° 458, Iquitos</span></div>
              <div><IconPhone size={15} /><span>+51 982 451 092</span></div>
              <div><IconMail size={15} /><span>contacto@raicesdelfuturo.org.pe</span></div>
            </div>
          </div>
        </div>

        {/* Monumental Typographic Watermark */}
        <div className="container">
          <div className="footer-watermark">RAÍCES DEL FUTURO</div>
          <div className="footer-legal">
            <span>© {currentYear} RAÍCES DEL FUTURO · Loreto, Perú</span>
            <span>Amazonas · Nanay · Ucayali</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-callout {
          background: linear-gradient(120deg, var(--bg-moss) 0%, var(--bg-forest) 100%);
          padding: 3.5rem 0;
          border-top: 1px solid rgba(183, 240, 207, 0.2);
        }
        .callout-inner {
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap;
        }
        .callout-tag {
          display: block; font-size: 0.74rem; font-weight: 800;
          text-transform: uppercase; letter-spacing: 0.14em; color: var(--c-mint);
          margin-bottom: 0.5rem;
        }
        .callout-inner h3 {
          font-size: clamp(1.6rem, 3vw, 2.3rem); color: #ffffff; max-width: 640px;
        }
        .callout-inner em { color: var(--c-gold-bright); font-style: italic; }

        .footer-main {
          background: var(--bg-jungle);
          color: #ffffff;
          padding: 4.5rem 0 2.5rem;
        }
        .footer-grid {
          display: grid; grid-template-columns: 1.5fr 0.9fr 0.9fr 1fr;
          gap: 3rem; margin-bottom: 3.5rem;
        }
        @media (max-width: 980px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 580px) { .footer-grid { grid-template-columns: 1fr; gap: 2rem; } }

        .f-logo { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
        .f-seal {
          width: 38px; height: 38px; border-radius: 50%;
          background: linear-gradient(135deg, var(--c-gold), var(--c-gold-bright));
          color: var(--bg-jungle);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .f-logo strong { display: block; font-family: var(--font-h); font-size: 1.1rem; }
        .f-logo span { font-size: 0.75rem; color: var(--c-mint); font-style: italic; }
        .f-desc { font-size: 0.88rem; color: rgba(255, 255, 255, 0.58); line-height: 1.65; margin-bottom: 1.2rem; }
        .f-trust {
          display: inline-flex; align-items: center; gap: 0.45rem;
          background: rgba(183, 240, 207, 0.1); border: 1px solid rgba(183, 240, 207, 0.2);
          padding: 0.35rem 0.85rem; border-radius: 999px; font-size: 0.74rem; color: var(--c-mint);
        }

        .f-col h5 {
          font-size: 0.9rem; color: #ffffff; margin-bottom: 1.1rem;
          text-transform: uppercase; letter-spacing: 0.08em; font-family: var(--font-b); font-weight: 800;
        }
        .f-col ul { list-style: none; display: flex; flex-direction: column; gap: 0.65rem; }
        .f-col a { font-size: 0.86rem; color: rgba(255, 255, 255, 0.58); transition: color 0.2s ease; }
        .f-col a:hover { color: var(--c-gold-bright); }

        .f-contact { display: flex; flex-direction: column; gap: 0.75rem; }
        .f-contact div {
          display: flex; align-items: flex-start; gap: 0.55rem;
          font-size: 0.85rem; color: rgba(255, 255, 255, 0.65);
        }
        .f-contact svg { color: var(--c-gold-bright); margin-top: 2px; flex-shrink: 0; }

        .footer-watermark {
          font-family: var(--font-h);
          font-weight: 800;
          font-size: clamp(1.65rem, 8.2vw, 8.2rem);
          line-height: 0.92;
          letter-spacing: -0.04em;
          color: rgba(183, 240, 207, 0.07);
          text-align: center;
          padding: 1.5rem 0;
          border-top: 1px solid rgba(183, 240, 207, 0.1);
          user-select: none;
          overflow: hidden;
          max-width: 100%;
        }
        .footer-legal {
          display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(183, 240, 207, 0.1);
          font-size: 0.78rem; color: rgba(255, 255, 255, 0.42);
        }
        @media (max-width: 768px) {
          .footer-callout { padding: 2.2rem 0; }
          .callout-inner { gap: 1.25rem; }
          .callout-tag { font-size: 0.66rem; }
          .callout-inner h3 { font-size: 1.28rem; line-height: 1.2; }
          .footer-main { padding: 2.6rem 0 2rem; }
          .footer-grid { gap: 1.65rem; margin-bottom: 2rem; }
          .f-logo strong { font-size: 0.98rem; }
          .f-logo span { font-size: 0.68rem; }
          .f-desc { font-size: 0.8rem; line-height: 1.55; margin-bottom: 0.9rem; }
          .f-trust { font-size: 0.68rem; }
          .f-col h5 { font-size: 0.78rem; margin-bottom: 0.7rem; }
          .f-col a, .f-contact div { font-size: 0.8rem; }
          .footer-watermark { padding: 1rem 0; }
          .footer-legal { font-size: 0.7rem; gap: 0.5rem; }
        }
      `}</style>
    </footer>
  );
};
