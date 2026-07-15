// Card data extracted directly from the real Trickerion trick-card art
// (card-originals/*.png). Each card's category, level, required components,
// fame, coin, and Trickerion-Shard yield were read off the physical cards.
//
// Component tiers map to the coloured frame on the card art:
//   basic (tan)    = Wood, Metal, Glass, Fabric
//   advanced (orange) = Rope, Petroleum, Saw, Animal
//   superior (red) = Padlock, Mirror, Disguise, Cog
// `yieldsShards` = the card shows a purple Trickerion-Shard (+💎) reward.

export const categories = {
  OPTICAL: 'Optical',
  SPIRITUAL: 'Spiritual',
  ESCAPE: 'Escape',
  MECHANICAL: 'Mechanical',
}

export const components = {
  WOOD: 'Wood',
  METAL: 'Metal',
  GLASS: 'Glass',
  FABRIC: 'Fabric',
  ROPE: 'Rope',
  PETROLEUM: 'Petroleum',
  SAW: 'Saw',
  ANIMAL: 'Animal',
  PADLOCK: 'Padlock',
  MIRROR: 'Mirror',
  DISGUISE: 'Disguise',
  COG: 'Cog',
}

export const componentTiers = {
  Wood: 'basic', Metal: 'basic', Glass: 'basic', Fabric: 'basic',
  Rope: 'advanced', Petroleum: 'advanced', Saw: 'advanced', Animal: 'advanced',
  Padlock: 'superior', Mirror: 'superior', Disguise: 'superior', Cog: 'superior',
}

// Display order for the filter bar: base materials, then advanced, then superior
export const componentOrder = [
  'Wood', 'Metal', 'Glass', 'Fabric',
  'Rope', 'Petroleum', 'Saw', 'Animal',
  'Padlock', 'Mirror', 'Disguise', 'Cog',
]

const C = components;

export const trickCards = [
  // MECHANICAL — Level 1
  { id: 'mech_1_linking', name: 'Linking Rings', category: categories.MECHANICAL, level: 1, fame: 0, coin: 2, reqComponents: [C.METAL], yieldsShards: false },
  { id: 'mech_1_piano', name: 'Living Piano', category: categories.MECHANICAL, level: 1, fame: 1, coin: 1, reqComponents: [C.ANIMAL, C.GLASS, C.WOOD], yieldsShards: false },
  { id: 'mech_1_sticks', name: 'Chinese Sticks', category: categories.MECHANICAL, level: 1, fame: 1, coin: 2, reqComponents: [C.ROPE, C.WOOD], yieldsShards: false },
  { id: 'mech_1_levitation', name: 'Levitation', category: categories.MECHANICAL, level: 1, fame: 2, coin: 3, reqComponents: [C.ROPE, C.PETROLEUM, C.GLASS], yieldsShards: false },

  // MECHANICAL — Level 16
  { id: 'mech_16_hornet', name: 'Mechanical Hornet', category: categories.MECHANICAL, level: 16, fame: 4, coin: 3, reqComponents: [C.COG, C.PETROLEUM, C.METAL], yieldsShards: false },
  { id: 'mech_16_sawing', name: 'Sawing the Assistant in Half', category: categories.MECHANICAL, level: 16, fame: 1, coin: 5, reqComponents: [C.SAW, C.WOOD], yieldsShards: false },
  { id: 'mech_16_cage', name: 'Vanishing Bird Cage', category: categories.MECHANICAL, level: 16, fame: 2, coin: 3, reqComponents: [C.COG, C.ANIMAL, C.FABRIC], yieldsShards: true },
  { id: 'mech_16_bullet', name: 'Bullet Catch', category: categories.MECHANICAL, level: 16, fame: 3, coin: 4, reqComponents: [C.PETROLEUM, C.ROPE, C.METAL], yieldsShards: false },

  // MECHANICAL — Level 36
  { id: 'mech_36_aztec', name: 'Aztec Lady', category: categories.MECHANICAL, level: 36, fame: 5, coin: 5, reqComponents: [C.PADLOCK, C.COG, C.SAW, C.GLASS], yieldsShards: false },
  { id: 'mech_36_saws', name: 'Horror Saws', category: categories.MECHANICAL, level: 36, fame: 4, coin: 8, reqComponents: [C.COG, C.SAW, C.WOOD], yieldsShards: false },
  { id: 'mech_36_automaton', name: 'Automaton', category: categories.MECHANICAL, level: 36, fame: 7, coin: 7, reqComponents: [C.COG, C.PETROLEUM, C.METAL], yieldsShards: false },
  { id: 'mech_36_hellhound', name: 'Hellhound', category: categories.MECHANICAL, level: 36, fame: 6, coin: 5, reqComponents: [C.PADLOCK, C.PETROLEUM, C.ANIMAL, C.FABRIC], yieldsShards: true },

  // SPIRITUAL — Level 1
  { id: 'spir_1_mind', name: 'Mind Reading', category: categories.SPIRITUAL, level: 1, fame: 0, coin: 0, reqComponents: [C.GLASS], yieldsShards: true },
  { id: 'spir_1_breath', name: 'Breath of Life', category: categories.SPIRITUAL, level: 1, fame: 2, coin: 3, reqComponents: [C.SAW, C.METAL, C.FABRIC], yieldsShards: false },
  { id: 'spir_1_hand', name: 'Spirit Hand', category: categories.SPIRITUAL, level: 1, fame: 2, coin: 1, reqComponents: [C.ANIMAL, C.ROPE, C.FABRIC], yieldsShards: true },
  { id: 'spir_1_window', name: 'Window to the Otherworld', category: categories.SPIRITUAL, level: 1, fame: 3, coin: 2, reqComponents: [C.MIRROR, C.PETROLEUM, C.METAL], yieldsShards: false },

  // SPIRITUAL — Level 16
  { id: 'spir_16_table', name: 'Floating Table', category: categories.SPIRITUAL, level: 16, fame: 5, coin: 2, reqComponents: [C.PETROLEUM, C.ROPE, C.FABRIC, C.WOOD], yieldsShards: true },
  { id: 'spir_16_future', name: 'Future Sight', category: categories.SPIRITUAL, level: 16, fame: 4, coin: 1, reqComponents: [C.MIRROR, C.FABRIC, C.METAL], yieldsShards: false },
  { id: 'spir_16_pepper', name: 'Pepper\'s Ghost', category: categories.SPIRITUAL, level: 16, fame: 4, coin: 5, reqComponents: [C.DISGUISE, C.SAW, C.GLASS], yieldsShards: false },
  { id: 'spir_16_trap', name: 'Ghost Trap', category: categories.SPIRITUAL, level: 16, fame: 3, coin: 3, reqComponents: [C.ANIMAL, C.FABRIC, C.GLASS, C.WOOD], yieldsShards: true },

  // SPIRITUAL — Level 36
  { id: 'spir_36_skull', name: 'Balsamo\'s Skull', category: categories.SPIRITUAL, level: 36, fame: 4, coin: 3, reqComponents: [C.PADLOCK, C.ROPE, C.METAL], yieldsShards: true },
  { id: 'spir_36_seance', name: 'Séance', category: categories.SPIRITUAL, level: 36, fame: 7, coin: 5, reqComponents: [C.MIRROR, C.PETROLEUM, C.GLASS, C.WOOD], yieldsShards: true },
  { id: 'spir_36_dance', name: 'Skeleton Dance', category: categories.SPIRITUAL, level: 36, fame: 6, coin: 4, reqComponents: [C.COG, C.ROPE, C.GLASS], yieldsShards: false },
  { id: 'spir_36_meta', name: 'Metamorphosis', category: categories.SPIRITUAL, level: 36, fame: 10, coin: 4, reqComponents: [C.DISGUISE, C.ROPE, C.FABRIC, C.GLASS], yieldsShards: false },

  // ESCAPE — Level 1
  { id: 'esc_1_barrels', name: 'Barricaded Barrels', category: categories.ESCAPE, level: 1, fame: 1, coin: 1, reqComponents: [C.WOOD], yieldsShards: false },
  { id: 'esc_1_stocks', name: 'Stocks Escape', category: categories.ESCAPE, level: 1, fame: 0, coin: 1, reqComponents: [C.WOOD, C.METAL], yieldsShards: true },
  { id: 'esc_1_mummy', name: 'Burning Mummy', category: categories.ESCAPE, level: 1, fame: 2, coin: 2, reqComponents: [C.PETROLEUM, C.FABRIC], yieldsShards: false },
  { id: 'esc_1_water', name: 'Water Tank Escape', category: categories.ESCAPE, level: 1, fame: 1, coin: 2, reqComponents: [C.ROPE, C.GLASS, C.METAL], yieldsShards: true },

  // ESCAPE — Level 16
  { id: 'esc_16_prison', name: 'Prison Break', category: categories.ESCAPE, level: 16, fame: 3, coin: 3, reqComponents: [C.DISGUISE, C.METAL], yieldsShards: false },
  { id: 'esc_16_zigzag', name: 'Zig Zag Lady', category: categories.ESCAPE, level: 16, fame: 2, coin: 3, reqComponents: [C.PETROLEUM, C.FABRIC, C.WOOD], yieldsShards: false },
  { id: 'esc_16_walled', name: 'Walled', category: categories.ESCAPE, level: 16, fame: 3, coin: 2, reqComponents: [C.PADLOCK, C.WOOD, C.METAL], yieldsShards: true },
  { id: 'esc_16_wolf', name: 'Wolf Cage', category: categories.ESCAPE, level: 16, fame: 3, coin: 3, reqComponents: [C.PETROLEUM, C.ANIMAL, C.METAL], yieldsShards: true },

  // ESCAPE — Level 36
  { id: 'esc_36_buried', name: 'Buried Alive', category: categories.ESCAPE, level: 36, fame: 4, coin: 4, reqComponents: [C.PADLOCK, C.WOOD], yieldsShards: false },
  { id: 'esc_36_revenge', name: 'Assistant\'s Revenge', category: categories.ESCAPE, level: 36, fame: 6, coin: 6, reqComponents: [C.MIRROR, C.SAW, C.GLASS], yieldsShards: false },
  { id: 'esc_36_maiden', name: 'Iron Maiden', category: categories.ESCAPE, level: 36, fame: 5, coin: 5, reqComponents: [C.PADLOCK, C.SAW, C.METAL], yieldsShards: true },
  { id: 'esc_36_trans', name: 'Transported Man', category: categories.ESCAPE, level: 36, fame: 5, coin: 3, reqComponents: [C.DISGUISE, C.PETROLEUM, C.FABRIC], yieldsShards: true },

  // OPTICAL — Level 1
  { id: 'opt_1_butterflies', name: 'Enchanted Butterflies', category: categories.OPTICAL, level: 1, fame: 2, coin: 0, reqComponents: [C.FABRIC], yieldsShards: false },
  { id: 'opt_1_rabbit', name: 'Rabbit from the Top Hat', category: categories.OPTICAL, level: 1, fame: 3, coin: 1, reqComponents: [C.ANIMAL, C.FABRIC, C.METAL], yieldsShards: false },
  { id: 'opt_1_bottle', name: 'Pub-In-A-Bottle', category: categories.OPTICAL, level: 1, fame: 2, coin: 2, reqComponents: [C.ROPE, C.SAW, C.GLASS], yieldsShards: false },
  { id: 'opt_1_card', name: 'Card Manipulation', category: categories.OPTICAL, level: 1, fame: 1, coin: 1, reqComponents: [C.FABRIC, C.WOOD], yieldsShards: true },

  // OPTICAL — Level 16
  { id: 'opt_16_decapitation', name: 'Self Decapitation', category: categories.OPTICAL, level: 16, fame: 3, coin: 2, reqComponents: [C.DISGUISE, C.SAW, C.METAL], yieldsShards: false },
  { id: 'opt_16_shred', name: 'Paper Shred', category: categories.OPTICAL, level: 16, fame: 4, coin: 2, reqComponents: [C.MIRROR, C.SAW, C.FABRIC], yieldsShards: true },
  { id: 'opt_16_mirror', name: 'Shattered Mirror', category: categories.OPTICAL, level: 16, fame: 5, coin: 3, reqComponents: [C.MIRROR, C.WOOD, C.GLASS], yieldsShards: false },
  { id: 'opt_16_fishing', name: 'Fishing in the Air', category: categories.OPTICAL, level: 16, fame: 3, coin: 4, reqComponents: [C.ROPE, C.ANIMAL, C.WOOD], yieldsShards: true },

  // OPTICAL — Level 36
  { id: 'opt_36_mutilation', name: 'Mutilation', category: categories.OPTICAL, level: 36, fame: 6, coin: 5, reqComponents: [C.DISGUISE, C.SAW, C.GLASS, C.FABRIC], yieldsShards: false },
  { id: 'opt_36_water', name: 'Stairs of Water', category: categories.OPTICAL, level: 36, fame: 5, coin: 4, reqComponents: [C.MIRROR, C.COG, C.PETROLEUM, C.GLASS], yieldsShards: true },
  { id: 'opt_36_beast', name: 'Beast Within', category: categories.OPTICAL, level: 36, fame: 7, coin: 3, reqComponents: [C.DISGUISE, C.MIRROR, C.ANIMAL, C.METAL], yieldsShards: true },
  { id: 'opt_36_elephant', name: 'Vanishing Elephant', category: categories.OPTICAL, level: 36, fame: 9, coin: 4, reqComponents: [C.MIRROR, C.PADLOCK, C.ANIMAL, C.GLASS], yieldsShards: false },
];
