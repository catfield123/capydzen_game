import * as THREE from 'three';
import { createCapybara, createHpBar, type BarRig, type CapybaraRig, type SkinId } from '../models/ModelFactory';
import { ARENA_RADIUS } from '../entities/World';
import type { EventBus } from '../core/EventBus';

function lerpAngle(a: number, b: number, t: number): number {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

export interface CapybaraStats {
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
  // --- mechanical flags (build system, docs/BUILD_SYSTEM.md) ---
  thorns: number;
  secondWind: boolean;
  auraStun: number;
  luckyChance: number;
  melonLove: boolean;
  zenMaestro: boolean;
  pawVortex: boolean;
  totemBreaker: boolean;
  sharpEye: boolean;
}

export const BASE_STATS: CapybaraStats = {
  maxHp: 100,
  speed: 9.5,
  dashCooldown: 2.0,
  dashDuration: 0.22,
  dashDamage: 30,
  dashRange: 1,
  magnetRadius: 3.2,
  auraRadius: 4.2,
  auraDamage: 12,
  auraCooldown: 1.15,
  fruitValue: 1,
  contactInvuln: 0.6,
  regenRate: 0,
  thorns: 0,
  secondWind: false,
  auraStun: 0,
  luckyChance: 0,
  melonLove: false,
  zenMaestro: false,
  pawVortex: false,
  totemBreaker: false,
  sharpEye: false,
};

/**
 * The capybara: movement, dash with i-frames, and all procedural animation
 * (walk cycle, breathing, blinking, squash & stretch, lean into turns).
 */
export class Capybara {
  rig: CapybaraRig;
  stats: CapybaraStats;
  hp: number;
  pos = new THREE.Vector3(0, 0, 0);
  vel = new THREE.Vector3();
  yaw = 0;
  radius = 1.15;
  /** Overhead HP bar (world-space sprite). */
  bar: BarRig;

  dashTimer = 0;
  dashCdTimer = 0;
  invulnTimer = 0;
  dashDir = new THREE.Vector3(0, 0, 1);
  /** Rain event: looser velocity blend (capybara slides). */
  slippery = false;
  /** Second Wind mechanic: consumed once per wave, re-armed by Game. */
  secondWindUsed = false;
  /** Set for one frame when Second Wind triggers (Game reads + clears). */
  secondWindTriggered = false;
  /** Mud Shield: 0..0.7 damage reduction while active (set by Game). */
  damageReduce = 0;

  private walkPhase = 0;
  private squash = 0;       // >0 squashed, <0 stretched
  private blinkTimer = 2 + Math.random() * 3;
  private blinkT = 0;
  private time = 0;
  private bus: EventBus;

  /** Stats object is owned by the Game and shared by reference — upgrades mutate it live. */
  constructor(bus: EventBus, skin: SkinId = 'classic', stats?: CapybaraStats) {
    this.bus = bus;
    this.rig = createCapybara(skin);
    // Real shadow-map casting (only used on the top quality tier).
    this.rig.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
    this.stats = stats ?? { ...BASE_STATS };
    this.hp = this.stats.maxHp;
    this.bar = createHpBar(1.7, 0.26, 2.75, 'capy');
    this.bar.set(1);
    this.rig.group.add(this.bar.group);
  }

  /** Sync the overhead HP bar. Call each frame. */
  updateBar(): void {
    this.bar.set(this.hp / this.stats.maxHp);
  }

  get dashing(): boolean { return this.dashTimer > 0; }
  get invulnerable(): boolean { return this.invulnTimer > 0 || this.dashTimer > 0; }
  get dashCooldownFraction(): number {
    return Math.max(0, this.dashCdTimer / this.stats.dashCooldown);
  }

  tryDash(moveDir: THREE.Vector2): boolean {
    if (this.dashCdTimer > 0 || this.dashTimer > 0) return false;
    this.dashTimer = this.stats.dashDuration;
    this.dashCdTimer = this.stats.dashCooldown;
    const dir = new THREE.Vector3(moveDir.x, 0, moveDir.y);
    this.dashDir.copy(dir.lengthSq() > 0.01 ? dir.normalize() : this.lastFlatDir());
    this.squash = -0.55; // stretch
    this.bus.emit('capybara:dash', this.pos, this.dashDir);
    return true;
  }

  private lastFlatDir(): THREE.Vector3 {
    const d = new THREE.Vector3(this.vel.x, 0, this.vel.z);
    return d.lengthSq() > 0.01 ? d.normalize() : new THREE.Vector3(0, 0, 1);
  }

  takeHit(dmg: number, fromDir?: THREE.Vector3): boolean {
    if (this.invulnerable) return false;
    // Mud Shield (skill): flat damage reduction while active.
    dmg *= 1 - this.damageReduce;
    // Second Wind: one free save per wave — survive a lethal hit at 30 HP.
    if (this.stats.secondWind && !this.secondWindUsed && this.hp - dmg <= 0) {
      this.secondWindUsed = true;
      this.secondWindTriggered = true;
      this.hp = 30;
      this.invulnTimer = 1;
      this.squash = 1;
      this.bus.emit('capybara:secondWind', this.pos, 0);
      return true;
    }
    this.hp = Math.max(0, this.hp - dmg);
    this.invulnTimer = this.stats.contactInvuln;
    this.squash = 0.8;
    if (fromDir) {
      this.vel.addScaledVector(fromDir, 9);
    }
    this.bus.emit('capybara:hurt', this.pos, dmg);
    return true;
  }

  heal(amount: number): void {
    this.hp = Math.min(this.stats.maxHp, this.hp + amount);
  }

  update(dt: number, moveDir: THREE.Vector2, snapCameraTo?: THREE.Vector3): void {
    this.time += dt;
    const s = this.stats;

    // ----- timers -----
    this.dashTimer = Math.max(0, this.dashTimer - dt);
    this.dashCdTimer = Math.max(0, this.dashCdTimer - dt);
    this.invulnTimer = Math.max(0, this.invulnTimer - dt);

    // ----- movement -----
    const targetSpeed = s.speed * (this.dashing ? 3.1 * s.dashRange : 1);
    let ax: number, az: number;
    if (this.dashing) {
      ax = this.dashDir.x * targetSpeed;
      az = this.dashDir.z * targetSpeed;
    } else {
      ax = moveDir.x * targetSpeed;
      az = moveDir.y * targetSpeed;
    }
    const blend = this.slippery
      ? 1 - Math.pow(0.02, dt) // wet ground: slides instead of stopping
      : 1 - Math.pow(0.0000005, dt); // very snappy
    this.vel.x += (ax - this.vel.x) * blend;
    this.vel.z += (az - this.vel.z) * blend;
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;

    // Arena clamp (soft).
    const distC = Math.hypot(this.pos.x, this.pos.z);
    const maxR = ARENA_RADIUS - 1.4;
    if (distC > maxR) {
      const k = maxR / distC;
      this.pos.x *= k;
      this.pos.z *= k;
    }
    this.rig.group.position.set(this.pos.x, 0, this.pos.z);
    if (snapCameraTo) snapCameraTo.copy(this.pos);

    // ----- facing -----
    const hSpeed = Math.hypot(this.vel.x, this.vel.z);
    if (hSpeed > 0.6) {
      const targetYaw = Math.atan2(this.vel.x, this.vel.z);
      this.yaw = lerpAngle(this.yaw, targetYaw, Math.min(1, dt * 9));
    }
    this.rig.group.rotation.y = this.yaw;
    // Keep the overhead HP bar aligned with the camera (see Enemy.update).
    this.bar.group.rotation.y = -this.yaw;

    // ----- squash & stretch -----
    this.squash += (0 - this.squash) * Math.min(1, dt * 7);
    const sq = this.squash;
    const breath = 1 + Math.sin(this.time * 2.1) * 0.015;
    this.rig.body.scale.set(1.05 * (1 + sq * 0.16), 0.78 * (1 - sq * 0.26) * breath, 1.42 * (1 + sq * 0.1));

    // ----- walk cycle & bob -----
    const moveAmt = Math.min(1, hSpeed / s.speed);
    this.walkPhase += hSpeed * dt * 1.9;
    const legSwing = Math.sin(this.walkPhase) * 0.65 * moveAmt;
    const pivots = this.rig.legs.map((l) => (l as any).pivot as THREE.Group);
    for (let i = 0; i < 4; i++) {
      const sign = i % 2 === 0 ? 1 : -1;
      if (pivots[i]) pivots[i].rotation.x = legSwing * sign * (i < 2 ? 1 : -1) * -1;
    }
    const bob = Math.abs(Math.sin(this.walkPhase)) * 0.09 * moveAmt;
    this.rig.group.position.y = bob;
    // Lean forward when running, lean into dash.
    const lean = Math.min(0.16, hSpeed * 0.012) + (this.dashing ? 0.14 : 0);
    this.rig.group.rotation.x += (lean - this.rig.group.rotation.x) * Math.min(1, dt * 8);

    // ----- head look (slight) -----
    this.rig.headGroup.rotation.y = Math.sin(this.time * 0.7) * 0.08;
    this.rig.headGroup.rotation.x = Math.sin(this.walkPhase * 2) * 0.04 * moveAmt;

    // ----- blinking -----
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      this.blinkTimer = 2.2 + Math.random() * 3.4;
      this.blinkT = 0.14;
    }
    if (this.blinkT > 0) {
      this.blinkT -= dt;
      for (const eye of this.rig.eyes) eye.scale.y = 0.012;
    } else {
      for (const eye of this.rig.eyes) eye.scale.y = 0.075;
    }

    // ----- i-frame blink -----
    if (this.invulnTimer > 0 && !this.dashing) {
      this.rig.group.visible = Math.floor(this.time * 14) % 2 === 0;
    } else {
      this.rig.group.visible = true;
    }
  }

  dispose(scene: THREE.Scene): void {
    scene.remove(this.rig.group);
  }

  /** 0..1 dash recharge progress (1 = ready). */
  get dashReadiness(): number {
    return 1 - Math.max(0, Math.min(1, this.dashCdTimer / this.stats.dashCooldown));
  }
}
