import React, { useState, useEffect } from 'react';
import { IconSprout, IconMenu, IconClose, IconHeart, IconArrowRight } from './Icons';

export const Navbar = ({ onOpenHelpModal, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#mision', label: 'Misión' },
    { href: '#ruta-fluvial', label: 'Ruta' },
    { href: '#comunidades', label: 'Comunidades' },
    { href: '#necesidades', label: 'Útiles' },
    { href: '#voluntariado', label: 'Voluntariado' },
    { href: '#donaciones', label: 'Donar' },
    { href: '#campanas', label: 'Campañas' },
    { href: '#resultados', label: 'Resultados' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header className={`nav-shell ${isScrolled ? 'is-floating' : ''} ${mobileMenuOpen ? 'menu-open' : ''}`}>
      {/* River journey scroll progress thread */}
      <div className="scroll-progress-track">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <div className={`nav-bar ${isScrolled ? 'floating-pill' : 'full-bar'}`}>
        <div className="nav-inner">
          {/* Brand */}
          <a href="#inicio" className="nav-brand" onClick={e => handleLinkClick(e, '#inicio')}>
            <div className="nav-emblem">
              <IconSprout size={20} />
            </div>
            <div className="nav-wordmark">
              <span className="wordmark-main">RAÍCES DEL FUTURO</span>
              <span className="wordmark-sub">Loreto · Amazonía</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={e => handleLinkClick(e, l.href)}
                className={`nav-item ${activeSection === l.href.replace('#', '') ? 'active' : ''}`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="nav-right">
            <button type="button" className="btn btn-gold btn-sm nav-cta" onClick={onOpenHelpModal}>
              <IconHeart size={14} fill={true} />
              <span>Quiero ayudar</span>
            </button>
            <button
              type="button"
              className="nav-burger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <IconClose size={20} /> : <IconMenu size={20} />}
              <span className="burger-label">{mobileMenuOpen ? 'Cerrar' : 'Menú'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Fullscreen Menu Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-overlay" role="dialog" aria-label="Menú principal móvil">
          <div className="mobile-drawer-head">
            <span className="drawer-eyebrow">Navegación · Raíces del Futuro</span>
            <p className="drawer-slogan">«Sembrando oportunidades, construyendo futuros»</p>
          </div>

          <div className="mobile-menu-list">
            {navLinks.map((l, idx) => {
              const isActive = activeSection === l.href.replace('#', '');
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={e => handleLinkClick(e, l.href)}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                >
                  <div className="m-link-left">
                    <span className="m-idx">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{l.label}</span>
                  </div>
                  <IconArrowRight size={16} className="m-arrow" />
                </a>
              );
            })}
          </div>

          <div className="mobile-drawer-footer">
            <button
              type="button"
              className="btn btn-gold btn-lg w-full"
              onClick={() => { setMobileMenuOpen(false); onOpenHelpModal(); }}
            >
              <IconHeart size={18} fill={true} />
              <span>Quiero ayudar ahora</span>
            </button>
          </div>
        </div>
      )}

      <style>{`
        .nav-shell {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 999;
          transition: padding 0.4s var(--ease);
          padding: 0;
        }
        .nav-shell.is-floating { padding: 0.75rem 1.5rem 0; }

        .scroll-progress-track {
          position: fixed; top: 0; left: 0; right: 0;
          height: 3px; background: rgba(255, 255, 255, 0.08);
          z-index: 1001;
        }
        .scroll-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--c-sage), var(--c-gold-bright), var(--c-terracotta));
          transition: width 0.1s linear;
        }

        .nav-bar {
          margin: 0 auto;
          transition: all 0.45s var(--ease);
        }
        .nav-bar.full-bar {
          max-width: 1320px;
          padding: 0 2.25rem;
          background: transparent;
        }
        .nav-bar.floating-pill {
          max-width: min(1240px, calc(100% - 2rem));
          padding: 0 1.35rem;
          background: rgba(7, 24, 15, 0.9);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(183, 240, 207, 0.2);
          border-radius: 999px;
          box-shadow: 0 20px 50px rgba(4, 15, 9, 0.45);
        }

        .nav-inner {
          display: flex; align-items: center; justify-content: space-between;
          height: 74px; gap: 1rem;
        }
        .floating-pill .nav-inner { height: 64px; }

        .nav-brand { display: flex; align-items: center; gap: 0.75rem; flex-shrink: 0; }
        .nav-emblem {
          width: 38px; height: 38px; border-radius: 50%;
          background: linear-gradient(135deg, var(--c-gold) 0%, var(--c-gold-bright) 100%);
          color: var(--bg-jungle);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 16px rgba(230, 168, 46, 0.35);
          flex-shrink: 0;
        }
        .wordmark-main {
          display: block; font-family: var(--font-h); font-weight: 800;
          font-size: 1.05rem; color: #ffffff; letter-spacing: -0.01em; line-height: 1.05;
        }
        .wordmark-sub {
          display: block; font-size: 0.64rem; font-weight: 700;
          color: var(--c-mint); text-transform: uppercase; letter-spacing: 0.12em;
        }

        .desktop-nav {
          display: flex; align-items: center; gap: 0.15rem;
        }
        @media (max-width: 1120px) { .desktop-nav { display: none; } }

        .nav-item {
          font-size: 0.82rem; font-weight: 600;
          color: rgba(255, 255, 255, 0.72);
          padding: 0.42rem 0.65rem; border-radius: 999px;
          white-space: nowrap;
          transition: all 0.25s ease;
        }
        @media (max-width: 1280px) {
          .nav-item { font-size: 0.76rem; padding: 0.38rem 0.5rem; }
          .wordmark-main { font-size: 0.96rem; }
        }
        .nav-item:hover { color: #ffffff; background: rgba(255, 255, 255, 0.1); }
        .nav-item.active {
          color: var(--bg-jungle);
          background: var(--c-mint);
          font-weight: 800;
        }

        .nav-right { display: flex; align-items: center; gap: 0.6rem; flex-shrink: 0; }
        .nav-cta { padding: 0.58rem 1.15rem; font-size: 0.82rem; }

        .nav-burger {
          display: none;
          background: rgba(247, 197, 72, 0.16);
          border: 1px solid rgba(247, 197, 72, 0.42);
          color: var(--c-gold-bright);
          border-radius: 999px;
          height: 40px;
          padding: 0 0.9rem;
          gap: 0.45rem;
          font-size: 0.82rem;
          font-weight: 800;
          cursor: pointer;
          align-items: center; justify-content: center;
          transition: all 0.25s ease;
        }
        .nav-burger:hover { background: rgba(247, 197, 72, 0.28); }
        @media (max-width: 1120px) { .nav-burger { display: inline-flex; } }

        /* ── MÓVIL: Header exclusivamente como barra de menú limpia ── */
        @media (max-width: 768px) {
          .nav-shell,
          .nav-shell.is-floating {
            padding: 0 !important;
            background: rgba(7, 24, 15, 0.94);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            border-bottom: 1px solid rgba(183, 240, 207, 0.18);
          }
          .nav-bar.full-bar,
          .nav-bar.floating-pill {
            max-width: 100%;
            padding: 0 1.1rem;
            border-radius: 0;
            border: none;
            background: transparent;
            box-shadow: none;
          }
          .nav-inner,
          .floating-pill .nav-inner {
            height: 62px;
          }
          .nav-cta {
            display: none;
          }
          .wordmark-main { font-size: 0.94rem; }
          .wordmark-sub  { font-size: 0.58rem; }
          .nav-emblem    { width: 34px; height: 34px; }
        }

        .mobile-overlay {
          position: fixed; inset: 0; top: 62px;
          background: linear-gradient(180deg, #07180f 0%, #0d2a1b 100%);
          padding: 1.4rem 1.25rem 2rem;
          display: flex; flex-direction: column; justify-content: space-between;
          overflow-y: auto; animation: fadeIn 0.22s ease-out;
          z-index: 998;
        }
        .mobile-drawer-head {
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(183, 240, 207, 0.15);
          margin-bottom: 0.5rem;
        }
        .drawer-eyebrow {
          display: block; font-size: 0.7rem; font-weight: 800;
          text-transform: uppercase; letter-spacing: 0.12em; color: var(--c-gold-bright);
          margin-bottom: 0.25rem;
        }
        .drawer-slogan {
          font-family: var(--font-h); font-style: italic;
          font-size: 0.92rem; color: rgba(255, 255, 255, 0.72);
        }

        .mobile-menu-list { display: flex; flex-direction: column; margin-bottom: 1.5rem; }
        .mobile-nav-link {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.8rem 0.65rem;
          border-bottom: 1px solid rgba(183, 240, 207, 0.1);
          font-family: var(--font-h); font-size: 1.22rem; color: rgba(255, 255, 255, 0.88);
          border-radius: 12px;
          transition: all 0.2s ease;
        }
        .mobile-nav-link.active {
          background: rgba(183, 240, 207, 0.14);
          color: var(--c-gold-bright);
        }
        .m-link-left { display: flex; align-items: baseline; gap: 0.85rem; }
        .m-idx { font-family: var(--font-b); font-size: 0.72rem; color: var(--c-gold-bright); font-weight: 800; }
        .m-arrow { opacity: 0.55; }
        .mobile-nav-link.active .m-arrow { opacity: 1; color: var(--c-gold-bright); }
        .mobile-drawer-footer { padding-top: 0.5rem; }
      `}</style>
    </header>
  );
};
