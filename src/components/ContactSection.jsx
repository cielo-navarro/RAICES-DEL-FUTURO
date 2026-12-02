import React, { useState } from 'react';
import { FAQS } from '../data/mockData';
import { IconMail, IconPhone, IconMapPin, IconCheck } from './Icons';
import { MobileCarousel } from './MobileCarousel';

export const ContactSection = () => {
  const [openFaq, setOpenFaq] = useState('faq-1');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: 'informacion',
    message: ''
  });
  const [formSent, setFormSent] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      alert('Por favor completa todos los campos del formulario.');
      return;
    }
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setContactForm({ name: '', email: '', subject: 'informacion', message: '' });
    }, 4000);
  };

  return (
    <section id="contacto" className="contact-editorial section-padding">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="editorial-kicker">09 · Contacto y Dudas</span>
            <h2 className="editorial-title">
              Conversemos para <em>sembrar juntos</em>
            </h2>
          </div>
          <p className="editorial-lead">
            ¿Quieres coordinar una donación institucional, sumarte a un zarpe o registrar una nueva escuela rural en Loreto? Escríbenos directo.
          </p>
        </div>

        {/* Architectural 3-Column Info Strip / Mobile Carousel */}
        <MobileCarousel className="contact-strip" itemCount={3} theme="light" slideWidth="82%">
          <div className="c-cell">
            <div className="c-ico"><IconMapPin size={20} /></div>
            <div>
              <small>Sede Central Iquitos</small>
              <strong>Jr. Putumayo N° 458, Loreto</strong>
              <span>A 2 cuadras de la Plaza de Armas</span>
            </div>
          </div>
          <div className="c-cell">
            <div className="c-ico"><IconPhone size={20} /></div>
            <div>
              <small>WhatsApp y Coordinación</small>
              <strong>+51 982 451 092</strong>
              <span>Lunes a Sábado · 8:00 am – 7:00 pm</span>
            </div>
          </div>
          <div className="c-cell">
            <div className="c-ico"><IconMail size={20} /></div>
            <div>
              <small>Correo Institucional</small>
              <strong>contacto@raicesdelfuturo.org.pe</strong>
              <span>Respuesta garantizada en 24h</span>
            </div>
          </div>
        </MobileCarousel>

        <div className="contact-split">
          {/* Form */}
          <div className="c-form-box">
            <h3>Envíanos un mensaje</h3>
            <p className="c-sub">Alianzas, voluntariado, donaciones o prensa.</p>

            {formSent && (
              <div className="c-success">
                <IconCheck size={18} />
                <span>¡Mensaje recibido! Te responderemos muy pronto.</span>
              </div>
            )}

            <form onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label className="form-label">Nombre completo *</label>
                <input
                  type="text" required placeholder="Tu nombre y apellidos" className="form-input"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Correo electrónico *</label>
                <input
                  type="email" required placeholder="correo@ejemplo.com" className="form-input"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Asunto</label>
                <select
                  className="form-select" value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                >
                  <option value="informacion">Información general</option>
                  <option value="donacion-grande">Donación institucional o corporativa</option>
                  <option value="voluntariado">Consulta sobre voluntariado</option>
                  <option value="escuela">Registrar una escuela rural</option>
                  <option value="prensa">Prensa y difusión</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Mensaje *</label>
                <textarea
                  rows="4" required placeholder="Escribe aquí tu consulta o propuesta..." className="form-textarea"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-full">
                Enviar mensaje →
              </button>
            </form>
          </div>

          {/* FAQ Accordion */}
          <div className="faq-box">
            <h3>Preguntas Frecuentes</h3>
            <p className="c-sub">Todo sobre la logística fluvial, acopios y transparencia.</p>

            <div className="faq-list">
              {FAQS.map(faq => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id} className={`faq-row ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && <p className="faq-answer">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-editorial { background-color: var(--c-white); }

        .contact-strip {
          display: grid; grid-template-columns: repeat(3, 1fr);
          border: 1px solid var(--line-dark); border-radius: 22px;
          overflow: hidden; background: var(--bg-ivory); margin-bottom: 3.5rem;
        }
        @media (max-width: 860px) { .contact-strip { grid-template-columns: 1fr; } }

        .c-cell {
          display: flex; align-items: flex-start; gap: 1rem;
          padding: 1.8rem; border-right: 1px solid var(--line-dark);
        }
        .c-cell:last-child { border-right: none; }
        @media (max-width: 860px) {
          .c-cell { border-right: none; border-bottom: 1px solid var(--line-dark); }
          .c-cell:last-child { border-bottom: none; }
        }
        @media (max-width: 768px) {
          .c-cell {
            background: var(--bg-ivory);
            border: 1px solid var(--line-dark);
            border-radius: 18px;
          }
          .c-cell:last-child { border-bottom: 1px solid var(--line-dark); }
        }
        .c-ico {
          width: 44px; height: 44px; border-radius: 12px;
          background: var(--bg-forest); color: var(--c-gold-bright);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .c-cell small { display: block; font-size: 0.72rem; font-weight: 800; text-transform: uppercase; color: var(--c-emerald); }
        .c-cell strong { display: block; font-size: 1.04rem; color: var(--ink); margin: 0.15rem 0; }
        .c-cell span { font-size: 0.8rem; color: var(--ink-muted); }

        .contact-split {
          display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start;
        }
        @media (max-width: 900px) { .contact-split { grid-template-columns: 1fr; } }
        @media (max-width: 600px) { .c-form-box, .faq-box { padding: 1.4rem; } }

        .c-form-box, .faq-box {
          background: var(--bg-ivory); border: 1px solid var(--line-dark);
          border-radius: 24px; padding: 2.2rem;
        }
        .c-form-box h3, .faq-box h3 { font-size: 1.6rem; color: var(--ink); margin-bottom: 0.25rem; }
        .c-sub { font-size: 0.88rem; color: var(--ink-muted); margin-bottom: 1.6rem; }

        .c-success {
          display: flex; align-items: center; gap: 0.65rem;
          background: var(--c-mint-soft); color: var(--bg-forest);
          padding: 0.85rem 1rem; border-radius: 12px; font-weight: 700; font-size: 0.88rem;
          margin-bottom: 1.2rem;
        }

        .faq-list { display: flex; flex-direction: column; }
        .faq-row { border-bottom: 1px solid var(--line-dark); }
        .faq-row:last-child { border-bottom: none; }
        .faq-trigger {
          width: 100%; text-align: left; background: transparent; border: none;
          padding: 1.15rem 0; cursor: pointer;
          display: flex; justify-content: space-between; align-items: center; gap: 1rem;
          font-weight: 700; font-size: 0.96rem; color: var(--ink);
        }
        .faq-plus {
          width: 28px; height: 28px; border-radius: 50%;
          background: var(--c-white); border: 1px solid var(--line-dark);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; font-weight: 700; color: var(--bg-forest);
        }
        .faq-row.open .faq-plus { background: var(--bg-forest); color: #ffffff; border-color: var(--bg-forest); }
        .faq-answer {
          padding-bottom: 1.15rem; font-size: 0.88rem; color: var(--ink-muted); line-height: 1.6;
        }
        @media (max-width: 768px) {
          .c-cell { padding: 1.15rem; gap: 0.75rem; }
          .c-ico { width: 38px; height: 38px; }
          .c-cell small { font-size: 0.66rem; }
          .c-cell strong { font-size: 0.9rem; }
          .c-cell span { font-size: 0.74rem; }
          .contact-split { gap: 1.6rem; }
          .c-form-box, .faq-box { padding: 1.35rem; border-radius: 18px; }
          .c-form-box h3, .faq-box h3 { font-size: 1.25rem; }
          .c-sub { font-size: 0.8rem; margin-bottom: 1.1rem; }
          .faq-trigger { font-size: 0.86rem; padding: 0.88rem 0; }
          .faq-plus { width: 24px; height: 24px; font-size: 0.85rem; }
          .faq-answer { font-size: 0.8rem; line-height: 1.5; padding-bottom: 0.9rem; }
        }
      `}</style>
    </section>
  );
};
