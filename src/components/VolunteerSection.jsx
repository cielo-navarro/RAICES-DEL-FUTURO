import React, { useState } from 'react';
import { IconHeart, IconCheck, IconSparkles, IconSprout, IconShield } from './Icons';

export const VolunteerSection = ({ onVolunteerSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    city: 'Iquitos',
    modality: 'presencial',
    area: 'pedagogia',
    availability: 'fines-de-semana',
    motivation: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.whatsapp.trim()) {
      setErrorMessage('Por favor completa Nombre, Correo y WhatsApp.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onVolunteerSuccess(formData);
      setFormData({
        fullName: '',
        email: '',
        whatsapp: '',
        city: 'Iquitos',
        modality: 'presencial',
        area: 'pedagogia',
        availability: 'fines-de-semana',
        motivation: ''
      });
    }, 550);
  };

  const getAreaLabel = (area) => {
    switch (area) {
      case 'pedagogia': return 'Talleres Pedagógicos y Lectura';
      case 'arte': return 'Arte y Expresión Infantil';
      case 'logistica': return 'Logística y Navegación Fluvial';
      case 'fotografia': return 'Fotografía y Comunicación';
      case 'salud': return 'Salud Básica y Emocional';
      default: return 'Alianzas y Difusión';
    }
  };

  return (
    <section id="voluntariado" className="volunteer-editorial section-padding">
      <div className="container">
        <div className="editorial-header on-dark">
          <div>
            <span className="editorial-kicker">05 · Voluntariado Amazónico</span>
            <h2 className="editorial-title">
              Únete a la tripulación <em>por el río</em>
            </h2>
          </div>
          <p className="editorial-lead">
            No necesitas experiencia previa en selva, solo vocación de servicio. Participa en expediciones fluviales en Loreto o colabora 100% en remoto.
          </p>
        </div>

        <div className="vol-split">
          {/* LEFT: Metallic/Embossed Live Passport Card */}
          <div className="vol-passport-col">
            <div className="passport-heading">
              <span className="pass-tag"><IconSparkles size={13} /> Vista en tiempo real</span>
              <h3>Tu Pasaporte Fluvial</h3>
              <p>Observa cómo cobra vida tu credencial oficial conforme llenas tus datos:</p>
            </div>

            <div className="passport-card">
              <div className="passport-foil-strip" />
              <div className="passport-head">
                <div className="pass-brand">
                  <div className="pass-seal"><IconSprout size={18} /></div>
                  <div>
                    <strong>RAÍCES DEL FUTURO</strong>
                    <span>Tripulación Loreto · Perú</span>
                  </div>
                </div>
                <span className="pass-year"><IconShield size={13} /> 2026</span>
              </div>

              <div className="passport-body">
                <div className="pass-avatar">
                  {formData.fullName ? formData.fullName.charAt(0).toUpperCase() : 'V'}
                </div>
                <div className="pass-details">
                  <small>Voluntario / Voluntaria</small>
                  <h4>{formData.fullName || 'Tu Nombre y Apellido'}</h4>
                  <div className="pass-grid">
                    <div>
                      <small>Sede</small>
                      <strong>{formData.city}</strong>
                    </div>
                    <div>
                      <small>Modalidad</small>
                      <strong>{formData.modality.toUpperCase()}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="passport-mission">
                <small>Misión asignada</small>
                <strong>{getAreaLabel(formData.area)}</strong>
              </div>

              <div className="passport-foot">
                <span>«Sembrando oportunidades»</span>
                <code>RDF-{Math.abs((formData.fullName.length * 97) % 9000 + 1000)}</code>
              </div>
            </div>

            <div className="vol-perks">
              <div className="v-perk"><IconCheck size={15} /> Constancia oficial de horas comunitarias</div>
              <div className="v-perk"><IconCheck size={15} /> Inducción de seguridad fluvial en Iquitos</div>
              <div className="v-perk"><IconCheck size={15} /> Convivencia directa con comunidades Kukama</div>
            </div>
          </div>

          {/* RIGHT: Clean High-Contrast Ivory Form */}
          <div className="vol-form-box">
            <h3>Postulación de Voluntariado</h3>
            <p className="vol-form-sub">Genera tu credencial al instante y coordina tu próxima campaña.</p>

            {errorMessage && <div className="vol-err">{errorMessage}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">Nombre y Apellidos *</label>
                <input
                  type="text" id="fullName" name="fullName" required
                  placeholder="Ej. Cielo Navarro" className="form-input"
                  value={formData.fullName} onChange={handleChange}
                />
              </div>

              <div className="form-2col">
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Correo electrónico *</label>
                  <input
                    type="email" id="email" name="email" required
                    placeholder="tu@correo.com" className="form-input"
                    value={formData.email} onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="whatsapp">WhatsApp *</label>
                  <input
                    type="tel" id="whatsapp" name="whatsapp" required
                    placeholder="+51 987 654 321" className="form-input"
                    value={formData.whatsapp} onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-2col">
                <div className="form-group">
                  <label className="form-label" htmlFor="city">Ciudad *</label>
                  <select id="city" name="city" className="form-select" value={formData.city} onChange={handleChange}>
                    <option value="Iquitos">Iquitos (Loreto)</option>
                    <option value="Nauta">Nauta (Loreto)</option>
                    <option value="Yurimaguas">Yurimaguas (Loreto)</option>
                    <option value="Lima">Lima Metropolitana</option>
                    <option value="Arequipa">Arequipa</option>
                    <option value="Trujillo">Trujillo</option>
                    <option value="Otra Ciudad Perú">Otra provincia del Perú</option>
                    <option value="Internacional">Fuera del Perú</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="modality">Modalidad *</label>
                  <select id="modality" name="modality" className="form-select" value={formData.modality} onChange={handleChange}>
                    <option value="presencial">Presencial en Loreto</option>
                    <option value="remoto">100% Remoto</option>
                    <option value="mixto">Mixto</option>
                  </select>
                </div>
              </div>

              <div className="form-2col">
                <div className="form-group">
                  <label className="form-label" htmlFor="area">Área de interés *</label>
                  <select id="area" name="area" className="form-select" value={formData.area} onChange={handleChange}>
                    <option value="pedagogia">Talleres Pedagógicos y Lectura</option>
                    <option value="arte">Arte, Música y Teatro Infantil</option>
                    <option value="logistica">Logística Fluvial y Acopio</option>
                    <option value="fotografia">Fotografía y Redes Sociales</option>
                    <option value="salud">Psicología y Salud Básica</option>
                    <option value="fondos">Alianzas y Donantes</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="availability">Disponibilidad *</label>
                  <select id="availability" name="availability" className="form-select" value={formData.availability} onChange={handleChange}>
                    <option value="fines-de-semana">Fines de semana</option>
                    <option value="campana-intensiva">Expediciones (3 a 5 días)</option>
                    <option value="horas-semanales">4 a 6 h / semana (Remoto)</option>
                    <option value="flexible">Horarios flexibles</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="motivation">¿Qué te inspira a sumarte?</label>
                <textarea
                  id="motivation" name="motivation" rows="2" className="form-textarea"
                  placeholder="Cuéntanos brevemente tu motivación o experiencia..."
                  value={formData.motivation} onChange={handleChange}
                />
              </div>

              <button type="submit" disabled={isSubmitting} className="btn btn-gold btn-lg w-full">
                <IconHeart size={18} fill={true} />
                <span>{isSubmitting ? 'Emitiendo credencial...' : 'Inscribirme y generar mi carné'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .volunteer-editorial {
          background: radial-gradient(circle at 15% 20%, #16422b 0%, #091d12 55%, #07180f 100%);
          color: #ffffff;
        }

        .vol-split {
          display: grid; grid-template-columns: 0.92fr 1.08fr;
          gap: 3.5rem; align-items: start;
        }
        @media (max-width: 960px) { .vol-split { grid-template-columns: 1fr; } }

        .passport-heading { margin-bottom: 1.5rem; }
        .pass-tag {
          display: inline-flex; align-items: center; gap: 0.4rem;
          background: rgba(247, 197, 72, 0.16); color: var(--c-gold-bright);
          border: 1px solid rgba(247, 197, 72, 0.35);
          padding: 0.3rem 0.85rem; border-radius: 999px;
          font-size: 0.74rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em;
          margin-bottom: 0.75rem;
        }
        .passport-heading h3 { font-size: 1.85rem; color: #ffffff; margin-bottom: 0.35rem; }
        .passport-heading p { font-size: 0.92rem; color: rgba(255, 255, 255, 0.7); }

        /* ── EMBOSSED PASSPORT CARD ── */
        .passport-card {
          position: relative;
          background: linear-gradient(145deg, #17442d 0%, #0b2416 100%);
          border: 1px solid rgba(247, 197, 72, 0.45);
          border-radius: 24px;
          padding: 1.75rem;
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.5);
          margin-bottom: 1.8rem;
          overflow: hidden;
        }
        .passport-foil-strip {
          position: absolute; top: 0; left: 0; right: 0; height: 5px;
          background: linear-gradient(90deg, var(--c-gold), var(--c-gold-bright), var(--c-sage));
        }

        .passport-head {
          display: flex; justify-content: space-between; align-items: center;
          padding-bottom: 1.1rem; margin-bottom: 1.25rem;
          border-bottom: 1px solid rgba(183, 240, 207, 0.15);
        }
        .pass-brand { display: flex; align-items: center; gap: 0.7rem; }
        .pass-seal {
          width: 38px; height: 38px; border-radius: 50%;
          background: linear-gradient(135deg, var(--c-gold), var(--c-gold-bright));
          color: var(--bg-jungle);
          display: flex; align-items: center; justify-content: center;
        }
        .pass-brand strong { display: block; font-family: var(--font-h); font-size: 0.98rem; color: #ffffff; }
        .pass-brand span { font-size: 0.7rem; color: var(--c-mint); }

        .pass-year {
          display: inline-flex; align-items: center; gap: 0.35rem;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 0.25rem 0.7rem; border-radius: 999px;
          font-size: 0.72rem; font-weight: 800; color: var(--c-gold-bright);
        }

        .passport-body { display: flex; gap: 1.2rem; align-items: center; margin-bottom: 1.2rem; }
        .pass-avatar {
          width: 66px; height: 66px; border-radius: 18px;
          background: linear-gradient(135deg, var(--c-gold-bright), var(--c-terracotta));
          color: var(--bg-jungle);
          font-family: var(--font-h); font-size: 2rem; font-weight: 800;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .pass-details small { display: block; font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--c-mint); }
        .pass-details h4 { font-size: 1.35rem; color: #ffffff; margin-bottom: 0.5rem; }
        .pass-grid { display: flex; gap: 1.5rem; }
        .pass-grid strong { font-size: 0.85rem; color: #ffffff; }

        .passport-mission {
          background: rgba(7, 24, 15, 0.55);
          border: 1px solid rgba(183, 240, 207, 0.16);
          padding: 0.8rem 1rem; border-radius: 12px;
          margin-bottom: 1.15rem;
        }
        .passport-mission small { display: block; font-size: 0.68rem; text-transform: uppercase; color: rgba(255, 255, 255, 0.55); }
        .passport-mission strong { font-size: 0.92rem; color: var(--c-gold-bright); }

        .passport-foot {
          display: flex; justify-content: space-between; align-items: center;
          font-size: 0.75rem; color: rgba(255, 255, 255, 0.6); font-style: italic;
        }
        .passport-foot code {
          font-style: normal; font-weight: 800; color: var(--c-mint);
          background: rgba(183, 240, 207, 0.12); padding: 0.2rem 0.55rem; border-radius: 6px;
        }

        .vol-perks { display: flex; flex-direction: column; gap: 0.65rem; }
        .v-perk {
          display: flex; align-items: center; gap: 0.65rem;
          font-size: 0.88rem; color: rgba(242, 247, 244, 0.85);
        }
        .v-perk svg { color: var(--c-gold-bright); flex-shrink: 0; }

        /* ── FORM BOX ── */
        .vol-form-box {
          background: var(--bg-ivory);
          color: var(--ink);
          border-radius: 26px;
          padding: 2.5rem;
          box-shadow: var(--shadow-deep);
        }
        @media (max-width: 600px) { .vol-form-box { padding: 1.75rem; } }
        .vol-form-box h3 { font-size: 1.7rem; color: var(--ink); margin-bottom: 0.3rem; }
        .vol-form-sub { font-size: 0.9rem; color: var(--ink-muted); margin-bottom: 1.6rem; }
        .vol-err {
          background: #fde8e4; color: #b42318; padding: 0.8rem 1rem;
          border-radius: 12px; font-size: 0.86rem; font-weight: 700; margin-bottom: 1.2rem;
        }
        .form-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        @media (max-width: 600px) { .form-2col { grid-template-columns: 1fr; } }
        @media (max-width: 768px) {
          .vol-split { gap: 1.8rem; }
          .passport-heading { margin-bottom: 1rem; }
          .pass-tag { font-size: 0.68rem; padding: 0.25rem 0.7rem; }
          .passport-heading h3 { font-size: 1.32rem; }
          .passport-heading p { font-size: 0.82rem; }
          .passport-card { padding: 1.15rem; border-radius: 18px; margin-bottom: 1.1rem; }
          .passport-head { padding-bottom: 0.8rem; margin-bottom: 0.9rem; }
          .pass-seal { width: 32px; height: 32px; }
          .pass-brand strong { font-size: 0.86rem; }
          .pass-brand span { font-size: 0.64rem; }
          .pass-year { font-size: 0.66rem; }
          .pass-avatar { width: 50px; height: 50px; font-size: 1.45rem; border-radius: 14px; }
          .pass-details h4 { font-size: 1.08rem; margin-bottom: 0.35rem; }
          .pass-grid { gap: 1rem; }
          .pass-grid strong { font-size: 0.78rem; }
          .passport-mission { padding: 0.65rem 0.85rem; margin-bottom: 0.85rem; }
          .passport-mission strong { font-size: 0.82rem; }
          .passport-foot { font-size: 0.68rem; }
          .v-perk { font-size: 0.8rem; }
          .vol-form-box { padding: 1.35rem; border-radius: 20px; }
          .vol-form-box h3 { font-size: 1.3rem; }
          .vol-form-sub { font-size: 0.82rem; margin-bottom: 1.1rem; }
        }
      `}</style>
    </section>
  );
};
