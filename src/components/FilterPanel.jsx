import { useState } from 'react';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Icon cropped from real card art at /icons/<slug>.webp, with a text fallback.
function Glyph({ slug, fallback, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span className={`flex items-center justify-center w-full h-full leading-none text-[color:var(--tk-text)] ${className}`}>{fallback}</span>;
  }
  return (
    <img
      src={`/icons/${slug}.webp`}
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`w-full h-full object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

const CAT_VAR = {
  Mechanical: 'var(--tk-mechanical)',
  Optical: 'var(--tk-optical)',
  Spiritual: 'var(--tk-spiritual)',
  Escape: 'var(--tk-escape)',
};
const TIER_LABEL = { basic: 'Basic', advanced: 'Advanced', superior: 'Superior' };

function Group({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[10px] tracking-[0.18em] uppercase text-[color:var(--tk-text-dim)] tk-serif">{label}</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

const BTN = 'w-10 h-10 rounded-md overflow-hidden border-2 flex items-center justify-center transition-all duration-150 tk-focus';

export default function FilterPanel({
  activeCategory, setActiveCategory,
  selectedLevels, setSelectedLevels,
  selectedComponents, setSelectedComponents,
  shardsOnly, setShardsOnly,
  searchQuery, setSearchQuery,
  resetFilters, activeFilterCount,
  categories, componentOrder, componentTiers,
}) {
  const [open, setOpen] = useState(false);

  const toggleLevel = (lvl) =>
    setSelectedLevels(prev => prev.includes(lvl) ? prev.filter(l => l !== lvl) : [...prev, lvl]);
  const toggleComponent = (c) =>
    setSelectedComponents(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);

  const tierGroups = ['basic', 'advanced', 'superior'].map(tier => ({
    tier, items: componentOrder.filter(c => componentTiers[c] === tier),
  }));

  // Styling for a neutral (non-category) icon button
  const neutralStyle = (active) => ({
    background: 'rgba(0,0,0,0.28)',
    borderColor: active ? 'var(--tk-gold-bright)' : 'rgba(138,106,44,0.5)',
    transform: active ? 'scale(1.08)' : 'none',
    opacity: active ? 1 : 0.72,
    boxShadow: active ? '0 0 10px rgba(231,201,121,0.35)' : 'none',
  });

  const collapsible = `${open ? 'flex' : 'hidden'} md:flex`;

  return (
    <header className="sticky top-0 z-40 tk-panel backdrop-blur-sm">
      <div className="max-w-screen-2xl mx-auto px-3 md:px-6 py-2.5">

        {/* Row 1 — centred logo */}
        <div className="text-center leading-none mb-3">
          <h1 className="tk-logo text-3xl md:text-4xl">TRICKERION</h1>
          <div className="text-[10px] md:text-xs tracking-[0.34em] uppercase text-[color:var(--tk-text-dim)] tk-serif mt-1">
            Trick Cards List
          </div>
        </div>

        <hr className="tk-rule mb-3" />

        {/* Row 2 — top filters: Trick category / Level / Shard / Search / Clear */}
        <div className="flex flex-wrap items-end gap-x-5 gap-y-3">

          {/* Filters toggle (mobile only) */}
          <button
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            className={`md:hidden ${BTN} w-auto px-3 gap-1.5 font-semibold text-sm tk-serif`}
            style={{ background: 'rgba(0,0,0,0.28)', borderColor: open ? 'var(--tk-gold)' : 'rgba(138,106,44,0.5)', color: 'var(--tk-gold)' }}
          >
            Filters
            {activeFilterCount > 0 && (
              <span className="min-w-5 h-5 px-1 rounded-full bg-[color:var(--tk-gold)] text-black text-xs font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Category */}
          <div className={`${collapsible} flex-col gap-1.5`}>
            <span className="text-[10px] tracking-[0.18em] uppercase text-[color:var(--tk-text-dim)] tk-serif">Trick category</span>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setActiveCategory('All')}
                className={`${BTN} w-auto px-3 text-xs font-bold tk-serif`}
                style={{
                  background: activeCategory === 'All' ? 'rgba(200,162,76,0.16)' : 'rgba(0,0,0,0.28)',
                  borderColor: activeCategory === 'All' ? 'var(--tk-gold-bright)' : 'rgba(138,106,44,0.5)',
                  color: activeCategory === 'All' ? 'var(--tk-gold-bright)' : 'var(--tk-text-dim)',
                }}
              >
                ALL
              </button>
              {Object.values(categories).map(cat => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    title={cat}
                    aria-label={cat}
                    aria-pressed={active}
                    className={BTN}
                    style={{
                      background: 'rgba(0,0,0,0.28)',
                      borderColor: active ? 'var(--tk-gold-bright)' : CAT_VAR[cat],
                      boxShadow: active ? `inset 0 0 0 2px ${CAT_VAR[cat]}, 0 0 10px rgba(231,201,121,0.4)` : 'none',
                      transform: active ? 'scale(1.08)' : 'none',
                      opacity: active ? 1 : 0.82,
                    }}
                  >
                    <Glyph slug={`cat-${slugify(cat)}`} fallback={cat[0]} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Level */}
          <div className={`${collapsible} flex-col gap-1.5`}>
            <span className="text-[10px] tracking-[0.18em] uppercase text-[color:var(--tk-text-dim)] tk-serif">Level</span>
            <div className="flex flex-wrap gap-1.5">
              {[1, 16, 36].map(lvl => {
                const active = selectedLevels.includes(lvl);
                return (
                  <button
                    key={lvl}
                    onClick={() => toggleLevel(lvl)}
                    title={`Level ${lvl}`}
                    aria-label={`Level ${lvl}`}
                    aria-pressed={active}
                    className={BTN}
                    style={neutralStyle(active)}
                  >
                    <Glyph slug={`level-${lvl}`} fallback={String(lvl)} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Trickerion Shards */}
          <div className={`${collapsible} flex-col gap-1.5`}>
            <span className="text-[10px] tracking-[0.18em] uppercase text-[color:var(--tk-gold)] tk-serif">Shard</span>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setShardsOnly(!shardsOnly)}
                title="Yields Trickerion Shards"
                aria-label="Yields Trickerion Shards"
                aria-pressed={shardsOnly}
                className={BTN}
                style={{
                  background: 'rgba(0,0,0,0.28)',
                  borderColor: shardsOnly ? 'var(--tk-gold-bright)' : 'var(--tk-gold-deep)',
                  boxShadow: shardsOnly ? 'inset 0 0 0 2px var(--tk-gold), 0 0 10px rgba(231,201,121,0.4)' : 'none',
                  transform: shardsOnly ? 'scale(1.08)' : 'none',
                  opacity: shardsOnly ? 1 : 0.82,
                }}
              >
                <Glyph slug="yield-shards" fallback="◈" />
              </button>
            </div>
          </div>

          {/* Search — after Shard */}
          <div className="flex flex-col gap-1.5 flex-1 min-w-[9rem] md:flex-none">
            <span className="text-[10px] tracking-[0.18em] uppercase text-[color:var(--tk-text-dim)] tk-serif">Search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search trick…"
              className="w-full md:w-52 h-10 bg-[color:var(--tk-ink)] text-[color:var(--tk-text)] placeholder:text-[color:var(--tk-text-dim)] px-3 rounded-md border border-[color:var(--tk-gold-deep)]/50 focus:border-[color:var(--tk-gold)] focus:outline-none text-sm"
            />
          </div>

          {/* Clear */}
          <button
            onClick={resetFilters}
            disabled={activeFilterCount === 0}
            className="text-[color:var(--tk-text-dim)] hover:text-[color:var(--tk-text)] disabled:opacity-30 text-sm tk-serif tracking-wider h-10 px-2 self-end"
            title="Reset filters"
          >
            CLEAR
          </button>
        </div>

        {/* Row 3 — components, grouped by tier */}
        <div className={`${collapsible} flex-wrap gap-x-6 gap-y-3 mt-3 pt-3 border-t border-[color:var(--tk-gold-deep)]/25`}>
          {tierGroups.map(({ tier, items }) => (
            <Group key={tier} label={TIER_LABEL[tier]}>
              {items.map(comp => {
                const active = selectedComponents.includes(comp);
                return (
                  <button
                    key={comp}
                    onClick={() => toggleComponent(comp)}
                    title={comp}
                    aria-label={comp}
                    aria-pressed={active}
                    className={BTN}
                    style={neutralStyle(active)}
                  >
                    <Glyph slug={`comp-${slugify(comp)}`} fallback={comp[0]} />
                  </button>
                );
              })}
            </Group>
          ))}
        </div>
      </div>
    </header>
  );
}
