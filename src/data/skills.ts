import type { Tag } from './upgrades';

/**
 * Active skills — the build system's headline mechanic (docs/BUILD_SYSTEM.md).
 * One skill per run, chosen at level 3; repeat drafts level it up to Lv3.
 * Cooldowns are generous on purpose: skills are punctuation, not DPS spam.
 */
export type SkillKind = 'zenwave' | 'vortex' | 'puddle' | 'shield' | 'breath';

export interface SkillDef {
  id: SkillKind;
  icon: string;
  tag: Tag;
  /** Cooldown seconds at skill level 1..3. */
  cds: [number, number, number];
  /** Meta-oranges price in the shop; undefined = in the free draft pool. */
  shop?: number;
}

export const SKILLS: SkillDef[] = [
  { id: 'zenwave', icon: '🌊', tag: 'zen', cds: [14, 12, 10] },
  { id: 'vortex', icon: '🍊', tag: 'harvest', cds: [7, 6, 5] },
  { id: 'puddle', icon: '💦', tag: 'dash', cds: [9, 8, 7] },
  { id: 'shield', icon: '🛡️', tag: 'vitality', cds: [16, 14, 12], shop: 250 },
  { id: 'breath', icon: '🌬️', tag: 'zen', cds: [18, 16, 14], shop: 300 },
];

/** Skills available from the start (shop unlocks extend the pool later). */
export const START_SKILLS: SkillKind[] = SKILLS.filter((s) => !s.shop).map((s) => s.id);

/** Draft pool for the level-3 modal: free skills + shop-owned ones. */
export function draftSkillPool(ownedSkills: string[]): SkillDef[] {
  return SKILLS.filter((s) => !s.shop || ownedSkills.includes(s.id));
}

export function skillById(id: SkillKind): SkillDef {
  return SKILLS.find((s) => s.id === id)!;
}

export function skillCd(def: SkillDef, level: number): number {
  return def.cds[Math.min(3, Math.max(1, level)) - 1];
}