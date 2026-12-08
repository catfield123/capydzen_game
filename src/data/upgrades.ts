/** Upgrade definitions (run-scoped, chosen on level-up). */

export interface UpgradeDef {
  id: string;
  icon: string;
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
}

export const UPGRADES: UpgradeDef[] = [
  { id: 'auraRadius', icon: '🌀', apply: (s) => { s.auraRadius *= 1.22; } },
  { id: 'auraDamage', icon: '💪', apply: (s) => { s.auraDamage *= 1.3; } },
  { id: 'auraSpeed', icon: '⚡', apply: (s) => { s.auraCooldown *= 0.85; } },
  { id: 'moveSpeed', icon: '🐾', apply: (s) => { s.speed *= 1.1; } },
  { id: 'dashCd', icon: '💨', apply: (s) => { s.dashCooldown *= 0.8; } },
  { id: 'dashDamage', icon: '💥', apply: (s) => { s.dashDamage *= 1.35; } },
  { id: 'dashRange', icon: '🚀', apply: (s) => { s.dashRange *= 1.25; } },
  { id: 'magnet', icon: '🧲', apply: (s) => { s.magnetRadius *= 1.4; } },
  { id: 'maxHp', icon: '🛡️', apply: (s) => { s.maxHp += 25; } },
  { id: 'fruitValue', icon: '🍊', apply: (s) => { s.fruitValue += 1; } },
  { id: 'regen', icon: '🍃', apply: (s) => { s.regenRate += 0.25; } },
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
