import type { BiomeId, EnemyType, ItemId, Rarity, Slot, Tile } from './types.ts';

export const GRID = 7;

export interface ItemDef {
  id: ItemId;
  slot: Slot;
  rarity: Rarity;
  color: string;
  name: string;
}

const item = (id: ItemId, slot: Slot, rarity: Rarity, color: string, name: string): ItemDef => ({ id, slot, rarity, color, name });

export const ITEMS: Record<ItemId, ItemDef> = {
  shortsword: item('shortsword', 'stabby', 'common', '#fb7185', 'Shortsword'),
  ram_hammer: item('ram_hammer', 'stabby', 'rare', '#f97316', 'Ram Horn Hammer'),
  phantom_blade: item('phantom_blade', 'stabby', 'rare', '#e879f9', 'Phantom Twinblade'),
  viper_spear: item('viper_spear', 'stabby', 'rare', '#f43f5e', 'Viper Pike'),
  suncleaver: item('suncleaver', 'stabby', 'legendary', '#facc15', 'Suncleaver'),
  ember_pebble: item('ember_pebble', 'splashy', 'common', '#fb923c', 'Ember Pebble'),
  stormcoil: item('stormcoil', 'splashy', 'rare', '#38bdf8', 'Stormcoil Idol'),
  corpse_popper: item('corpse_popper', 'splashy', 'rare', '#ef4444', 'Corpse Popper'),
  frost_prism: item('frost_prism', 'splashy', 'rare', '#7dd3fc', 'Frostshatter Prism'),
  solar_crown: item('solar_crown', 'splashy', 'legendary', '#fde047', 'Solar Nova Crown'),
  buckler: item('buckler', 'meaty', 'common', '#60a5fa', 'Leather Buckler'),
  spiked_bulwark: item('spiked_bulwark', 'meaty', 'rare', '#38bdf8', 'Spiked Bulwark'),
  vamp_fang: item('vamp_fang', 'meaty', 'rare', '#f43f5e', 'Vampiric Fang'),
  juggernaut_belt: item('juggernaut_belt', 'meaty', 'rare', '#a855f7', 'Juggernaut Belt'),
  aegis_echo: item('aegis_echo', 'meaty', 'legendary', '#34d399', 'Aegis of Echoes'),
};

/** Plain-English relic text: what it does, and what levels 2 and 3 add. */
export const PLAIN: Record<ItemId, { does: string; l2: string; l3: string }> = {
  shortsword: { does: 'Hit for 2.', l2: 'Hit for 3', l3: 'Hit twice' },
  ram_hammer: { does: 'Hit for 2, knock back 2. Slams stun.', l2: 'Hit for 3', l3: 'Slams explode' },
  phantom_blade: { does: 'Dash through, ignores shields. Hit for 3.', l2: 'Hit for 4', l3: 'Dash kills give shield' },
  viper_spear: { does: 'Stab 2 tiles in a line. Hit for 3.', l2: 'Hit for 4', l3: 'Reach 3 tiles' },
  suncleaver: { does: 'Hits the 3 tiles in front of you (front and both sides) for 3.', l2: 'Hit for 4', l3: 'Adds a beam' },
  ember_pebble: { does: 'Every 3rd hit burns neighbours for 2.', l2: 'Burn 3', l3: 'Every 2nd hit' },
  stormcoil: { does: 'Every hit zaps 2 enemies for 2.', l2: 'Zap 3 for 3', l3: 'Zap the whole room' },
  corpse_popper: { does: 'Kills explode for 3.', l2: 'Explode for 4', l3: 'Explosions heal 1' },
  frost_prism: { does: 'Hits freeze. Frozen kills shatter.', l2: 'Shards hit 4', l3: 'Shards freeze' },
  solar_crown: { does: 'Kills zap 2 and blast around.', l2: 'Zap 3 for 4', l3: 'Zap every hit' },
  buckler: { does: '1 shield each room.', l2: '2 shield', l3: '3 shield, Guard adds 1' },
  spiked_bulwark: { does: 'Guard or get hit: shove neighbours 2.', l2: 'Tougher', l3: 'Shove 3, Guard adds shield' },
  vamp_fang: { does: 'Slams, pits, barrels heal 2.', l2: 'Tougher', l3: 'Overheal becomes shield' },
  juggernaut_belt: { does: 'Kills add 1 shield.', l2: 'Tougher', l3: 'Shield adds damage' },
  aegis_echo: { does: '3 shield each room. Blocks fire magic.', l2: '4 shield', l3: 'Fires magic twice' },
};

/** One comparable number per relic at a level. */
export const STAT: Record<ItemId, (lvl: number) => string> = {
  shortsword: (l) => (l >= 3 ? `Hit ${1 + l} ×2` : `Hit ${1 + l}`),
  ram_hammer: (l) => `Hit ${1 + l}`,
  phantom_blade: (l) => `Hit ${2 + l}`,
  viper_spear: (l) => `Hit ${2 + l}`,
  suncleaver: (l) => `Hit ${2 + l}`,
  ember_pebble: (l) => `Burn ${1 + l}`,
  stormcoil: (l) => (l >= 3 ? 'Zap all' : `Zap ${1 + l}`),
  corpse_popper: (l) => `Blast ${2 + l}`,
  frost_prism: (l) => `Shards ${2 + l}`,
  solar_crown: (l) => `Zap ${2 + l}`,
  buckler: (l) => `Shield ${l}`,
  spiked_bulwark: (l) => `Shove ${l >= 3 ? 3 : 2}`,
  vamp_fang: () => 'Heal 2',
  juggernaut_belt: () => 'Shield +1',
  aegis_echo: (l) => `Shield ${2 + l}`,
};

/** The non-numeric part of a relic, for side-by-side comparison. */
export const TRAIT: Record<ItemId, string> = {
  shortsword: 'Plain strike',
  ram_hammer: 'Knocks back 2, slams stun',
  phantom_blade: 'Dash through, ignores shields',
  viper_spear: 'Reaches 2 tiles in a line',
  suncleaver: 'Hits front + both side tiles; tap a diagonal enemy',
  ember_pebble: 'Every 3rd hit, around target',
  stormcoil: 'Every hit, nearest enemies',
  corpse_popper: 'Kills explode',
  frost_prism: 'Hits freeze; frozen kills shatter',
  solar_crown: 'Kills zap and blast',
  buckler: 'Each room',
  spiked_bulwark: 'When you guard or get hit',
  vamp_fang: 'From slams, pits, barrels',
  juggernaut_belt: 'Per kill',
  aegis_echo: 'Each room; blocks fire magic',
};

export const SLOT_LABEL: Record<Slot, { name: string; role: string }> = {
  stabby: { name: 'STABBY', role: 'weapon' },
  splashy: { name: 'SPLASHY', role: 'auto' },
  meaty: { name: 'MEATY', role: 'armor' },
};

export const RARE_POOL: readonly ItemId[] = [
  'ram_hammer', 'phantom_blade', 'viper_spear', 'stormcoil', 'corpse_popper',
  'frost_prism', 'spiked_bulwark', 'vamp_fang', 'juggernaut_belt',
];
export const LEG_POOL: readonly ItemId[] = ['suncleaver', 'solar_crown', 'aegis_echo'];

export interface BiomePalette {
  bg: string; fA: string; fB: string; wall: string; wallTop: string; pit: string; crack: string; accent: string;
}

export interface BiomeDef {
  id: BiomeId;
  name: string;
  bossName: string;
  dark: BiomePalette;
  light: BiomePalette;
}

export const BIOMES: readonly BiomeDef[] = [
  {
    id: 'canyon', name: 'Canyon', bossName: 'Gorehorn',
    dark: { bg: '#1b1613', fA: '#2c241f', fB: '#261f1a', wall: '#4d3b30', wallTop: '#695141', pit: '#0d090a', crack: '#7c3c12', accent: '#f59e0b' },
    light: { bg: '#e6dccb', fA: '#f2e8d5', fB: '#e9dec8', wall: '#6e5745', wallTop: '#876d58', pit: '#271e26', crack: '#9a4f1b', accent: '#d97706' },
  },
  {
    id: 'hollow', name: 'Hollow', bossName: 'Roost Matron',
    dark: { bg: '#131521', fA: '#222436', fB: '#1d1f2f', wall: '#383d59', wallTop: '#4c5378', pit: '#080912', crack: '#6d28d9', accent: '#a855f7' },
    light: { bg: '#dcd9eb', fA: '#eceaf5', fB: '#e2dff0', wall: '#524e73', wallTop: '#6b6791', pit: '#1d1930', crack: '#7c3aed', accent: '#9333ea' },
  },
  {
    id: 'crypt', name: 'Frost Crypt', bossName: 'Glacier Warden',
    dark: { bg: '#0f1722', fA: '#1c2838', fB: '#182331', wall: '#334861', wallTop: '#476385', pit: '#060c14', crack: '#0369a1', accent: '#38bdf8' },
    light: { bg: '#d6e3ee', fA: '#eaf2f8', fB: '#dfebf4', wall: '#4a6480', wallTop: '#6281a3', pit: '#162436', crack: '#0284c7', accent: '#0284c7' },
  },
];

export function biomeOf(id: BiomeId): BiomeDef {
  return BIOMES.find((b) => b.id === id) ?? BIOMES[0];
}

export const ENEMY_NAMES: Record<Exclude<EnemyType, 'boss'>, string> = {
  imp: 'Imp',
  boar: 'Charger',
  shield: 'Shield Knight',
  shaman: 'Shaman',
  cactus: 'Cactus',
};

export const ENEMY_HP: Record<Exclude<EnemyType, 'boss'>, number> = { imp: 2, boar: 4, cactus: 3, shaman: 3, shield: 4 };

export type Spawn = readonly [number, number, Exclude<EnemyType, 'boss'>];

export interface RoomTemplate {
  name: string;
  rows: readonly string[];
  spawns: readonly Spawn[];
  hint: string;
}

export interface KeyTemplate extends RoomTemplate {
  keyPos: readonly [number, number];
  chestPos: readonly [number, number];
}

/** Hand-built 7x7 fight rooms. */
export const COMBAT_TEMPLATES: readonly RoomTemplate[] = [
  {
    name: 'Powder Keg Yard',
    rows: ['#######', '#..X..#', '#.P.P.#', '#..I..#', '#..X..#', '#.....#', '#######'],
    spawns: [[2, 1, 'imp'], [4, 1, 'imp'], [3, 2, 'boar'], [5, 4, 'shaman']],
    hint: 'Throw the barrels into the pack, or shove a foe across the Ice.',
  },
  {
    name: 'Boulder Bridge',
    rows: ['#######', '#..P..#', '#..P..#', '#..O..#', '#..P..#', '#.....#', '#######'],
    spawns: [[1, 2, 'cactus'], [5, 2, 'shield'], [5, 4, 'imp'], [1, 4, 'imp']],
    hint: 'Push the Boulder into a Pit to build a bridge, or park it in a Charger lane.',
  },
  {
    name: 'Frozen Gallery',
    rows: ['#######', '#PIIIP#', '#..I..#', '#IIXII#', '#..I..#', '#P...P#', '#######'],
    spawns: [[2, 2, 'boar'], [4, 2, 'imp'], [4, 4, 'cactus'], [2, 4, 'shield']],
    hint: 'Knocked enemies and Boulders glide across Ice into pits and barrels.',
  },
  {
    name: 'Ritual Ring',
    rows: ['#######', '#.....#', '#.X.X.#', '#..P..#', '#.X.X.#', '#.....#', '#######'],
    spawns: [[3, 1, 'shaman'], [2, 3, 'imp'], [4, 3, 'imp'], [5, 2, 'boar']],
    hint: 'Kill a fuse-lit enemy next to the barrels to set off the whole ring.',
  },
  {
    name: 'Cactus Choke',
    rows: ['#######', '#..O..#', '#.###.#', '#..I..#', '#.P.P.#', '#..X..#', '#######'],
    spawns: [[1, 1, 'cactus'], [5, 1, 'cactus'], [3, 2, 'shield'], [5, 4, 'shaman']],
    hint: 'Cacti only move when you move. Guard to hold them still.',
  },
  {
    name: 'Charger Alley',
    rows: ['#######', '#P...P#', '#..O..#', '#..X..#', '#..O..#', '#P...P#', '#######'],
    spawns: [[1, 2, 'boar'], [5, 2, 'boar'], [3, 1, 'imp'], [3, 5, 'imp']],
    hint: 'Push Boulders to block Chargers and stun them for double damage.',
  },
];

/** Key rooms: a switch opens the gate to the boss key and a chest. */
export const KEY_TEMPLATES: readonly KeyTemplate[] = [
  {
    name: 'Switch & Shield Hall',
    rows: ['#######', '#.#...#', '#.#G###', '#.....#', '#.P.S.#', '#..X..#', '#######'],
    keyPos: [4, 1], chestPos: [5, 1],
    spawns: [[4, 3, 'shield'], [2, 3, 'cactus'], [1, 5, 'imp'], [5, 5, 'shaman']],
    hint: 'Step on the golden Switch (or push a foe onto it) to open the Gate to the Boss Key.',
  },
  {
    name: 'Boulder Plate Vault',
    rows: ['#######', '#.#...#', '#.#G###', '#..O..#', '#PIS..#', '#..X..#', '#######'],
    keyPos: [4, 1], chestPos: [5, 1],
    spawns: [[2, 3, 'boar'], [4, 4, 'shield'], [5, 2, 'imp'], [1, 5, 'cactus']],
    hint: 'Slide the Boulder across the Ice onto the Switch, or step on it, to open the Key Vault.',
  },
];

export const toTiles = (rows: readonly string[]): Tile[][] => rows.map((r) => r.split('') as Tile[]);
