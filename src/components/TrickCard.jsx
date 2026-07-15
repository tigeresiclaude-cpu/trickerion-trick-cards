import { useState } from 'react';

export default function TrickCard({ card, onSelect }) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      onClick={() => onSelect(card)}
      className="tk-focus group relative w-full aspect-[2/3] rounded-lg overflow-hidden bg-[color:var(--tk-panel)] cursor-pointer transition-all duration-200 hover:-translate-y-1"
      style={{
        boxShadow: '0 4px 14px rgba(0,0,0,0.5)',
        border: '1px solid rgba(200,162,76,0.35)',
      }}
      title={card.name}
    >
      {!failed ? (
        <img
          src={`/cards/${card.id}.webp`}
          alt={card.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
          <span className="text-[color:var(--tk-gold)] tk-serif font-bold text-sm mb-1">{card.name}</span>
          <span className="text-[color:var(--tk-text-dim)] text-xs">{card.id}</span>
        </div>
      )}

      {/* Gold inner frame + hover glow */}
      <span className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-[color:var(--tk-gold)]/10 group-hover:ring-[color:var(--tk-gold-bright)]/60 transition-all duration-200" />
      <span className="pointer-events-none absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ boxShadow: '0 0 22px rgba(231,201,121,0.35)' }} />

      {/* Name band on hover */}
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2 text-center text-[color:var(--tk-text)] text-xs font-semibold tk-serif translate-y-full group-hover:translate-y-0 transition-transform duration-200">
        {card.name}
      </span>
    </button>
  );
}
