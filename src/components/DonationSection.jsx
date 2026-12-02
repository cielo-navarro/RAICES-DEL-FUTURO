import React, { useState } from 'react';
import { IconHeart, IconGift, IconCheck, IconShield } from './Icons';
import { MobileCarousel } from './MobileCarousel';

export const DonationSection = ({ onDonationRegistered, preselectedResource }) => {
  const [donationType, setDonationType] = useState('materiales');

  const [matForm, setMatForm] = useState({
    donorName: '',
    donorContact: '',
    itemType: preselectedResource ? preselectedResource.title : 'Kits de útiles escolares',
    quantity: '10 unidades',
    dropoffCity: 'Iquitos',
    notes: ''
  });

  const [selectedTier, setSelectedTier] = useState(75);
  const [customAmount, setCustomAmount] = useState('');
  const [isSuccessMessage, setIsSuccessMessage] = useState(false);
  const [copiedBank, setCopiedBank] = useState('');
  const [prevPreselected, setPrevPreselected] = useState(preselectedResource);

  if (preselectedResource !== prevPreselected) {
    setPrevPreselected(preselectedResource);
    const title = preselectedResource?.title || '';
    if (title.toLowerCase().includes('padrinazgo')) {
      setDonationType('economico');
      const match = title.match(/\d+/);
      if (match) {
        setSelectedTier(parseInt(match[0], 10));
        setCustomAmount('');
      }
    } else if (title) {
      setDonationType('materiales');
      setMatForm(prev => ({ ...prev, itemType: title, notes: `Destino sugerido: ${title}` }));
    }
  }

  const donationTiers = [
    {
      amount: 35,
      title: '1 Kit Escolar Integral',
      desc: '4 cuadernos A4, lápices 2B, regla, colores resistentes y tajador para 1 niño.'
    },
    {
      amount: 75,
      title: 'Mochila Impermeable + Kit',
      desc: 'Protege los libros durante los viajes en canoa bajo lluvias torrenciales.'
    },
    {
      amount: 150,
      title: 'Padrinazgo Anual Completo',
      desc: 'Útiles de todo el año, 3 cuentos bilingües, calzado resistente y tutoría.'
    },
    {
      amount: 450,
      title: '1 Rincón de Lectura Comunal',
      desc: 'Estantería de madera tratada, 30 libros infantiles y alfombra para aula rural.'
    }
  ];

  const handleCopyAccount = (text, name) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(name);
    setTimeout(() => setCopiedBank(''), 2500);
  };

  const handleMatSubmit = (e) => {
    e.preventDefault();
    if (!matForm.donorName.trim() || !matForm.donorContact.trim()) {
      alert('Por favor ingresa tu nombre y un contacto (teléfono o correo).');
      return;
    }
    setIsSuccessMessage(true);
    onDonationRegistered({ type: 'material', ...matForm });
    setTimeout(() => {
      setIsSuccessMessage(false);
      setMatForm({
        donorName: '',
        donorContact: '',
        itemType: 'Kits de útiles escolares',
        quantity: '10 unidades',
        dropoffCity: 'Iquitos',
        notes: ''
      });
    }, 4000);
  };

  const handleEcoSubmit = (e) => {
    e.preventDefault();
    const finalAmount = customAmount ? parseFloat(customAmount) : selectedTier;
    if (!matForm.donorName.trim() || !matForm.donorContact.trim()) {
      alert('Por favor ingresa tu nombre y teléfono para registrar tu constancia de donación.');
      return;
    }
    setIsSuccessMessage(true);
    onDonationRegistered({
      type: 'economico',
      amount: finalAmount,
      donorName: matForm.donorName,
      donorContact: matForm.donorContact
    });
    setTimeout(() => {
      setIsSuccessMessage(false);
      setCustomAmount('');
    }, 4000);
  };

  return (
    <section id="donaciones" className="donations-editorial section-padding">
      <div className="container">
        <div className="editorial-header">
          <div>
            <span className="editorial-kicker">06 · Donaciones y Padrinazgo</span>
            <h2 className="editorial-title">
              Convierte tu aporte en <em>educación viva</em>
            </h2>
          </div>
          <p className="editorial-lead">
            Trazabilidad y auditoría comunal en cada sol o material entregado. Elige donar útiles físicos o realizar un padrinazgo económico directo.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="don-switcher">
          <button
            type="button"
            className={`don-tab ${donationType === 'materiales' ? 'active' : ''}`}
            onClick={() => setDonationType('materiales')}
          >
            <IconGift size={19} />
            <span>Donar Materiales Físicos</span>
          </button>
          <button
            type="button"
            className={`don-tab ${donationType === 'economico' ? 'active' : ''}`}
            onClick={() => setDonationType('economico')}
          >
            <IconHeart size={19} fill={true} />
            <span>Aporte Económico / Padrinazgo</span>
          </button>
        </div>

        {preselectedResource?.title && (
          <div className="preselected-pill">
            <span>🎯 Selección actual: <strong>{preselectedResource.title}</strong></span>
          </div>
        )}

        {isSuccessMessage && (
          <div className="don-success">
            <span className="succ-ico"><IconCheck size={20} /></span>
            <div>
              <strong>¡Gracias por sembrar oportunidades en Loreto!</strong>
              <p>Hemos registrado tu compromiso. Un coordinador te contactará en breve para validar la entrega y enviarte tu reporte fotográfico.</p>
            </div>
          </div>
        )}

        {/* TAB 1: Materials */}
        {donationType === 'materiales' && (
          <div className="don-split">
            <div className="acopio-col">
              <h3>Puntos Oficiales de Acopio</h3>
              <p className="acopio-sub">
                Inventariamos, pesamos e impermeabilizamos cada donación antes del embarque fluvial.
              </p>

              <div className="dropoff-card">
                <div className="drop-head">
                  <span className="drop-city">Sede Central · Iquitos</span>
                  <span className="drop-open">Abierto</span>
                </div>
                <strong>Jr. Putumayo N° 458, Iquitos</strong>
                <p>A 2 cuadras de la Plaza de Armas · Lunes a Sábado: 8:30 am – 6:30 pm</p>
              </div>

              <div className="dropoff-card">
                <div className="drop-head">
                  <span className="drop-city">Almacén Aliado · Lima</span>
                  <span className="drop-open">Consolidado quincenal</span>
                </div>
                <strong>Av. Larco 812, Of. 402, Miraflores</strong>
                <p>Coordinación previa vía WhatsApp para consolidación aérea/fluvial hacia Loreto.</p>
              </div>

              <div className="trust-box">
                <IconShield size={20} />
                <div>
                  <strong>Acta Comunal Firmada</strong>
                  <p>Cada envío se entrega con acta firmada por el Apu de la comunidad y registro fotográfico.</p>
                </div>
              </div>
            </div>

            <div className="don-form-card">
              <h4>Registrar Entrega de Materiales</h4>
              <p className="df-sub">Genera tu guía de acopio en segundos.</p>

              <form onSubmit={handleMatSubmit}>
                <div className="form-group">
                  <label className="form-label">Nombre del donante o institución *</label>
                  <input
                    type="text" required placeholder="Ej. Familia Navarro" className="form-input"
                    value={matForm.donorName}
                    onChange={(e) => setMatForm({ ...matForm, donorName: e.target.value })}
                  />
                </div>

                <div className="form-2col">
                  <div className="form-group">
                    <label className="form-label">WhatsApp o Correo *</label>
                    <input
                      type="text" required placeholder="+51 987 654 321" className="form-input"
                      value={matForm.donorContact}
                      onChange={(e) => setMatForm({ ...matForm, donorContact: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Punto de acopio</label>
                    <select
                      className="form-select" value={matForm.dropoffCity}
                      onChange={(e) => setMatForm({ ...matForm, dropoffCity: e.target.value })}
                    >
                      <option value="Iquitos">Sede Iquitos (Jr. Putumayo)</option>
                      <option value="Lima">Punto Lima (Miraflores)</option>
                      <option value="Courier">Envío por Courier</option>
                    </select>
                  </div>
                </div>

                <div className="form-2col">
                  <div className="form-group">
                    <label className="form-label">Recurso a donar</label>
                    <select
                      className="form-select" value={matForm.itemType}
                      onChange={(e) => setMatForm({ ...matForm, itemType: e.target.value })}
                    >
                      {preselectedResource?.title && (
                        <option value={preselectedResource.title}>{preselectedResource.title}</option>
                      )}
                      <option value="Kits de útiles escolares">Kits de útiles escolares</option>
                      <option value="Cuadernos y lápices">Cuadernos A4 y lápices</option>
                      <option value="Mochilas impermeables">Mochilas impermeables</option>
                      <option value="Libros y cuentos infantiles">Libros y cuentos infantiles</option>
                      <option value="Material didáctico / juegos">Material didáctico</option>
                      <option value="Lámparas solares">Lámparas solares</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Cantidad estimada</label>
                    <input
                      type="text" placeholder="Ej. 15 kits, 5 mochilas" className="form-input"
                      value={matForm.quantity}
                      onChange={(e) => setMatForm({ ...matForm, quantity: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Notas o fecha estimada</label>
                  <textarea
                    rows="2" placeholder="Indica si necesitas recojo o día de entrega..." className="form-textarea"
                    value={matForm.notes}
                    onChange={(e) => setMatForm({ ...matForm, notes: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg w-full">
                  <IconGift size={18} />
                  <span>Confirmar registro de donación</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 2: Economic Sponsorship */}
        {donationType === 'economico' && (
          <div className="eco-flow">
            <MobileCarousel className="tickets-grid" itemCount={donationTiers.length} theme="light" slideWidth="78%">
              {donationTiers.map(tier => {
                const isSelected = selectedTier === tier.amount && !customAmount;
                return (
                  <div
                    key={tier.amount}
                    className={`impact-ticket ${isSelected ? 'selected' : ''}`}
                    onClick={() => { setSelectedTier(tier.amount); setCustomAmount(''); }}
                  >
                    <div className="ticket-price">S/. {tier.amount}</div>
                    <h4>{tier.title}</h4>
                    <p>{tier.desc}</p>
                    <span className="ticket-check">
                      {isSelected ? '✓ Monto seleccionado' : 'Seleccionar aporte'}
                    </span>
                  </div>
                );
              })}
            </MobileCarousel>

            <div className="custom-strip">
              <label htmlFor="custom-soles">¿Prefieres otro monto? Ingresa tu aporte en Soles:</label>
              <div className="custom-field">
                <span>S/.</span>
                <input
                  id="custom-soles" type="number" min="5" step="5" placeholder="Ej. 100"
                  value={customAmount} onChange={(e) => setCustomAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="eco-bottom">
              <div className="banks-col">
                <h4>Cuentas Oficiales (clic para copiar)</h4>
                <MobileCarousel className="bank-cards" itemCount={3} theme="light" slideWidth="84%">
                  <div className="bank-item yape" onClick={() => handleCopyAccount('982451092', 'Yape / Plin')}>
                    <div className="b-top">
                      <strong>Yape / Plin</strong>
                      <span>{copiedBank === 'Yape / Plin' ? '✓ Copiado' : 'Copiar'}</span>
                    </div>
                    <div className="b-num">982 451 092</div>
                    <small>Raíces del Futuro Loreto</small>
                  </div>

                  <div className="bank-item bcp" onClick={() => handleCopyAccount('31098451203018', 'BCP')}>
                    <div className="b-top">
                      <strong>BCP Soles</strong>
                      <span>{copiedBank === 'BCP' ? '✓ Copiado' : 'Copiar'}</span>
                    </div>
                    <div className="b-num">310-98451203-0-18</div>
                    <small>CCI: 002-310-009845120301-18</small>
                  </div>

                  <div className="bank-item bn" onClick={() => handleCopyAccount('04032198420', 'Banco de la Nación')}>
                    <div className="b-top">
                      <strong>Banco de la Nación</strong>
                      <span>{copiedBank === 'Banco de la Nación' ? '✓ Copiado' : 'Copiar'}</span>
                    </div>
                    <div className="b-num">04-032-198420</div>
                    <small>Cuenta corriente provincial</small>
                  </div>
                </MobileCarousel>
              </div>

              <div className="don-form-card">
                <h4>Notificar mi aporte</h4>
                <p className="df-sub">Recibe tu constancia y fotos de la entrega escolar.</p>
                <form onSubmit={handleEcoSubmit}>
                  <div className="form-group">
                    <label className="form-label">Nombre o institución *</label>
                    <input
                      type="text" required placeholder="Tu nombre completo" className="form-input"
                      value={matForm.donorName}
                      onChange={(e) => setMatForm({ ...matForm, donorName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">WhatsApp o Correo *</label>
                    <input
                      type="text" required placeholder="+51 987 654 321 o correo" className="form-input"
                      value={matForm.donorContact}
                      onChange={(e) => setMatForm({ ...matForm, donorContact: e.target.value })}
                    />
                  </div>
                  <div className="pledge-total">
                    <span>Total que apadrinas:</span>
                    <strong>S/. {customAmount ? customAmount : selectedTier}</strong>
                  </div>
                  <button type="submit" className="btn btn-accent btn-lg w-full">
                    <IconHeart size={18} fill={true} />
                    <span>Registrar mi aporte solidario</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .donations-editorial { background-color: var(--bg-cream); }

        .don-switcher {
          display: inline-flex; flex-wrap: wrap; gap: 0.5rem;
          background: var(--bg-sand); padding: 0.45rem; border-radius: 999px;
          border: 1px solid var(--line-dark); margin-bottom: 2rem;
        }
        .don-tab {
          display: inline-flex; align-items: center; gap: 0.55rem;
          padding: 0.8rem 1.5rem; border-radius: 999px; border: none;
          background: transparent; font-size: 0.92rem; font-weight: 700;
          color: var(--ink-muted); cursor: pointer; transition: all 0.25s ease;
        }
        .don-tab.active {
          background: var(--bg-forest); color: #ffffff;
          box-shadow: 0 6px 20px rgba(13, 42, 27, 0.25);
        }

        .preselected-pill {
          background: var(--c-mint-soft); border: 1px solid rgba(35,155,86,0.3);
          color: var(--bg-forest); padding: 0.7rem 1.2rem; border-radius: 14px;
          font-size: 0.9rem; margin-bottom: 2rem; display: inline-block;
        }

        .don-success {
          display: flex; align-items: center; gap: 1rem;
          background: var(--bg-forest); color: #ffffff;
          padding: 1.4rem 1.8rem; border-radius: 18px; margin-bottom: 2.5rem;
        }
        .succ-ico {
          width: 40px; height: 40px; border-radius: 50%;
          background: var(--c-gold-bright); color: var(--bg-jungle);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .don-success p { color: rgba(255, 255, 255, 0.82); font-size: 0.9rem; }

        .don-split, .eco-bottom {
          display: grid; grid-template-columns: 0.92fr 1.08fr; gap: 2.5rem; align-items: start;
        }
        .don-split > *, .eco-bottom > * { min-width: 0; }
        @media (max-width: 920px) { .don-split, .eco-bottom { grid-template-columns: 1fr; } }
        @media (max-width: 600px) { .don-form-card { padding: 1.4rem; } }

        .acopio-col h3, .banks-col h4 { font-size: 1.6rem; color: var(--ink); margin-bottom: 0.4rem; }
        .acopio-sub { font-size: 0.95rem; color: var(--ink-muted); margin-bottom: 1.5rem; }

        .dropoff-card {
          background: var(--c-white); border: 1px solid var(--line-dark);
          border-radius: 18px; padding: 1.25rem 1.4rem; margin-bottom: 1rem;
        }
        .drop-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem; }
        .drop-city { font-size: 0.75rem; font-weight: 800; text-transform: uppercase; color: var(--c-emerald); }
        .drop-open { font-size: 0.72rem; font-weight: 700; background: var(--c-mint-soft); color: var(--bg-forest); padding: 0.2rem 0.6rem; border-radius: 999px; }
        .dropoff-card strong { display: block; font-size: 1.05rem; color: var(--ink); margin-bottom: 0.2rem; }
        .dropoff-card p { font-size: 0.85rem; color: var(--ink-muted); }

        .trust-box {
          display: flex; gap: 0.85rem; align-items: flex-start;
          background: var(--bg-forest); color: #ffffff;
          padding: 1.25rem 1.4rem; border-radius: 18px; margin-top: 1.25rem;
        }
        .trust-box svg { color: var(--c-gold-bright); flex-shrink: 0; margin-top: 2px; }
        .trust-box strong { display: block; font-size: 0.95rem; margin-bottom: 0.2rem; }
        .trust-box p { font-size: 0.82rem; color: rgba(255, 255, 255, 0.78); }

        .don-form-card {
          background: var(--c-white); border: 1px solid var(--line-dark);
          border-radius: 24px; padding: 2.2rem; box-shadow: var(--shadow-sm);
        }
        .don-form-card h4 { font-size: 1.5rem; color: var(--ink); margin-bottom: 0.25rem; }
        .df-sub { font-size: 0.88rem; color: var(--ink-muted); margin-bottom: 1.5rem; }

        /* ── TICKETS ── */
        .tickets-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 1.5rem;
        }
        @media (max-width: 1024px) { .tickets-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 580px)  { .tickets-grid { grid-template-columns: 1fr; } }

        .impact-ticket {
          background: var(--c-white); border: 2px solid var(--line-dark);
          border-radius: 20px; padding: 1.5rem; cursor: pointer;
          display: flex; flex-direction: column; transition: all 0.3s var(--ease);
        }
        .impact-ticket:hover { transform: translateY(-4px); border-color: var(--c-emerald); }
        .impact-ticket.selected {
          background: var(--bg-forest); border-color: var(--bg-forest); color: #ffffff;
          box-shadow: var(--shadow-editorial);
        }
        .ticket-price {
          font-family: var(--font-h); font-size: 2.2rem; font-weight: 800;
          color: var(--c-terracotta); line-height: 1; margin-bottom: 0.75rem;
        }
        .impact-ticket.selected .ticket-price { color: var(--c-gold-bright); }
        .impact-ticket h4 { font-size: 1.05rem; margin-bottom: 0.5rem; color: inherit; }
        .impact-ticket p { font-size: 0.84rem; color: var(--ink-muted); line-height: 1.5; flex-grow: 1; margin-bottom: 1rem; }
        .impact-ticket.selected p { color: rgba(255, 255, 255, 0.78); }
        .ticket-check { font-size: 0.76rem; font-weight: 800; color: var(--c-emerald); }
        .impact-ticket.selected .ticket-check { color: var(--c-mint); }

        .custom-strip {
          display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;
          background: var(--c-white); border: 1px solid var(--line-dark);
          border-radius: 16px; padding: 1rem 1.5rem; margin-bottom: 2.5rem;
        }
        .custom-strip label { font-weight: 700; font-size: 0.92rem; color: var(--ink); }
        .custom-field {
          display: flex; align-items: center; gap: 0.5rem;
          background: var(--bg-cream); border: 1.5px solid var(--line-dark);
          border-radius: 12px; padding: 0.45rem 0.9rem;
        }
        .custom-field span { font-weight: 800; color: var(--c-emerald); }
        .custom-field input {
          border: none; background: transparent; outline: none; width: 120px;
          font-weight: 800; font-size: 1.05rem; color: var(--ink);
        }

        .bank-cards { display: flex; flex-direction: column; gap: 0.9rem; margin-top: 1.25rem; }
        .bank-item {
          background: var(--c-white); border: 1px solid var(--line-dark);
          border-left: 5px solid var(--c-emerald);
          border-radius: 16px; padding: 1.15rem 1.35rem; cursor: pointer;
          transition: transform 0.2s ease;
        }
        .bank-item.yape { border-left-color: #742284; }
        .bank-item.bcp  { border-left-color: #ff7800; }
        .bank-item.bn   { border-left-color: #c62828; }
        .bank-item:hover { transform: translateX(4px); }
        .b-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem; }
        .b-top strong { font-size: 0.95rem; color: var(--ink); }
        .b-top span {
          font-size: 0.74rem; font-weight: 800;
          background: var(--bg-cream); padding: 0.2rem 0.6rem; border-radius: 999px;
        }
        .b-num { font-size: 1.2rem; font-weight: 800; color: var(--bg-forest); letter-spacing: 0.02em; }
        .bank-item small { font-size: 0.76rem; color: var(--ink-muted); }

        .pledge-total {
          display: flex; justify-content: space-between; align-items: center;
          background: var(--c-mint-soft); padding: 0.9rem 1.2rem;
          border-radius: 12px; margin-bottom: 1.25rem;
        }
        .pledge-total span { font-size: 0.88rem; font-weight: 700; color: var(--bg-forest); }
        .pledge-total strong { font-family: var(--font-h); font-size: 1.65rem; color: var(--c-terracotta); }

        .form-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        @media (max-width: 600px) { .form-2col { grid-template-columns: 1fr; } }
        @media (max-width: 768px) {
          .don-switcher { width: 100%; border-radius: 16px; display: grid; grid-template-columns: 1fr 1fr; margin-bottom: 1.4rem; }
          .don-tab { padding: 0.62rem 0.55rem; font-size: 0.74rem; justify-content: center; text-align: center; gap: 0.35rem; }
          .preselected-pill { font-size: 0.8rem; padding: 0.55rem 0.9rem; margin-bottom: 1.25rem; }
          .don-success { padding: 1rem 1.15rem; font-size: 0.82rem; }
          .don-split, .eco-bottom { gap: 1.5rem; }
          .acopio-col h3, .banks-col h4 { font-size: 1.25rem; }
          .acopio-sub { font-size: 0.82rem; margin-bottom: 1rem; }
          .dropoff-card { padding: 0.95rem 1.05rem; border-radius: 14px; }
          .drop-city, .drop-open { font-size: 0.68rem; }
          .dropoff-card strong { font-size: 0.92rem; }
          .dropoff-card p { font-size: 0.78rem; }
          .trust-box { padding: 1rem 1.1rem; border-radius: 14px; }
          .trust-box strong { font-size: 0.86rem; }
          .trust-box p { font-size: 0.76rem; }
          .impact-ticket { padding: 1.15rem; border-radius: 16px; }
          .ticket-price { font-size: 1.65rem; margin-bottom: 0.45rem; }
          .impact-ticket h4 { font-size: 0.94rem; }
          .impact-ticket p { font-size: 0.78rem; margin-bottom: 0.65rem; }
          .ticket-check { font-size: 0.7rem; }
          .custom-strip { padding: 0.85rem 1rem; margin-bottom: 1.5rem; }
          .custom-strip label { font-size: 0.8rem; }
          .bank-item { padding: 0.95rem 1.05rem; border-radius: 14px; }
          .b-top strong { font-size: 0.86rem; }
          .b-num { font-size: 1rem; }
          .bank-item small { font-size: 0.7rem; }
          .don-form-card { padding: 1.35rem; border-radius: 18px; }
          .don-form-card h4 { font-size: 1.22rem; }
          .df-sub { font-size: 0.8rem; margin-bottom: 1.1rem; }
          .pledge-total { padding: 0.75rem 1rem; }
          .pledge-total span { font-size: 0.8rem; }
          .pledge-total strong { font-size: 1.32rem; }
        }
      `}</style>
    </section>
  );
};
