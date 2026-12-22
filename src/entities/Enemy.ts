import * as THREE from 'three';
import {
  createCrocodile, createDuck, createGoose, createHedgehog, createHpBar, createLeech,
  createMosquito, createSnapper, createWasp, type EnemyRig,
} from '../models/ModelFactory';
import { ARENA_RADIUS } from '../entities/World';

export type EnemyType = 'goose' | 'mosquito' | 'croc' | 'snapper' | 'wasp' | 'leech' | 'duck' | 'hedgehog';

/** Goose feather dart fired at the player. */
export interface FeatherShot {
  mesh: THREE.Group;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  damage: number;
  alive: boolean;
}

export interface EnemyStats {
  hp: number;
  speed: number;
  radius: number;
  damage: number;
  xp: number;
  score: number;
}

export const ENEMY_BASE: Record<EnemyType, EnemyStats> = {
  goose: { hp: 26, speed: 5.0, radius: 0.85, damage: 10, xp: 2, score: 15 },
  mosquito: { hp: 9, speed: 6.4, radius: 0.5, damage: 5, xp: 1, score: 8 },
  croc: { hp: 380, speed: 3.4, radius: 2.2, damage: 26, xp: 30, score: 400 },
  // Armoured rammer: tanky, slow, reflects frontal damage, charges in bursts.
  snapper: { hp: 70, speed: 3.0, radius: 1.05, damage: 16, xp: 4, score: 30 },
  // Kamikaze flyer: fast, explodes for AoE on contact, dies on detonation.
  wasp: { hp: 12, speed: 7.6, radius: 0.5, damage: 18, xp: 2, score: 18 },
  // Vampire splitter: drains HP on touch, splits into two minis on death.
  leech: { hp: 34, speed: 4.2, radius: 0.75, damage: 8, xp: 3, score: 22 },
  // Ranged harasser: orbits at stand-off and spits quacks (wave 4+).
  duck: { hp: 20, speed: 4.6, radius: 0.8, damage: 8, xp: 2, score: 16 },
  // Curls into a spike ball: dash bounces off, aura pulse pops it open.
  hedgehog: { hp: 60, speed: 3.6, radius: 0.95, damage: 14, xp: 4, score: 26 },
};

/** Geese start spitting feathers from wave N onwards. */
export const GOOSE_RANGED_FROM_WAVE = 2;
export const FEATHER_SPEED = 15;
export const FEATHER_LIFE = 3.2;
export const FEATHER_COOLDOWN = 2.8;
// Geese spawn at the arena edge (~44u away) and must be able to harass the
// player well before they close in, so the firing range is large.
export const FEATHER_RANGE = 13; // was 30 — geese shot across the whole arena

// Duck quack volley tuning.
export const DUCK_COOLDOWN = 2.4;
export const DUCK_RANGE = 12;
// Hedgehog curl tuning.
export const HEDGE_CURL_RANGE = 4.5;
export const HEDGE_CURL_TIME = 2.2;

export type CrocState = 'chase' | 'telegraph' | 'lunge' | 'recover' | 'stunned';

/** Snapper charge state machine. */
export type SnapState = 'walk' | 'wind' | 'charge' | 'cool' | 'dive';
/** Wasp dive state machine. */
export type WaspState = 'fly' | 'dive';

/**
 * Enemy with pooled lifecycle. AI: chase + wobble (goose/mosquito),
 * croc runs a telegraph→lunge state machine.
 */
export class Enemy {
  type: EnemyType;
  rig: EnemyRig;
  stats: EnemyStats;
  hp = 0;
  pos = new THREE.Vector3();
  vel = new THREE.Vector3();
  kb = new THREE.Vector3(); // knockback velocity
  alive = false;
  attackCd = 0;
  wobblePhase = Math.random() * Math.PI * 2;
  yaw = 0;

  // croc state machine
  crocState: CrocState = 'chase';
  crocTimer = 0;
  lungeDir = new THREE.Vector3(0, 0, 1);
  lungeHit = false;
  onLungeStart: ((pos: THREE.Vector3, dir: THREE.Vector3) => void) | null = null;
  onTelegraphStart: ((pos: THREE.Vector3) => void) | null = null;

  // ranged (goose)
  shootCd = 1.5 + Math.random() * 2;
  onShoot: ((pos: THREE.Vector3, dir: THREE.Vector3) => void) | null = null;

  // build-system hooks
  stunTimer = 0; // stunned by Static Field / Zen Wave: no AI, no attacks
  slowMul = 1;   // puddle slow multiplier (1 = normal speed)

  // hedgehog curl state machine
  hedgeState: 'walk' | 'curl' = 'walk';
  hedgeTimer = 0;
  // duck orbit direction (flipped randomly so crowds don't stack)
  orbitDir = Math.random() < 0.5 ? 1 : -1;

  // overhead HP bar
  bar: ReturnType<typeof createHpBar>;
  barHeight: number;

  /** True while the croc is winding up / lunging (used for FX). */
  get lunging(): boolean { return this.type === 'croc' && this.crocState === 'lunge'; }

  private flashMats: { m: THREE.MeshLambertMaterial; base: THREE.Color }[] = [];
  private flashT = 0;
  private squash = 0;
  private time = 0;
  private hpScale = 1;

  constructor(type: EnemyType) {
    this.type = type;
    this.rig =
      type === 'goose' ? createGoose()
      : type === 'mosquito' ? createMosquito()
      : type === 'croc' ? createCrocodile()
      : type === 'snapper' ? createSnapper()
      : type === 'wasp' ? createWasp()
      : type === 'leech' ? createLeech()
      : type === 'duck' ? createDuck()
      : createHedgehog();
    // Real shadow-map casting (top tier only; shadow pass is the cost).
    this.rig.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
    this.stats = { ...ENEMY_BASE[type] };
    this.rig.group.visible = false;
    this.collectMaterials();

    const isBoss = type === 'croc';
    const widths: Record<EnemyType, number> = { goose: 1.5, mosquito: 1.0, croc: 3.4, snapper: 1.6, wasp: 1.0, leech: 1.3, duck: 1.4, hedgehog: 1.5 };
    const heights: Record<EnemyType, number> = { mosquito: 2.0, goose: 2.3, croc: 3.4, snapper: 2.0, wasp: 1.7, leech: 1.9, duck: 2.2, hedgehog: 1.8 };
    this.barHeight = heights[type];
    this.bar = createHpBar(isBoss ? 3.4 : widths[type], isBoss ? 0.34 : 0.22, this.barHeight, isBoss ? 'boss' : 'enemy');
    this.bar.group.visible = false;
    this.rig.group.add(this.bar.group);
  }

  // snapper machine
  snapState: SnapState = 'walk';
  snapTimer = 0;
  chargeDir = new THREE.Vector3(0, 0, 1);
  /** Mini leech flag: smaller, weaker, no further splitting. */
  isMini = false;
  onSplit: ((pos: THREE.Vector3, mini: boolean) => void) | null = null;
  onExplode: ((pos: THREE.Vector3) => void) | null = null;
  onDrain: ((amount: number) => void) | null = null;

  /** HP fraction 0..1 for the overhead bar. */
  get hpFraction(): number {
    return this.stats.hp * this.hpScale > 0 ? this.hp / (this.stats.hp * this.hpScale) : 0;
  }

  /** Current maximum HP after wave scaling. */
  get maxHp(): number {
    return this.stats.hp * this.hpScale;
  }

  private collectMaterials(): void {
    this.rig.group.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        const m = mesh.material as THREE.MeshLambertMaterial;
        if (m && m.emissive) {
          this.flashMats.push({ m, base: m.emissive.clone() });
        }
      }
    });
  }

  spawn(pos: THREE.Vector3, hpScale = 1, speedScale = 1, ranged = false, mini = false): void {
    this.hpScale = hpScale;
    this.isMini = mini;
    // Minis are 45% the size and half health.
    const sizeMul = mini ? 0.55 : 1;
    this.hp = this.stats.hp * hpScale * (mini ? 0.5 : 1);
    this.alive = true;
    this.pos.copy(pos);
    this.pos.y = this.type === 'mosquito' || this.type === 'wasp' ? 1.3 + Math.random() * 0.5 : 0;
    this.vel.set(0, 0, 0);
    this.kb.set(0, 0, 0);
    this.attackCd = 0.5;
    this.stunTimer = 0;
    this.slowMul = 1;
    this.crocState = 'chase';
    this.crocTimer = 1 + Math.random();
    this.lungeHit = false;
    this.flashT = 0;
    this.squash = 0;
    this.shootCd = 1.2 + Math.random() * 2.2;
    this.ranged = ranged;
    this.snapState = 'walk';
    this.hedgeState = 'walk';
    this.hedgeTimer = 0;
    this.snapTimer = 1 + Math.random() * 1.5;
    this.rig.group.visible = true;
    this.rig.group.position.copy(this.pos);
    this.rig.group.rotation.set(0, 0, 0);
    this.rig.group.scale.setScalar(sizeMul);
    this.baseScale = sizeMul;
    this.speedScale = speedScale;
    this.bar.set(this.hpFraction);
    this.bar.group.visible = true;
  }

  ranged = false;
  baseScale = 1;

  speedScale = 1;

  despawn(): void {
    this.alive = false;
    this.rig.group.visible = false;
    this.bar.group.visible = false;
    this.onShoot = null;
    this.onLungeStart = null;
    this.onTelegraphStart = null;
  }

  get isBoss(): boolean { return this.type === 'croc'; }

  /** Returns true if this hit killed the enemy. */
  takeDamage(dmg: number, knockDir?: THREE.Vector3, knockPower = 6, fromDir?: THREE.Vector3): boolean {
    if (!this.alive) return false;
    // Snapper shell: reflects most damage coming from its front (the head side).
    // Hit from behind/side it takes full damage — punishes lazy face-tanking.
    let applied = dmg;
    if (this.type === 'hedgehog' && this.hedgeState === 'curl') applied = dmg * 0.1; // spike ball armor
    if (this.type === 'snapper' && fromDir && fromDir.lengthSq() > 0.001) {
      const facing = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
      const frontal = facing.dot(fromDir.clone().setY(0).normalize());
      if (frontal > 0.35) applied = dmg * 0.35;
    }
    this.hp -= applied;
    this.flashT = 0.12;
    this.squash = this.isBoss ? 0.25 : 0.7;
    if (knockDir) {
      const power = this.isBoss || this.type === 'snapper' ? knockPower * 0.25 : knockPower;
      this.kb.addScaledVector(knockDir, power);
    }
    if (this.type === 'croc' && this.crocState === 'lunge' && this.hp < this.stats.hp * this.hpScale * 0.5) {
      // Interrupting a lunge below half HP — break out.
      this.crocState = 'recover';
      this.crocTimer = 0.8;
    }
    this.bar.set(this.hpFraction);
    return this.hp <= 0;
  }

  update(dt: number, playerPos: THREE.Vector3, playerRadius: number, separation: THREE.Vector3): void {
    if (!this.alive) return;
    this.time += dt;
    this.attackCd = Math.max(0, this.attackCd - dt);

    const toPlayer = new THREE.Vector3().subVectors(playerPos, this.pos);
    toPlayer.y = 0;
    const dist = toPlayer.length();
    if (dist > 0.001) toPlayer.divideScalar(dist);

    let move = new THREE.Vector3();

    const stunned = this.stunTimer > 0;
    if (stunned) this.stunTimer -= dt; // frozen: Static Field / Zen Wave stun

    if (stunned) {
      // Stay put; separation/knockback still apply below so crowds jostle.
    } else if (this.type === 'croc') {
      move.copy(this.updateCroc(dt, toPlayer, dist));
    } else if (this.type === 'snapper') {
      move.copy(this.updateSnapper(dt, toPlayer, dist));
    } else if (this.type === 'wasp') {
      move.copy(this.updateWasp(dt, toPlayer, dist));
    } else if (this.type === 'leech') {
      move.copy(this.updateLeech(dt, toPlayer, dist));
    } else if (this.type === 'hedgehog') {
      if (this.hedgeState === 'curl') {
        this.hedgeTimer -= dt;
        // Unroll once the player backs off or the curl timer expires.
        if (this.hedgeTimer <= 0 && dist > HEDGE_CURL_RANGE + 1) this.uncurl();
      } else {
        const speed = this.stats.speed * this.speedScale * this.slowMul;
        move.addScaledVector(toPlayer, 1);
        if (move.lengthSq() > 0.001) move.normalize().multiplyScalar(speed);
        if (dist < HEDGE_CURL_RANGE) this.curlUp();
      }
    } else if (this.type === 'duck') {
      move.copy(this.updateDuck(dt, toPlayer, dist));
    } else {
      const speed = this.stats.speed * this.speedScale * this.slowMul;
      // Chase with a sinusoidal wobble so movement feels alive.
      this.wobblePhase += dt * (this.type === 'mosquito' ? 9 : 5);
      const wobbleAmp = this.type === 'mosquito' ? 0.9 : 0.35;
      const perp = new THREE.Vector3(-toPlayer.z, 0, toPlayer.x);
      move.addScaledVector(toPlayer, 1).addScaledVector(perp, Math.sin(this.wobblePhase) * wobbleAmp);
      if (move.lengthSq() > 0.001) move.normalize().multiplyScalar(speed);
      // Mosquitoes hover.
      if (this.type === 'mosquito') {
        this.pos.y = 1.2 + Math.sin(this.time * 6 + this.wobblePhase) * 0.25;
      }
    }

    // Apply movement + separation + knockback.
    this.pos.x += (move.x + separation.x) * dt;
    this.pos.z += (move.z + separation.z) * dt;
    this.pos.addScaledVector(this.kb, dt);
    this.kb.multiplyScalar(Math.max(0, 1 - 7 * dt));

    // Keep inside extended arena (enemies may spawn slightly outside).
    const d = Math.hypot(this.pos.x, this.pos.z);
    const maxR = ARENA_RADIUS + 6;
    if (d > maxR) {
      this.pos.x *= maxR / d;
      this.pos.z *= maxR / d;
    }

    this.rig.group.position.copy(this.pos);

    // Ranged attack (goose feathers / duck quacks from a stand-off distance).
    if (!stunned && this.ranged && (this.type === 'goose' || this.type === 'duck')) {
      this.shootCd -= dt;
      const isDuck = this.type === 'duck';
      const range = isDuck ? DUCK_RANGE : FEATHER_RANGE;
      const cd = isDuck ? DUCK_COOLDOWN : FEATHER_COOLDOWN;
      if (this.shootCd <= 0 && dist > 4 && dist < range) {
        this.shootCd = cd * (0.75 + Math.random() * 0.5);
        const dir = toPlayer.clone();
        this.onShoot?.(this.pos.clone().setY(isDuck ? 1.0 : 1.3), dir);
      }
    }

    // Leech slowly regenerates while alive (vampire sustain).
    if (!stunned && this.type === 'leech' && this.hp < this.maxHp) {
      this.hp = Math.min(this.maxHp, this.hp + 2.5 * dt);
      this.bar.set(this.hpFraction);
    }
    // Wasp hover bob.
    if (this.type === 'wasp') {
      this.pos.y = 1.5 + Math.sin(this.time * 8 + this.wobblePhase) * 0.2;
    }

    // Face the player.
    if (dist > 0.5) {
      const targetYaw = Math.atan2(toPlayer.x, toPlayer.z);
      let dy = (targetYaw - this.yaw) % (Math.PI * 2);
      if (dy > Math.PI) dy -= Math.PI * 2;
      if (dy < -Math.PI) dy += Math.PI * 2;
      this.yaw += dy * Math.min(1, dt * 6);
      this.rig.group.rotation.y = this.yaw;
    }
    // Counter-rotate the HP bar: sprites billboard to the camera, but their
    // local offset would otherwise swing around with the rig's yaw, making the
    // fill drift away from its track on screen.
    this.bar.group.rotation.y = -this.rig.group.rotation.y;

    this.animate(dt, move);
    this.updateFlash(dt);
  }

  private updateCroc(dt: number, toPlayer: THREE.Vector3, dist: number): THREE.Vector3 {
    const speed = this.stats.speed * this.speedScale;
    switch (this.crocState) {
      case 'chase': {
        this.crocTimer -= dt;
        if (dist < 14 && this.crocTimer <= 0) {
          this.crocState = 'telegraph';
          this.crocTimer = 0.95;
          this.onTelegraphStart?.(this.pos);
          return new THREE.Vector3();
        }
        return toPlayer.clone().multiplyScalar(speed);
      }
      case 'telegraph': {
        this.crocTimer -= dt;
        // Face player while telegraphing.
        this.yaw = Math.atan2(toPlayer.x, toPlayer.z);
        if (this.crocTimer <= 0) {
          this.crocState = 'lunge';
          // Fixed duration + fixed distance: the lunge can never overshoot
          // the arena or run forever, no matter the frame rate.
          this.crocTimer = 0.5;
          this.lungeHit = false;
          this.lungeDir.copy(toPlayer);
          this.onLungeStart?.(this.pos, this.lungeDir);
        }
        return new THREE.Vector3();
      }
      case 'lunge': {
        this.crocTimer -= dt;
        if (this.crocTimer <= 0) {
          // Hard stop — always returns to a recover window.
          this.crocState = 'recover';
          this.crocTimer = 1.1 + Math.random() * 0.7;
          return new THREE.Vector3();
        }
        return this.lungeDir.clone().multiplyScalar(speed * 4.2);
      }
      case 'recover': {
        this.crocTimer -= dt;
        if (this.crocTimer <= 0) {
          this.crocState = 'chase';
          this.crocTimer = 1.4 + Math.random() * 1.0;
        }
        return new THREE.Vector3();
      }
      case 'stunned': {
        this.crocTimer -= dt;
        if (this.crocTimer <= 0) {
          this.crocState = 'chase';
          this.crocTimer = 0.8;
        }
        return new THREE.Vector3();
      }
    }
  }

  /**
   * Snapper: slow armoured approach, then a telegraphed straight charge.
   * Its shell reflects a chunk of frontal damage (handled in takeDamage),
   * so the player must dash around to its soft back side.
   */
  private updateSnapper(dt: number, toPlayer: THREE.Vector3, dist: number): THREE.Vector3 {
    const speed = this.stats.speed * this.speedScale;
    switch (this.snapState) {
      case 'walk': {
        this.snapTimer -= dt;
        if (dist < 12 && this.snapTimer <= 0) {
          this.snapState = 'wind';
          this.snapTimer = 0.7;
          this.chargeDir.copy(toPlayer);
          this.onTelegraphStart?.(this.pos);
        }
        return toPlayer.clone().multiplyScalar(speed);
      }
      case 'wind': {
        this.snapTimer -= dt;
        this.yaw = Math.atan2(this.chargeDir.x, this.chargeDir.z);
        if (this.snapTimer <= 0) {
          this.snapState = 'charge';
          this.snapTimer = 0.75;
        }
        return new THREE.Vector3();
      }
      case 'charge': {
        this.snapTimer -= dt;
        if (this.snapTimer <= 0) {
          this.snapState = 'cool';
          this.snapTimer = 1.2 + Math.random() * 0.8;
          return new THREE.Vector3();
        }
        return this.chargeDir.clone().multiplyScalar(speed * 4.6);
      }
      case 'cool': {
        this.snapTimer -= dt;
        if (this.snapTimer <= 0) {
          this.snapState = 'walk';
          this.snapTimer = 1.5 + Math.random();
        }
        // Drift slowly toward the player while cooling down.
        return toPlayer.clone().multiplyScalar(speed * 0.4);
      }
    }
    return new THREE.Vector3();
  }

  /**
   * Wasp: orbits at range, then locks on and dives. Detonation on contact is
   * handled by the Game (explode + AoE); here we just steer.
   */
  private updateWasp(dt: number, toPlayer: THREE.Vector3, dist: number): THREE.Vector3 {
    const speed = this.stats.speed * this.speedScale;
    this.wobblePhase += dt * 11;
    if (this.snapState === 'dive') {
      // Committed dive: hold the locked direction, no steering — but with a
      // timeout AND an arena abort, otherwise a missed dive flies off the map
      // and the wasp gets stuck outside forever.
      this.snapTimer -= dt;
      const outside = Math.hypot(this.pos.x, this.pos.z) > ARENA_RADIUS + 1;
      if (this.snapTimer <= 0 || outside) {
        this.snapState = 'walk';
        this.snapTimer = 1.4 + Math.random();
      } else {
        return this.chargeDir.clone().multiplyScalar(speed * 1.35);
      }
    }
    // Fly phase: strafe around the player at mid range until the dive cooldown pops.
    this.snapTimer -= dt;
    const perp = new THREE.Vector3(-toPlayer.z, 0, toPlayer.x);
    const orbit = perp.multiplyScalar(Math.sin(this.wobblePhase) * 0.8).add(toPlayer);
    if (orbit.lengthSq() > 0.001) orbit.normalize();
    if (this.snapTimer <= 0 && dist < 11) {
      this.snapState = 'dive';
      this.chargeDir.copy(toPlayer);
      this.snapTimer = 2.2; // dive timeout; reverts to fly if it misses
      this.onTelegraphStart?.(this.pos);
    }
    return orbit.multiplyScalar(speed);
  }

  /**
   * Leech: relentless slow chase. On contact it drains (see Game.updateContacts)
   * and heals itself; on death the Game splits it into two minis.
   */
  private updateLeech(dt: number, toPlayer: THREE.Vector3, dist: number): THREE.Vector3 {
    const speed = this.stats.speed * this.speedScale * (this.isMini ? 1.25 : 1);
    this.wobblePhase += dt * 6;
    const perp = new THREE.Vector3(-toPlayer.z, 0, toPlayer.x);
    const move = toPlayer.clone().addScaledVector(perp, Math.sin(this.wobblePhase) * 0.4);
    if (move.lengthSq() > 0.001) move.normalize().multiplyScalar(speed);
    return move;
  }

  /** Hedgehog curls into a spike ball (dash-immune; aura pops it). */
  curlUp(): void {
    if (this.hedgeState === 'curl') return;
    this.hedgeState = 'curl';
    this.hedgeTimer = HEDGE_CURL_TIME;
  }

  uncurl(): void {
    this.hedgeState = 'walk';
  }

  /** Duck strafe AI: hold ~7-9u from the player and circle sideways. */
  private updateDuck(dt: number, toPlayer: THREE.Vector3, dist: number): THREE.Vector3 {
    if (Math.random() < dt * 0.3) this.orbitDir *= -1;
    const speed = this.stats.speed * this.speedScale * this.slowMul;
    const tangent = new THREE.Vector3(-toPlayer.z * this.orbitDir, 0, toPlayer.x * this.orbitDir);
    const move = new THREE.Vector3();
    if (dist > 9) move.addScaledVector(toPlayer, 1); // close in
    else if (dist < 6) move.addScaledVector(toPlayer, -1); // keep distance
    move.addScaledVector(tangent, 0.9); // strafe
    if (move.lengthSq() > 0.001) move.normalize().multiplyScalar(speed);
    return move;
  }

  private animate(dt: number, move: THREE.Vector3): void {
    const p = this.rig.anim.parts;
    const speed = move.length();
    this.squash += (0 - this.squash) * Math.min(1, dt * 9);
    const sq = this.squash;

    if (this.rig.anim.kind === 'goose') {
      // Waddle roll + wing flap by speed.
      this.rig.group.rotation.z = Math.sin(this.time * 9) * 0.09 * Math.min(1, speed / 4);
      const flap = Math.sin(this.time * (6 + speed)) * 0.35 * Math.min(1, speed / 3);
      (p.wingL as THREE.Mesh).rotation.z = 0.2 + flap;
      (p.wingR as THREE.Mesh).rotation.z = -0.2 - flap;
      this.rig.group.scale.set(1 + sq * 0.2, 1 - sq * 0.3, 1 + sq * 0.12);
    } else if (this.rig.anim.kind === 'mosquito') {
      (p.wingL as THREE.Mesh).rotation.z = Math.sin(this.time * 60) * 0.9;
      (p.wingR as THREE.Mesh).rotation.z = -Math.sin(this.time * 60) * 0.9;
      this.rig.group.scale.set(1 + sq * 0.25, 1 - sq * 0.3, 1);
    } else if (this.rig.anim.kind === 'snapper') {
      // Heavy plod; tucks in and shudders while winding up a charge.
      const wind = this.snapState === 'wind' ? Math.sin(this.time * 30) * 0.06 : 0;
      const chargeLean = this.snapState === 'charge' ? 0.18 : 0;
      this.rig.group.rotation.x += (chargeLean - this.rig.group.rotation.x) * Math.min(1, dt * 10);
      const s = this.baseScale;
      this.rig.group.scale.set(s * (1 + sq * 0.15 + wind), s * (1 - sq * 0.2), s * (1 + sq * 0.1));
    } else if (this.rig.anim.kind === 'wasp') {
      // Frantic wing blur + dive stretch.
      const flap = this.snapState === 'dive' ? 0.3 : 1.0;
      (p.wingL as THREE.Object3D).rotation.z = Math.sin(this.time * 80) * 0.9 * flap;
      (p.wingR as THREE.Object3D).rotation.z = -Math.sin(this.time * 80) * 0.9 * flap;
      const s = this.baseScale;
      const stretch = this.snapState === 'dive' ? 0.35 : 0;
      this.rig.group.scale.set(s * (1 - stretch * 0.3 + sq * 0.2), s * (1 + stretch + sq * 0.2), s * (1 + stretch * 0.6));
    } else if (this.rig.anim.kind === 'leech') {
      // Squishy pulsing blob.
      const pulse = 1 + Math.sin(this.time * 5) * 0.08;
      const s = this.baseScale;
      this.rig.group.scale.set(s * pulse * (1 + sq * 0.2), s * (2 - pulse) * (1 - sq * 0.25), s * pulse);
    } else if (this.rig.anim.kind === 'hedgehog') {
      const s = this.baseScale;
      if (this.hedgeState === 'curl') {
        // Ball: squashed, shivering, head tucked away.
        (p.head as THREE.Object3D).visible = false;
        (p.spikes as THREE.Object3D).position.y = -0.1;
        const shim = Math.sin(this.time * 26) * 0.03;
        this.rig.group.scale.set(s * (1.08 + shim), s * 0.72, s * (1.08 + shim));
      } else {
        (p.head as THREE.Object3D).visible = true;
        (p.spikes as THREE.Object3D).position.y = 0;
        this.rig.group.rotation.z = Math.sin(this.time * 10) * 0.07 * Math.min(1, speed / 4);
        this.rig.group.scale.set(s * (1 + sq * 0.15), s * (1 - sq * 0.2), s * (1 + sq * 0.1));
      }
    } else if (this.rig.anim.kind === 'duck') {
      // Goose-like waddle with a softer flap.
      this.rig.group.rotation.z = Math.sin(this.time * 8) * 0.1 * Math.min(1, speed / 4);
      const flap = Math.sin(this.time * (5 + speed)) * 0.3 * Math.min(1, speed / 3);
      (p.wingL as THREE.Mesh).rotation.z = 0.2 + flap;
      (p.wingR as THREE.Mesh).rotation.z = -0.2 - flap;
      this.rig.group.scale.set(1 + sq * 0.2, 1 - sq * 0.3, 1 + sq * 0.12);
    } else {
      // Croc: jaw opens during telegraph/lunge, body slithers.
      const jawOpen = this.crocState === 'telegraph' ? 0.55 : this.crocState === 'lunge' ? 0.75 : 0.06;
      const jaw = p.jaw as THREE.Mesh;
      jaw.position.y += ((0.48 - jawOpen * 0.35) - jaw.position.y) * Math.min(1, dt * 10);
      jaw.rotation.x += ((jawOpen * 0.5) - jaw.rotation.x) * Math.min(1, dt * 10);
      // Slither: tail swings.
      const slither = Math.sin(this.time * (this.crocState === 'lunge' ? 14 : 5)) * 0.12;
      (p.tail1 as THREE.Mesh).rotation.y = slither;
      (p.tail2 as THREE.Mesh).rotation.y = slither * 1.6;
      (p.tail3 as THREE.Mesh).rotation.y = slither * 2.2;
      const telegraphSquash = this.crocState === 'telegraph' ? Math.sin(this.time * 22) * 0.04 : 0;
      this.rig.group.scale.set(1 + sq * 0.15, 1 - sq * 0.2 + telegraphSquash, 1 + sq * 0.1);
      // Legs swing.
      const legSwing = Math.sin(this.time * 6) * 0.5 * Math.min(1, speed / 3);
      this.rig.group.traverse((o) => {
        const pivot = (o as any).pivot as THREE.Group | undefined;
        if (pivot) pivot.rotation.x = legSwing * (pivot.position.z > 0 ? 1 : -1);
      });
    }
  }

  private updateFlash(dt: number): void {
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
  }

  dispose(): void { /* pooled; geometry/materials are per-instance but reused */ }
}
