import * as THREE from 'three';
import { createHpBar, createZenTower, type BarRig, type TowerRig } from '../models/ModelFactory';

export interface TowerState {
  hp: number;
  maxHp: number;
  radius: number;
  /** Projectile damage the tower deals to the capybara. */
  shotDamage: number;
  /** Seconds between shots. */
  fireCooldown: number;
  /** Firing range. */
  range: number;
  score: number;
  xp: number;
}

export const TOWER_BASE: TowerState = {
  hp: 110,
  maxHp: 110,
  radius: 1.15,
  shotDamage: 12,
  fireCooldown: 2.2,
  range: 20,
  score: 80,
  xp: 8,
};

/**
 * Hostile "chaos totem". Stationary but dangerous: it lobs dark bolts at the
 * capybara and must be destroyed. Spawns in small clusters that scale with the
 * wave, rewarding the player with score/XP/oranges when broken.
 */
export class Tower {
  rig: TowerRig;
  bar: BarRig;
  state: TowerState;
  pos = new THREE.Vector3();
  alive = false;
  hp = 0;
  pulseTimer = 0;
  private time = Math.random() * 10;
  private flashT = 0;
  private flashMats: { m: THREE.MeshLambertMaterial; base: THREE.Color }[] = [];
  private crystalBaseY = 3.0;

  onFire: ((pos: THREE.Vector3, dir: THREE.Vector3) => void) | null = null;
  onBroken: ((pos: THREE.Vector3) => void) | null = null;

  constructor() {
    this.rig = createZenTower();
    // Real shadow-map casting (top tier only).
    this.rig.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
    this.state = { ...TOWER_BASE };
    this.bar = createHpBar(2.0, 0.26, 4.1, 'enemy');
    this.bar.group.visible = false;
    this.rig.group.add(this.bar.group);
    this.rig.group.visible = false;
    this.rig.group.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        const m = mesh.material as THREE.MeshLambertMaterial;
        if (m && m.emissive) this.flashMats.push({ m, base: m.emissive.clone() });
      }
    });
  }

  get hpFraction(): number {
    return this.state.maxHp > 0 ? this.hp / this.state.maxHp : 0;
  }

  spawn(pos: THREE.Vector3, hpScale = 1): void {
    this.alive = true;
    this.pos.copy(pos);
    this.state.maxHp = Math.round(TOWER_BASE.maxHp * hpScale);
    this.state.hp = this.state.maxHp;
    this.hp = this.state.hp;
    this.pulseTimer = 0.8 + Math.random() * 0.8;
    this.flashT = 0;
    this.rig.group.visible = true;
    this.rig.group.position.copy(this.pos);
    this.rig.group.rotation.y = Math.random() * Math.PI * 2;
    // Keep the HP bar aligned with the camera despite the rig's random yaw.
    this.bar.group.rotation.y = -this.rig.group.rotation.y;
    this.bar.set(1);
    this.bar.group.visible = true;
  }

  despawn(): void {
    this.alive = false;
    this.rig.group.visible = false;
    this.bar.group.visible = false;
    this.onFire = null;
    this.onBroken = null;
  }

  /** Returns true when this hit destroyed the tower. The Game handles rewards. */
  takeDamage(dmg: number): boolean {
    if (!this.alive) return false;
    this.hp -= dmg;
    this.flashT = 0.12;
    this.bar.set(this.hpFraction);
    if (this.hp <= 0) {
      this.alive = false;
      // NOTE: do NOT fire onBroken here — Game.damageTower owns the death
      // handling. Firing both caused double-pooling (the "disappearing tower").
      return true;
    }
    return false;
  }

  update(dt: number): void {
    if (!this.alive) return;
    this.time += dt;
    // Crystal hover + spin, halo counter-rotation.
    this.rig.crystal.position.y = this.crystalBaseY + Math.sin(this.time * 2.2) * 0.14;
    this.rig.crystal.rotation.y += dt * 1.6;
    this.rig.ring.rotation.z += dt * 0.9;
    (this.rig.ring.material as THREE.MeshBasicMaterial).opacity = 0.4 + Math.sin(this.time * 3) * 0.18;

    if (this.flashT > 0) {
      this.flashT -= dt;
      const k = Math.max(0, this.flashT / 0.12);
      for (const f of this.flashMats) {
        f.m.emissive.setRGB(
          f.base.r + (1 - f.base.r) * k,
          f.base.g + (1 - f.base.g) * k,
          f.base.b + (1 - f.base.b) * k,
        );
      }
    } else {
      for (const f of this.flashMats) f.m.emissive.copy(f.base);
    }

    // pulseTimer is advanced by Game.updateTowers (firing logic lives there).
  }
}