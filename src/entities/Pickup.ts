import * as THREE from 'three';
import { createOrangeFruit, createWatermelon, createXpOrb, makeBlobShadow } from '../models/ModelFactory';

export type PickupKind = 'orange' | 'melon' | 'xp';

export interface PickupDef {
  value: number;   // score/orange value or xp amount
  heal: number;
  harmony: number;
}

export const PICKUP_DEFS: Record<PickupKind, PickupDef> = {
  orange: { value: 1, heal: 2, harmony: 8 },
  melon: { value: 5, heal: 7, harmony: 26 },
  xp: { value: 1, heal: 0, harmony: 0 },
};

/**
 * Pickup entity with idle bob/spin, pop-in animation and magnet attraction.
 */
export class Pickup {
  kind: PickupKind;
  group: THREE.Group;
  pos = new THREE.Vector3();
  alive = false;
  def: PickupDef;
  magnetized = false;
  private spin = Math.random() * Math.PI * 2;
  private popT = 0;
  private baseY: number;

  constructor(kind: PickupKind) {
    this.kind = kind;
    this.def = PICKUP_DEFS[kind];
    this.group = kind === 'orange' ? createOrangeFruit()
      : kind === 'melon' ? createWatermelon()
      : createXpOrb();
    if (kind !== 'xp') {
      const sh = makeBlobShadow(kind === 'melon' ? 0.55 : 0.4);
      this.group.add(sh);
    }
    // Real shadow-map casting (top tier only); blob shadow covers lower tiers.
    // Skip the blob-shadow plane itself (it would cast a square).
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && !(m.material as THREE.MeshBasicMaterial).map) m.castShadow = true;
    });
    this.baseY = kind === 'xp' ? 0.55 : kind === 'melon' ? 0.5 : 0.42;
    this.group.visible = false;
  }

  spawn(pos: THREE.Vector3, popIn = true): void {
    this.alive = true;
    this.magnetized = false;
    this.pos.copy(pos);
    this.pos.y = this.baseY;
    this.popT = popIn ? 0.35 : 0;
    this.group.visible = true;
    this.group.position.copy(this.pos);
    this.group.scale.setScalar(popIn ? 0.01 : 1);
  }

  despawn(): void {
    this.alive = false;
    this.group.visible = false;
  }

  /**
   * Magnet + bob + spin. Returns true when collected (dist < radius).
   */
  update(dt: number, playerPos: THREE.Vector3, magnetRadius: number, collectRadius: number, pullSpeed: number): boolean {
    if (!this.alive) return false;
    this.spin += dt * 3;
    const toPlayer = new THREE.Vector3().subVectors(playerPos, this.pos);
    const dist = toPlayer.length();

    if (!this.magnetized && dist < magnetRadius) this.magnetized = true;

    if (this.magnetized) {
      const pull = pullSpeed * (1 + (magnetRadius - Math.min(dist, magnetRadius)) / magnetRadius * 1.5);
      this.pos.addScaledVector(toPlayer.normalize(), Math.min(pull * dt, dist));
    } else {
      this.pos.y = this.baseY + Math.sin(this.spin * 1.4) * 0.12;
    }

    if (this.popT > 0) {
      this.popT -= dt;
      const t = 1 - Math.max(0, this.popT) / 0.35;
      // Overshoot pop.
      const s = t < 0.7 ? (t / 0.7) * 1.25 : 1.25 - ((t - 0.7) / 0.3) * 0.25;
      this.group.scale.setScalar(Math.max(0.01, s));
    }

    this.group.position.copy(this.pos);
    this.group.rotation.y = this.spin;

    return dist < collectRadius;
  }
}
