import { useState, useMemo, useEffect } from 'react';
import { trickCards, categories, componentOrder, componentTiers } from './data/trickCards';
import CardGrid from './components/CardGrid';
import FilterPanel from './components/FilterPanel';
import CardModal from './components/CardModal';

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedComponents, setSelectedComponents] = useState([]);
  const [shardsOnly, setShardsOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState(null);

  const filteredCards = useMemo(() => {
    return trickCards.filter(card => {
      if (searchQuery && !card.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (activeCategory !== 'All' && card.category !== activeCategory) return false;
      if (selectedLevels.length > 0 && !selectedLevels.includes(card.level)) return false;
      if (selectedComponents.length > 0) {
        const hasAll = selectedComponents.every(c => card.reqComponents.includes(c));
        if (!hasAll) return false;
      }
      if (shardsOnly && !card.yieldsShards) return false;
      return true;
    });
  }, [activeCategory, selectedLevels, selectedComponents, shardsOnly, searchQuery]);

  const activeFilterCount =
    (activeCategory !== 'All' ? 1 : 0) +
    selectedLevels.length +
    selectedComponents.length +
    (shardsOnly ? 1 : 0) +
    (searchQuery ? 1 : 0);

  const resetFilters = () => {
    setActiveCategory('All');
    setSelectedLevels([]);
    setSelectedComponents([]);
    setShardsOnly(false);
    setSearchQuery('');
  };

  // Close the modal on Escape
  useEffect(() => {
    if (!selectedCard) return;
    const onKey = (e) => { if (e.key === 'Escape') setSelectedCard(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCard]);

  return (
    <div className="min-h-screen flex flex-col">
      <FilterPanel
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        selectedLevels={selectedLevels}
        setSelectedLevels={setSelectedLevels}
        selectedComponents={selectedComponents}
        setSelectedComponents={setSelectedComponents}
        shardsOnly={shardsOnly}
        setShardsOnly={setShardsOnly}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        resetFilters={resetFilters}
        activeFilterCount={activeFilterCount}
        categories={categories}
        componentOrder={componentOrder}
        componentTiers={componentTiers}
      />

      <main className="flex-1 w-full max-w-screen-2xl mx-auto px-3 md:px-6 pt-5 pb-24">
        <div className="flex items-center gap-3 mb-5">
          <h2 className="tk-serif text-sm md:text-base tracking-widest uppercase text-[color:var(--tk-gold)]">
            {filteredCards.length} {filteredCards.length === 1 ? 'Trick' : 'Tricks'}
          </h2>
          <hr className="tk-rule flex-1" />
        </div>

        <CardGrid cards={filteredCards} onSelect={setSelectedCard} />
      </main>

      {selectedCard && (
        <CardModal card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </div>
  );
}

export default App;
