/**
 * Upgrade definitions (run-scoped, chosen on level-up).
 * Build system v2 (docs/BUILD_SYSTEM.md): upgrades have kinds & archetype
 * tags; 'mechanic' upgrades flip rule flags read by Game/Capybara/Enemy.
 */

export type UpgradeKind = 'stat' | 'mechanic' | 'skill';
export type Tag = 'zen' | 'dash' | 'harvest' | 'vitality';

export interface UpgradeDef {
  id: string;
  icon: string;
  kind: UpgradeKind;
  tag: Tag;
  maxStacks: number;
  apply: (stats: MutableStats) => void;
}

export interface MutableStats {
  maxHp: number;
  speed: number;
  dashCooldown: number;
  dashDuration: number;
  dashDamage: number;
  dashRange: number;
  magnetRadius: number;
  auraRadius: number;
  auraDamage: number;
  auraCooldown: number;
  fruitValue: number;
  contactInvuln: number;
  regenRate: number; // HP per second
  // --- mechanical flags (read by Game/Capybara/Enemy systems) ---
  thorns: number; // fraction of contact damage reflected back (0..1)
  secondWind: boolean; // once per wave: lethal hit -> 30 HP + invuln
  auraStun: number; // seconds of stun applied to flyers by the aura pulse
  luckyChance: number; // chance of x3 fruit loot on pickup (0..1)
  // --- P1 mechanic flags ---
  melonLove: boolean; // melons spawn more often and give +2 fruit
  zenMaestro: boolean; // harmony gain +30%; zenBurst heals 30 in R18
  pawVortex: boolean; // dash knockback 6 on rammed enemies
  totemBreaker: boolean; // damage to chaos totems x1.5 (dash & aura)
  sharpEye: boolean; // XP gain +15%
}

export const UPGRADES: UpgradeDef[] = [
  // --- stat upgrades (tagged, stack-capped) ---
  { id: 'auraRadius', icon: '🌀', kind: 'stat', tag: 'zen', maxStacks: 4, apply: (s) => { s.auraRadius *= 1.22; } },
  { id: 'auraDamage', icon: '💪', kind: 'stat', tag: 'zen', maxStacks: 4, apply: (s) => { s.auraDamage *= 1.3; } },
  { id: 'auraSpeed', icon: '⚡', kind: 'stat', tag: 'zen', maxStacks: 4, apply: (s) => { s.auraCooldown *= 0.88; } },
  { id: 'moveSpeed', icon: '🐾', kind: 'stat', tag: 'dash', maxStacks: 4, apply: (s) => { s.speed *= 1.1; } },
  { id: 'dashCd', icon: '💨', kind: 'stat', tag: 'dash', maxStacks: 4, apply: (s) => { s.dashCooldown *= 0.8; } },
  { id: 'dashDamage', icon: '💥', kind: 'stat', tag: 'dash', maxStacks: 4, apply: (s) => { s.dashDamage *= 1.35; } },
  { id: 'dashRange', icon: '🚀', kind: 'stat', tag: 'dash', maxStacks: 4, apply: (s) => { s.dashRange *= 1.25; } },
  { id: 'magnet', icon: '🧲', kind: 'stat', tag: 'harvest', maxStacks: 4, apply: (s) => { s.magnetRadius *= 1.4; } },
  { id: 'fruitValue', icon: '🍊', kind: 'stat', tag: 'harvest', maxStacks: 4, apply: (s) => { s.fruitValue += 1; } },
  { id: 'maxHp', icon: '🛡️', kind: 'stat', tag: 'vitality', maxStacks: 4, apply: (s) => { s.maxHp += 25; } },
  { id: 'regen', icon: '🍃', kind: 'stat', tag: 'vitality', maxStacks: 4, apply: (s) => { s.regenRate += 0.25; } },
  // --- mechanical upgrades (unique per run, change the rules) ---
  { id: 'thorns', icon: '🌵', kind: 'mechanic', tag: 'zen', maxStacks: 1, apply: (s) => { s.thorns = 0.5; } },
  { id: 'secondWind', icon: '💗', kind: 'mechanic', tag: 'vitality', maxStacks: 1, apply: (s) => { s.secondWind = true; } },
  { id: 'staticField', icon: '⚡', kind: 'mechanic', tag: 'zen', maxStacks: 1, apply: (s) => { s.auraStun = 0.8; } },
  { id: 'luckyOrange', icon: '🍀', kind: 'mechanic', tag: 'harvest', maxStacks: 1, apply: (s) => { s.luckyChance = 0.12; } },
  // --- P1 mechanics (docs/BUILD_SYSTEM.md §4) ---
  { id: 'thickSkin', icon: '🛡️', kind: 'mechanic', tag: 'vitality', maxStacks: 1, apply: (s) => { s.contactInvuln = 1.2; } },
  { id: 'melonLove', icon: '🍉', kind: 'mechanic', tag: 'harvest', maxStacks: 1, apply: (s) => { s.melonLove = true; } },
  { id: 'zenMaestro', icon: '☯', kind: 'mechanic', tag: 'zen', maxStacks: 1, apply: (s) => { s.zenMaestro = true; } },
  { id: 'pawVortex', icon: '🌪️', kind: 'mechanic', tag: 'dash', maxStacks: 1, apply: (s) => { s.pawVortex = true; } },
  { id: 'totemBreaker', icon: '🗼', kind: 'mechanic', tag: 'dash', maxStacks: 1, apply: (s) => { s.totemBreaker = true; } },
  { id: 'sharpEye', icon: '👁️', kind: 'mechanic', tag: 'harvest', maxStacks: 1, apply: (s) => { s.sharpEye = true; } },
];

export function upgradeById(id: string): UpgradeDef {
  return UPGRADES.find((u) => u.id === id)!;
}

/** Meta perks (bought with oranges, persist between runs). */
export interface PerkDef {
  id: string;
  icon: string;
  price: number;
  apply: (stats: MutableStats) => void;
}

export const PERKS: PerkDef[] = [
  { id: 'perk_speed', icon: '🐾', price: 150, apply: (s) => { s.speed *= 1.08; } },
  { id: 'perk_magnet', icon: '🧲', price: 150, apply: (s) => { s.magnetRadius *= 1.3; } },
  { id: 'perk_hp', icon: '🛡️', price: 200, apply: (s) => { s.maxHp += 25; } },
  { id: 'perk_harvest', icon: '🍉', price: 300, apply: (s) => { s.fruitValue += 1; } },
  { id: 'perk_aura', icon: '🌀', price: 250, apply: (s) => { s.auraDamage *= 1.25; } },
  { id: 'perk_dashDamage', icon: '💥', price: 200, apply: (s) => { s.dashDamage *= 1.3; } },
  { id: 'perk_dashRange', icon: '🚀', price: 200, apply: (s) => { s.dashRange *= 1.2; } },
];

/** Skins (cosmetic, bought with oranges). */
export interface SkinDef {
  id: string;
  icon: string;
  price: number;
}

export const SKINS: SkinDef[] = [
  { id: 'classic', icon: '🦫', price: 0 },
  { id: 'orange', icon: '🍊', price: 100 },
  { id: 'towel', icon: '🧖', price: 150 },
  { id: 'crown', icon: '👑', price: 250 },
  { id: 'rocker', icon: '🕶️', price: 400 },
];