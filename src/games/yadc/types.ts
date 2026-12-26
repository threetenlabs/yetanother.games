import type { DifficultyTier } from '../platform/dailyStore.ts';

export type YadcTier = DifficultyTier;

/**
 * One board square. `#` wall, `.` floor, `P` pit, `I` ice, `X` barrel, `O` boulder,
 * `S` switch, `G` gate, `D` open door, `L` locked door, `C` cracked wall.
 */
export type Tile = '#' | '.' | 'P' | 'I' | 'X' | 'O' | 'S' | 'G' | 'D' | 'L' | 'C';

export type Dir = 'N' | 'S' | 'E' | 'W';
export type Slot = 'stabby' | 'splashy' | 'meaty';
export type Rarity = 'common' | 'rare' | 'legendary';

export type ItemId =
  | 'shortsword' | 'ram_hammer' | 'phantom_blade' | 'viper_spear' | 'suncleaver'
  | 'ember_pebble' | 'stormcoil' | 'corpse_popper' | 'frost_prism' | 'solar_crown'
  | 'buckler' | 'spiked_bulwark' | 'vamp_fang' | 'juggernaut_belt' | 'aegis_echo';

export type EnemyType = 'imp' | 'boar' | 'cactus' | 'shaman' | 'shield' | 'boss';
export type BiomeId = 'canyon' | 'hollow' | 'crypt';

export interface Vec { x: number; y: number }

export interface Enemy {
  uid: string;
  type: EnemyType;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  /** Shield Knight's facing. */
  dir: Vec | null;
  stunned: number;
  frozen: number;
  /** Turns left with the Knight's shield knocked aside. */
  exposed: number;
  /** Shaman fuse countdown; it explodes at 0. */
  lit: number;
  charging: Vec | null;
  chargeCd: number;
  dead: boolean;
  wasFrozen: boolean;
}

export type DropKind = 'chest' | 'heart' | 'key' | 'shrine';

export interface Drop {
  uid: string;
  kind: DropKind;
  x: number;
  y: number;
  itemId?: ItemId;
  legendary?: boolean;
  /** Opened, taken or used. */
  done: boolean;
}

export interface DoorSpec {
  to: string;
  cracked?: boolean;
  locked?: boolean;
}

export interface RoomSnapshot {
  enemies: Enemy[];
  tiles: Tile[][];
  gateOpen: boolean;
  under: Record<number, Tile>;
  entry: { x: number; y: number; shield: number; atkCount: number };
}

export interface Room {
  id: string;
  gx: number;
  gy: number;
  name: string;
  tiles: Tile[][];
  doors: Partial<Record<Dir, DoorSpec>>;
  enemies: Enemy[];
  drops: Drop[];
  visited: boolean;
  cleared: boolean;
  secret: boolean;
  isBoss: boolean;
  gateOpen: boolean;
  hint: string;
  /** What a boulder is standing on, by y * GRID + x. */
  under: Record<number, Tile>;
  /** The room as you walked in, for a knockout reset. */
  snap: RoomSnapshot | null;
}

export interface GearSlot { id: ItemId; lvl: number }

export interface Player {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  shield: number;
  keys: number;
  atkCount: number;
  gear: Record<Slot, GearSlot>;
}

export type Pending =
  | null
  | { kind: 'loot'; itemId: ItemId }
  | { kind: 'shrine'; dropUid: string };

export interface YadcState {
  seed: string;
  tier: YadcTier;
  biome: BiomeId;
  parTurns: number;
  rooms: Record<string, Room>;
  roomId: string;
  player: Player;
  /** Where a carried barrel was picked up from, or null. */
  carrying: Vec | null;
  turns: number;
  secretsFound: number;
  totalSecrets: number;
  chestsOpened: number;
  totalChests: number;
  maxDomino: number;
  damageTaken: number;
  knockouts: number;
  pending: Pending;
  won: boolean;
}

/**
 * Everything a player can do. Every action is a pure function of the state, so a move log
 * replays to the same result (what a Deal of the Day server check needs).
 */
export type YadcAction =
  /** One step: move, attack, grab a barrel, push a boulder or go through a door. */
  | { t: 'step'; dx: number; dy: number }
  | { t: 'guard' }
  /** Lob a carried barrel onto a tile. */
  | { t: 'throw'; x: number; y: number }
  /** Viper Pike's 2-3 tile lunge. */
  | { t: 'lunge'; x: number; y: number }
  /** Suncleaver swing at a diagonal enemy. */
  | { t: 'swing'; x: number; y: number }
  /** Free move to any reachable tile in a cleared room. */
  | { t: 'zip'; x: number; y: number }
  /** Free fast travel from a cleared room to a visited one. */
  | { t: 'travel'; room: string }
  /** At a chest: take the new relic at your level, level yours up, or (once yours is level 3) keep it. */
  | { t: 'loot'; choice: 'swap' | 'upgrade' | 'keep' }
  | { t: 'shrine'; pay: boolean };

export type FxTone = 'hurt' | 'hit' | 'crit' | 'heal' | 'shield' | 'gold' | 'info' | 'pit' | 'fuse' | 'ice';

/** What happened during an action, in order, for the renderer to animate. */
export type YadcEvent =
  | { k: 'float'; x: number; y: number; text: string; tone: FxTone }
  | { k: 'burst'; x: number; y: number; color: string; n: number }
  | { k: 'beam'; x1: number; y1: number; x2: number; y2: number; color: string }
  | { k: 'flash'; x: number; y: number; color: string }
  | { k: 'shake'; n: number }
  | { k: 'sfx'; cue: YadcSfx }
  | { k: 'relic'; slot: Slot }
  | { k: 'hurt'; uid: string };

export type YadcSfx =
  | 'step' | 'hit' | 'hurt' | 'boom' | 'zap' | 'shove' | 'ice' | 'pit' | 'loot' | 'door'
  | 'secret' | 'bridge' | 'zip' | 'win';

export interface YadcStepResult {
  ok: boolean;
  /** True when the action spent a turn (enemies may have acted). */
  turn: boolean;
  events: YadcEvent[];
  /** Plain-English turn log. */
  log: string[];
  /** A one-off message (hints, refusals). */
  toast: string | null;
}

export interface YadcScore {
  total: number;
  base: number;
  turnBonus: number;
  secretBonus: number;
  dominoBonus: number;
  hpBonus: number;
  koPenalty: number;
  flawless: boolean;
  clearedRooms: number;
  totalRooms: number;
}
