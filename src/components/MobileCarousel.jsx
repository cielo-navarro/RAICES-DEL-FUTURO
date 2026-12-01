import React, { useRef, useState } from 'react';

export const MobileCarousel = ({
  children,
  className = '',
  itemCount = 0,
  theme = 'light',
  slideWidth = '84%'
}) => {
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevCount, setPrevCount] = useState(itemCount);

  if (itemCount !== prevCount) {
    setPrevCount(itemCount);
    setActiveIdx(0);
  }

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || itemCount <= 1) return;
    const firstChild = el.firstElementChild;
    if (!firstChild) return;
    const step = firstChild.getBoundingClientRect().width + 14;
    if (step > 0) {
      const idx = Math.min(itemCount - 1, Math.max(0, Math.round(el.scrollLeft / step)));
      setActiveIdx(idx);
    }
  };

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const firstChild = el.firstElementChild;
    const step = firstChild ? firstChild.getBoundingClientRect().width + 14 : 280;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToIndex = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const target = el.children[idx];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    }
  };

  return (
    <div className={`mc-root mc-${theme}`} style={{ '--mc-slide-w': slideWidth }}>
      <div
        ref={trackRef}
        className={`mc-track ${className}`}
        onScroll={handleScroll}
      >
        {children}
      </div>

      {itemCount > 1 && (
        <div className="mc-controls" aria-label="Controles de carrusel móvil">
          <div className="mc-dots">
            {Array.from({ length: itemCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`mc-dot ${activeIdx === idx ? 'active' : ''}`}
                onClick={() => scrollToIndex(idx)}
                aria-label={`Elemento ${idx + 1} de ${itemCount}`}
              />
            ))}
          </div>

          <div className="mc-arrows">
            <span className="mc-counter">{activeIdx + 1}/{itemCount}</span>
            <button
              type="button"
              className="mc-arrow"
              onClick={() => scrollByCard(-1)}
              aria-label="Anterior"
            >
              ‹
            </button>
            <button
              type="button"
              className="mc-arrow"
              onClick={() => scrollByCard(1)}
              aria-label="Siguiente"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
