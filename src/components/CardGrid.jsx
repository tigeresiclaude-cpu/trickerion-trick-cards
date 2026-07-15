import TrickCard from './TrickCard';

export default function CardGrid({ cards, onSelect }) {
  if (cards.length === 0) {
    return (
      <div className="py-24 text-center text-[color:var(--tk-text-dim)]">
        <p className="tk-serif text-2xl font-bold mb-2 text-[color:var(--tk-gold)]">No tricks found</p>
        <p>Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 md:gap-4">
      {cards.map(card => (
        <TrickCard key={card.id} card={card} onSelect={onSelect} />
      ))}
    </div>
  );
}
