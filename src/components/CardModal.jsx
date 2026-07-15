import { useEffect } from 'react';

// Image-only lightbox. Shows the enlarged card, closes on backdrop / ✕ / Esc.
export default function CardModal({ card, onClose }) {
  // Lock body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  return (
    <div
      className="tk-fade-in fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      style={{ background: 'rgba(8,6,4,0.82)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={card.name}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="tk-focus absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center text-[color:var(--tk-text)] text-2xl leading-none tk-panel hover:text-[color:var(--tk-gold-bright)]"
      >
        ✕
      </button>

      <img
        src={`/cards/${card.id}.webp`}
        alt={card.name}
        onClick={(e) => e.stopPropagation()}
        className="tk-pop-in max-h-full max-w-full w-auto object-contain rounded-xl"
        style={{
          border: '2px solid rgba(200,162,76,0.55)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.7), 0 0 40px rgba(200,162,76,0.15)',
        }}
      />
    </div>
  );
}
