import * as THREE from 'three';
import { Sfx } from './audio/Sfx';
import { Music } from './audio/Music';
import { PERKS, SKINS, UPGRADES, upgradeById, type MutableStats, type Tag, type UpgradeDef } from './data/upgrades';
import { skillById, skillCd, type SkillKind } from './data/skills';
import { hashString, mulberry32, todayKey } from './core/rng';
import { CameraRig } from './core/CameraRig';
import { EventBus } from './core/EventBus';
import { Input } from './core/Input';
import { TimeControl } from './core/TimeControl';
import { Capybara, type CapybaraStats } from './entities/Capybara';
import { Enemy, FEATHER_LIFE, FEATHER_SPEED, GOOSE_RANGED_FROM_WAVE, type EnemyType, type FeatherShot } from './entities/Enemy';
import { Pickup, type PickupKind } from './entities/Pickup';
import { Tower } from './entities/Tower';
import { AURA_RADIUS_MAX, ARENA_RADIUS, inPond, POND, POND_CROC_HEAL_PER_SEC, POND_HEAL_PER_SEC, World } from './entities/World';

/** Aura radius can never exceed 1.25x the pond radius, no matter the stacking. */
function clampAuraRadius(s: { auraRadius: number }): void {
  if (s.auraRadius > AURA_RADIUS_MAX) s.auraRadius = AURA_RADIUS_MAX;
}
import { FloatTextSystem } from './juice/FloatText';
import { ParticleSystem } from './juice/ParticleSystem';
import { ScreenFx } from './juice/ScreenFx';
import { createAuraDisc, createDuckShot, createFeatherProjectile, createKoi, createPulseRing, createTowerBolt, type SkinId } from './models/ModelFactory';
import type { PlatformAdapter } from './platform/types';
import { DEFAULT_SAVE, type SaveData } from './platform/types';
import { OrientationManager } from './platform/orientation';
import { UiManager } from './ui/UiManager';

/** A wave force-ends after this many seconds even if the field isn't clean,
 *  so the next wave always arrives on schedule and leftovers stay dangerous. */
const WAVE_TIME_MAX = 50;

/** Optional: URL of a tiny backend (e.g. Cloudflare Worker) holding the bot
 *  token for native `WebApp.shareMessage` rich cards. Empty = plain share. */
const SHARE_PROXY_URL = '';
import { getLang, setLang, t } from './ui/i18n';

export type GameState = 'menu' | 'playing' | 'upgrade' | 'paused' | 'gameover';
export type PhaseType = 'intro' | 'chill' | 'warning' | 'wave' | 'chase';

interface RingFx {
  mesh: THREE.Mesh;
  t: number;
  dur: number;
  fromR: number;
  toR: number;
  color: THREE.Color;
}

const COMBO_WINDOW = 2.5;
// Event waves rotate every 4th wave from wave 4 (docs/ROADMAP.md 2.1).
const EVENTS = ['swarm', 'rain', 'festival'] as const;
type EventType = (typeof EVENTS)[number];
// First-run practice objectives (HUD strip, in order).
const TUT_KEYS = ['tut_fruit', 'tut_dash', 'tut_wave1', 'tut_skill'] as const;

export class Game {
  // three
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  rig: CameraRig;
  world!: World;
  private enemyGroup = new THREE.Group();
  private pickupGroup = new THREE.Group();
  private ringGroup = new THREE.Group();
  private towerGroup = new THREE.Group();
  private shotGroup = new THREE.Group();

  // platform & persistence
  platform: PlatformAdapter;
  save: SaveData = structuredClone(DEFAULT_SAVE);
  private saveDirtyTimer: ReturnType<typeof setTimeout> | null = null;

  // subsystems
  bus = new EventBus();
  input!: Input;
  time = new TimeControl();
  particles!: ParticleSystem;
  floatText!: FloatTextSystem;
  screenFx!: ScreenFx;
  sfx = new Sfx();
  music = new Music();
  ui!: UiManager;

  // entities
  capybara: Capybara | null = null;
  private menuCapybara: Capybara | null = null;
  private enemies: Enemy[] = [];
  private enemyPools: Record<EnemyType, Enemy[]> = {
    goose: [], mosquito: [], croc: [], snapper: [], wasp: [], leech: [], duck: [], hedgehog: [],
  };
  private pickups: Pickup[] = [];
  private pickupPools: Record<PickupKind, Pickup[]> = { orange: [], melon: [], xp: [] };
  private towers: Tower[] = [];
  private towerPool: Tower[] = [];
  private shots: (FeatherShot & { kind: 'feather' | 'bolt' | 'quack' })[] = [];
  private shotPool: (FeatherShot & { kind: 'feather' | 'bolt' | 'quack' })[] = [];
  private kois: { mesh: THREE.Group; pos: THREE.Vector3; angle: number; speed: number; cooldown: number }[] = [];
  private rings: RingFx[] = [];
  private ringPool: THREE.Mesh[] = [];
  private auraDisc: THREE.Mesh;
  private camTarget = new THREE.Vector3();

  // state machine
  state: GameState = 'menu';
  phase: PhaseType = 'intro';
  phaseKey = 'intro';
  phaseTimer = 0;

  // run state
  wave = 0;
  runTime = 0;
  /** Debug/telemetry: current arena radius. */
  get arenaR(): number { return this.arenaRadius(); }
  score = 0;
  combo = 0;
  comboTimer = 0;
  maxCombo = 0;
  harmony = 0;
  xp = 0;
  xpNeeded = 7;
  level = 1;
  kills = 0;
  fruits = 0;
  runOranges = 0;
  upgradeLevels: Record<string, number> = {};
  private pendingLevelUps = 0;
  private stats: CapybaraStats = {
    maxHp: 100, speed: 9.5, dashCooldown: 2, dashDuration: 0.22, magnetRadius: 3.2,
    auraRadius: 4.2, auraDamage: 12, auraCooldown: 1.15, fruitValue: 1, contactInvuln: 0.6, regenRate: 0,
    dashDamage: 30, dashRange: 1,
    thorns: 0, secondWind: false, auraStun: 0, luckyChance: 0,
    melonLove: false, zenMaestro: false, pawVortex: false, totemBreaker: false, sharpEye: false,
  };
  private regenAccum = 0;

  // ---- build system: one active skill per run (docs/BUILD_SYSTEM.md) ----
  runSkill: SkillKind | null = null;
  skillLevel = 0;
  skillCdTimer = 0;
  private mechanicOffered = false;
  private vortices: {
    mesh: THREE.Group; t: number; dur: number;
    from: THREE.Vector3; dir: THREE.Vector3; range: number; dmg: number; hits: Set<Enemy>;
  }[] = [];
  private puddles: {
    mesh: THREE.Mesh; pos: THREE.Vector3; r: number;
    life: number; slow: number; burn: number;
  }[] = [];
  private puddleDash: { t: number; dur: number; from: THREE.Vector3; to: THREE.Vector3; level: number } | null = null;
  private sepScratch = new THREE.Vector3(); // reused separation arg (no per-frame GC)
  private barTimer = 0;
  // P1 skills: Mud Shield & Big Breath.
  shieldTimer = 0;
  breathTimer = 0;
  private shieldMesh: THREE.Mesh | null = null;

  // spawner
  private waveBudget = 0;
  // ---- event waves (2.1): active on waves 4, 8, 12, ... ----
  eventWave: EventType | null = null;
  private pendingEvent: EventType | null = null;
  private eventCount = 0; // rotation index of fired events (skips croc-chase waves)
  // ---- daily challenge (2.3): seeded RNG from the local date ----
  dailyMode = false;
  dailyNewRecord = false;
  private rng: (() => number) | null = null;
  // ---- first-run practice objectives ----
  private tutorialActive = false;
  private tutorialStep = 0;
  // ---- threat indicators (off-screen danger arrows) ----
  private threatPool: HTMLElement[] = [];
  private threatTmp = new THREE.Vector3();
  // ---- build resonances (3+ cards of one tag) ----
  private resonanceNotified = new Set<Tag>();
  private waveSpawned = 0;
  private tutorialHold = false;
  private hintHold = false;
  private hintQueue: string[] = [];
  private spawnTimer = 0;
  /** How many totems have risen during the current wave (stops refills). */
  private waveTowersSpawned = 0;
  private audioInited = false;
  private fruitTimer = 0;
  private towerTimer = 0;
  private chaseSpawnTimer = 0;
  private chaseTimer = 0;
  private dying = false;
  private deathTimer = 0;
  private auraTimer = 0.6;

  // perf
  private fpsEma = 60;
  private perfCheckTimer = 0;
  private qualityTier = 0; // 0 = best
  private particleScale = 1;

  private lastFrame = 0;
  private rafId = 0;
  private orientation: OrientationManager;

  constructor(canvas: HTMLCanvasElement, platform: PlatformAdapter, orientation?: OrientationManager) {
    this.platform = platform;
    this.orientation = orientation ?? new OrientationManager(platform.name === 'telegram');
    this.orientation.onChange(() => { this.input?.invalidateTransform(); this.resize(); });
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      // 'default' lets the browser pick the GPU path: forcing
      // 'high-performance' wakes discrete GPUs (and drains batteries)
      // on hybrid laptops; on phones it is ignored anyway.
      powerPreference: 'default',
    });
    // Cheap "HDR feel": ACES filmic + sRGB output — no extra passes,
    // just better contrast on the flat-shaded palette.
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    // Real shadows only on the top tier; see applyQualityTier.
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.enabled = true;
    const { width: lw, height: lh } = this.orientation.logicalSize();
    this.rig = new CameraRig(lw / lh);
    this.scene.add(this.enemyGroup, this.pickupGroup, this.ringGroup, this.towerGroup, this.shotGroup);

    this.auraDisc = createAuraDisc();
    this.auraDisc.visible = false;

    window.addEventListener('resize', () => { this.orientation.sync(); this.resize(); });
  }

  async boot(): Promise<void> {
    // Save & language
    const adapter = this.platform.saveAdapter();
    const loaded = await adapter.load();
    if (loaded) this.save = loaded;
    setLang(this.save.settings.lang || this.platform.detectLang());

    this.input = new Input();
    this.bootStickRot();
    this.particles = new ParticleSystem(this.scene);
    this.floatText = new FloatTextSystem();
    this.screenFx = new ScreenFx();
    this.world = new World(this.scene);
    this.scene.add(this.auraDisc);
    this.ui = new UiManager(this);

    this.applySettings();
    this.bus.on('capybara:dash', (pos: THREE.Vector3, dir: THREE.Vector3) => {
      this.sfx.dash();
      this.rig.addFovKick(5);
      this.rig.addTrauma(0.12);
      this.platform.haptic('light');
      this.particles.burst(pos.clone().setY(0.2), {
        count: Math.round(10 * this.particleScale), color: 0xd9c9a3, speed: 3, up: 1.5,
        size: 0.5, life: 0.4, gravity: -4, drag: 3,
      });
      // Dashing through a totem smashes it (once per dash, see dashTowerHits).
      this.dashTowerHits.clear();
      this.dashHits.clear();
      void dir;
    });
    this.bus.on('capybara:hurt', (pos: THREE.Vector3) => {
      this.screenFx.damageVignette(0.95);
      this.rig.addTrauma(0.5);
      this.sfx.hurt();
      this.platform.haptic('heavy');
      this.particles.burst(pos.clone().setY(1), { count: 10, color: 0xff6b5e, speed: 5, size: 0.4, life: 0.4 });
    });

    this.setupMenuScene();
    this.ui.showMenu();
    this.orientation.sync();
    this.input.rotated = this.orientation.rotated;
    this.resize();
    this.applyQualityTier(); // set pixelRatio at boot (was only applied on downgrades)

    // User gestures unlock audio. Telegram/iOS webviews can suspend the
    // context again (app switch, incoming call), so we keep re-resuming on
    // every gesture instead of removing the listeners after the first one.
    const unlock = () => {
      if (!this.audioInited) {
        this.audioInited = true;
        this.sfx.init();
        this.music.init(this.sfx.context, this.sfx.noiseBuffer);
        this.music.setEnabled(this.save.settings.music);
        this.music.setIntensity(0);
      }
      this.sfx.resume();
      this.music.resume();
      // Best-effort landscape lock (works in fullscreen on Android Chrome;
      // iOS ignores it — the rotate overlay covers that case).
      try {
        const so = screen.orientation as any;
        if (so?.lock && !document.fullscreenElement) so.lock('landscape').catch(() => {});
      } catch { /* unsupported */ }
    };
    window.addEventListener('pointerdown', unlock, { capture: true });
    window.addEventListener('keydown', unlock, { capture: true });
    window.addEventListener('touchstart', unlock, { passive: true, capture: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.state === 'playing') this.togglePause();
      } else {
        // Coming back (e.g. from a Telegram chat) — the context is often suspended.
        this.sfx.resume();
        this.music.resume();
      }
    });

    // Desktop webviews (Telegram Desktop) can keep the context suspended after
    // focus changes; poke it on focus and every couple of seconds as a fallback.
    window.addEventListener('focus', () => { this.sfx.resume(); this.music.resume(); });
    window.setInterval(() => { this.sfx.resume(); this.music.resume(); }, 2000);

    // Landscape gate: pause while the phone is held portrait (overlay is up),
    // unless we're in virtual-landscape mode (Telegram), where portrait is normal.
    const portraitMQ = window.matchMedia?.('(orientation: portrait) and (pointer: coarse)');
    const onPortrait = () => {
      if (portraitMQ?.matches && !this.orientation.rotated && this.state === 'playing') this.togglePause();
    };
    portraitMQ?.addEventListener?.('change', onPortrait);
    this.orientation.sync();
    onPortrait();

    // F = fullscreen toggle (anywhere except while typing — we have no inputs).
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyF' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
        this.toggleFullscreen();
      }
    });

    this.lastFrame = performance.now();
    // Battery/heat: cap the render loop at 60fps — 120Hz panels otherwise
    // double the GPU+logic work for zero visual benefit in a chill game.
    const MIN_FRAME_MS = 1000 / 60;
    const loop = (now: number) => {
      this.rafId = requestAnimationFrame(loop);
      const elapsed = now - this.lastFrame;
      if (elapsed < MIN_FRAME_MS - 0.5) return;
      const rawDt = Math.min(0.05, elapsed / 1000);
      this.lastFrame = now;
      // Battery: behind the gameover overlay there is nothing to draw.
      if (this.state === 'gameover') return;
      this.update(rawDt);
      // Paused: keep the light logic (pause key, resume) but freeze the GPU.
      if (this.state !== 'paused') this.renderer.render(this.scene, this.rig.camera);
    };
    this.rafId = requestAnimationFrame(loop);
  }



  resize(): void {
    // Always keep the orientation controller in sync with the current viewport
    // before deriving logical dimensions.
    this.orientation.sync();
    const { width: w, height: h } = this.orientation.logicalSize();
    if (this.input) {
      this.input.rotated = this.orientation.rotated;
      this.input.invalidateTransform();
    }
    // CSS vars so font clamps track the LOGICAL width, not the viewport's.
    const root = document.documentElement.style;
    root.setProperty('--lw', `${w}px`);
    root.setProperty('--lh', `${h}px`);
    // In rotated TG view the native chrome strip covers one logical edge
    // (physical top): logical RIGHT for rotate(-90deg), LEFT for rotate(+90deg).
    const tgInset = (window as unknown as { Telegram?: { WebApp?: { safeAreaInset?: { top?: number } } } }).Telegram?.WebApp?.safeAreaInset?.top ?? 0;
    // Clamp! A WebView reporting a garbage-safe inset (hundreds of px) used to
    // push padding to half the screen and clip the whole menu at a mid-screen seam.
    const chrome = this.orientation.rotated ? Math.min(96, Math.max(56, Math.ceil(tgInset) || 56)) : 0;
    const chromeLeft = this.orientation.rotated && this.orientation.side === 'left' ? chrome : 0;
    const chromeRight = this.orientation.rotated && this.orientation.side === 'right' ? chrome : 0;
    root.setProperty('--chrome-left', `${chromeLeft}px`);
    root.setProperty('--chrome-right', `${chromeRight}px`);
    this.renderer.setSize(w, h, false);
    this.rig.resize(w / h);
    // Phones: pull the camera in a bit so the capybara & enemies read bigger.
    const isPhone = h < 560 || Math.min(w, h) < 480;
    this.rig.setZoom(isPhone ? 0.78 : 1);
  }

  // ================= menu =================

  private setupMenuScene(): void {
    this.clearEntities();
    this.menuCapybara = new Capybara(this.bus, this.save.equippedSkin as SkinId, { ...this.stats });
    this.menuCapybara.pos.set(0, 0, 0);
    this.menuCapybara.hp = this.menuCapybara.stats.maxHp;
    this.scene.add(this.menuCapybara.rig.group);
    this.music?.setIntensity?.(0);
  }

  goToMenu(): void {
    this.state = 'menu';
    this.dying = false;
    this.clearThreatIndicators();
    this.ui.hideOverlay();
    this.ui.hideHud();
    this.clearEntities();
    this.setupMenuScene();
    this.ui.showMenu();
    this.music.setIntensity(0);
    this.screenFx.clear();
  }

  // ================= run lifecycle =================

  startRun(daily = false): void {
    // Daily challenge (2.3): everyone gets the same drafts/waves per day.
    this.dailyMode = daily;
    this.dailyNewRecord = false;
    this.rng = daily ? mulberry32(hashString(todayKey())) : null;
    this.ui.hideOverlay();
    this.ui.hideMenu();
    // Remove the previous run's capybara FIRST, then clear the field, so no
    // orphan model is left in the scene between runs.
    if (this.capybara) {
      this.capybara.rig.group.parent?.remove(this.capybara.rig.group);
      this.capybara = null;
    }
    this.menuCapybara?.rig.group.parent?.remove(this.menuCapybara.rig.group);
    this.menuCapybara = null;
    this.clearEntities();

    // Reset run state.
    this.runTime = 0;
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.maxCombo = 0;
    this.harmony = 0;
    this.xp = 0;
    this.xpNeeded = 7;
    this.level = 1;
    this.kills = 0;
    this.fruits = 0;
    this.runOranges = 0;
    this.upgradeLevels = {};
    this.pendingLevelUps = 0;
    this.wave = 0;
    this.waveBudget = 0;
    this.waveSpawned = 0;
    this.regenAccum = 0;
    // Build system reset.
    this.runSkill = null;
    this.skillLevel = 0;
    this.skillCdTimer = 0;
    this.mechanicOffered = false;
    this.puddleDash = null;
    this.eventCount = 0;
    this.tutorialActive = this.save.runs === 0;
    this.tutorialStep = 0;
    this.resonanceNotified = new Set();
    this.clearThreatIndicators();
    this.clearSkillEntities();
    this.input.setSkillIcon(null);
    this.ui.setBuildChips([]);
    this.input.setSkillCooldown(0);
    this.dying = false;
    this.deathTimer = 0;
    this.time.reset();
    this.screenFx.clear();
    this.particles.clear();
    this.floatText.clear();

    // Stats: base + permanent perks.
    const s: CapybaraStats = {
      maxHp: 100, speed: 9.5, dashCooldown: 2.0, dashDuration: 0.22, magnetRadius: 3.2,
      auraRadius: 4.2, auraDamage: 12, auraCooldown: 1.15, fruitValue: 1, contactInvuln: 0.6, regenRate: 0,
      dashDamage: 30, dashRange: 1,
      thorns: 0, secondWind: false, auraStun: 0, luckyChance: 0,
      melonLove: false, zenMaestro: false, pawVortex: false, totemBreaker: false, sharpEye: false,
    };
    for (const perk of PERKS) {
      if (this.save.ownedPerks.includes(perk.id)) perk.apply(s as MutableStats);
    }
    clampAuraRadius(s);
    this.stats = s;

    this.capybara = new Capybara(this.bus, this.save.equippedSkin as SkinId, this.stats);
    this.capybara.hp = this.stats.maxHp;
    this.capybara.updateBar();
    this.scene.add(this.capybara.rig.group);
    this.auraDisc.visible = true;

    // Pond life. Chaos totems now spawn only with waves (they are enemies
    // that must be destroyed before the next round can start).
    this.spawnKoi();
    this.spawnKoi();
    this.towerTimer = 0;

    this.rig.follow(this.capybara.pos, new THREE.Vector3(), 0.016, true);

    this.state = 'playing';
    this.phase = 'intro';
    this.phaseTimer = 7;
    this.ui.showHud();
    this.ui.setTutorialStep(this.tutorialActive ? TUT_KEYS[0] : null);
    this.sfx.uiClick();

    // First run: blocking tutorial cards for the core mechanics.
    const introIds = ['intro_aura', 'intro_dash', 'intro_pond'];
    const missing = introIds.filter((id) => !this.save.seenHints.includes(id));
    if (missing.length) {
      for (const id of missing) this.save.seenHints.push(id);
      void this.persist();
      this.tutorialHold = true;
      this.ui.showTutorial(missing, () => { this.tutorialHold = false; });
    }
    this.music.setIntensity(0.12);
    this.save.runs++;
    void this.persist();
  }

  private clearEntities(): void {
    for (const e of this.enemies) e.despawn();
    this.enemies.length = 0;
    for (const p of this.pickups) p.despawn();
    this.pickups.length = 0;
    for (const t of this.towers) { t.despawn(); this.towerPool.push(t); }
    this.towers.length = 0;
    for (const s of this.shots) { s.alive = false; s.mesh.visible = false; this.shotPool.push(s); }
    this.shots.length = 0;
    for (const k of this.kois) this.towerGroup.remove(k.mesh);
    this.kois.length = 0;
    for (const r of this.rings) { r.mesh.visible = false; this.ringPool.push(r.mesh); }
    this.rings.length = 0;
  }

  togglePause(): void {
    if (this.state === 'playing') {
      this.state = 'paused';
      this.ui.showPause();
      this.sfx.uiClick();
    } else if (this.state === 'paused') {
      this.state = 'playing';
      this.ui.hideOverlay();
      this.sfx.uiClick();
    }
  }

  // ================= upgrades & meta =================

  applyUpgrade(id: string): void {
    if (id.startsWith('skill:')) { this.applySkillLevel(); return; }
    const def: UpgradeDef = upgradeById(id);
    const before = this.stats.auraRadius;
    def.apply(this.stats);
    // Aura radius is hard-capped at 1.25x the pond radius (see clampAuraRadius).
    clampAuraRadius(this.stats);
    if (id === 'auraRadius' && before >= AURA_RADIUS_MAX - 0.001) {
      this.toast(t('max_aura'));
    }
    if (id === 'maxHp') this.capybara?.heal(25);
    if (id === 'secondWind' && this.capybara) this.capybara.secondWindUsed = false; // arm immediately
    this.upgradeLevels[id] = (this.upgradeLevels[id] ?? 0) + 1;
    this.pendingLevelUps = Math.max(0, this.pendingLevelUps - 1);

    // Celebration juice.
    if (this.capybara) {
      this.particles.burst(this.capybara.pos.clone().setY(1.5), {
        count: Math.round(26 * this.particleScale), color: 0xffd76e, color2: 0x7ee081,
        speed: 7, up: 5, size: 0.55, life: 0.9, gravity: -7,
      });
      this.rig.addFovKick(6);
    }
    this.sfx.levelUp();
    this.platform.hapticNotify('success');
    if (def.kind === 'mechanic') this.toast(`${def.icon} ${t(`up_${id}_name`)}`);
    this.checkResonances();
    this.refreshBuildChips();

    if (this.pendingLevelUps > 0) {
      this.ui.showUpgrade(this.pickUpgrades(), this.level);
    } else {
      this.ui.hideOverlay();
      this.state = 'playing';
    }
  }

  /** Level-3 skill draft confirmation (UI calls this from the skill modal). */
  applySkill(id: SkillKind): void {
    this.runSkill = id;
    this.skillLevel = 1;
    this.skillCdTimer = 0;
    this.pendingLevelUps = Math.max(0, this.pendingLevelUps - 1);
    const def = skillById(id);
    this.input.setSkillIcon(def.icon);
    if (this.tutorialActive && this.tutorialStep === 3) this.tutorialAdvance();
    this.sfx.levelUp();
    this.platform.hapticNotify('success');
    if (this.capybara) {
      this.particles.burst(this.capybara.pos.clone().setY(1.5), {
        count: Math.round(30 * this.particleScale), color: 0x7ec8ff, color2: 0xffe28a,
        speed: 8, up: 5, size: 0.55, life: 0.9, gravity: -7,
      });
      this.rig.addFovKick(7);
    }
    this.toast(`${def.icon} ${t(`skill_${id}_name`)}`);
    this.refreshBuildChips();
    if (this.pendingLevelUps > 0) {
      this.ui.showUpgrade(this.pickUpgrades(), this.level);
    } else {
      this.ui.hideOverlay();
      this.state = 'playing';
    }
  }

  /** Skill level-up card picked (id = `skill:<kind>:<targetLevel>`). */
  private applySkillLevel(): void {
    if (!this.runSkill) return;
    this.skillLevel = Math.min(3, this.skillLevel + 1);
    this.pendingLevelUps = Math.max(0, this.pendingLevelUps - 1);
    this.sfx.levelUp();
    this.platform.hapticNotify('success');
    if (this.capybara) {
      this.particles.burst(this.capybara.pos.clone().setY(1.5), {
        count: Math.round(22 * this.particleScale), color: 0x7ec8ff, color2: 0xffffff,
        speed: 6, up: 4, size: 0.5, life: 0.8, gravity: -7,
      });
    }
    this.refreshBuildChips();
    if (this.pendingLevelUps > 0) {
      this.ui.showUpgrade(this.pickUpgrades(), this.level);
    } else {
      this.ui.hideOverlay();
      this.state = 'playing';
    }
  }

  /**
   * Draft v2 (docs/BUILD_SYSTEM.md §5):
   *  • 60% — two cards share an archetype tag, 25% — three different tags,
   *    15% — pure random;
   *  • pity: a mechanic card is guaranteed by level 4 if none was offered;
   *  • the owned skill's level-up card appears at levels 5 & 7 (and 25% otherwise).
   */
  private pickUpgrades(): UpgradeDef[] {
    const pool = UPGRADES.filter((u) => (this.upgradeLevels[u.id] ?? 0) < u.maxStacks);
    const picks: UpgradeDef[] = [];
    const draw = (src: UpgradeDef[]): UpgradeDef | null => {
      if (!src.length) return null;
      const i = Math.floor(this.rand() * src.length);
      const u = src.splice(i, 1)[0];
      const gi = pool.indexOf(u);
      if (gi >= 0) pool.splice(gi, 1);
      picks.push(u);
      return u;
    };
    const fill = (): void => { while (picks.length < 3 && pool.length) draw(pool); };

    const r = this.rand();
    const tags: Tag[] = ['zen', 'dash', 'harvest', 'vitality'];
    if (r < 0.6) {
      const main = tags[Math.floor(this.rand() * tags.length)];
      let guard = 0;
      while (picks.length < 2 && guard++ < 24) {
        if (!draw(pool.filter((u) => u.tag === main))) break;
      }
      fill();
    } else if (r < 0.85) {
      const order = [...tags].sort(() => this.rand() - 0.5);
      for (const tag of order) {
        if (picks.length >= 3) break;
        draw(pool.filter((u) => u.tag === tag));
      }
      fill();
    } else {
      fill();
    }

    // Pity: guarantee a mechanic card by level 4 if none was ever offered.
    if (!this.mechanicOffered && this.level >= 4 && picks.length) {
      const mechPool = UPGRADES.filter(
        (u) => u.kind === 'mechanic' && (this.upgradeLevels[u.id] ?? 0) < u.maxStacks && !picks.includes(u),
      );
      if (mechPool.length) {
        const m = mechPool[Math.floor(this.rand() * mechPool.length)];
        picks[picks.length - 1] = m;
      }
    }
    if (picks.some((u) => u.kind === 'mechanic')) this.mechanicOffered = true;

    // Skill level-up card injection.
    const skillCard = this.makeSkillCard();
    if (skillCard && (this.level === 5 || this.level === 7 || this.rand() < 0.25)) {
      const statSlot = picks.findIndex((u) => u.kind !== 'skill');
      picks[statSlot >= 0 ? statSlot : 0] = skillCard;
    }
    return picks;
  }

  /** Draft card for leveling the currently owned skill (id carries the target level). */
  private makeSkillCard(): UpgradeDef | null {
    if (!this.runSkill || this.skillLevel >= 3) return null;
    const def = skillById(this.runSkill);
    return {
      id: `skill:${def.id}:${this.skillLevel + 1}`,
      icon: def.icon, kind: 'skill', tag: def.tag, maxStacks: 3,
      apply: () => { /* applied via applySkillLevel() */ },
    };
  }

  /** Re-render the HUD build chips from upgradeLevels + owned skill. */
  private refreshBuildChips(): void {
    const chips: { icon: string; lv?: number }[] = [];
    for (const [id, n] of Object.entries(this.upgradeLevels)) {
      if (id.startsWith('skill:')) continue;
      const def = UPGRADES.find((u) => u.id === id);
      if (def) chips.push({ icon: def.icon, lv: n > 1 ? n : undefined });
    }
    if (this.runSkill) chips.push({ icon: skillById(this.runSkill).icon, lv: this.skillLevel });
    const tagIcons: Record<Tag, string> = { zen: '☯', dash: '💨', harvest: '🍊', vitality: '🛡️' };
    for (const tag of ['zen', 'dash', 'harvest', 'vitality'] as Tag[]) {
      if (this.resonanceActive(tag)) chips.push({ icon: tagIcons[tag], lv: undefined });
    }
    this.ui.setBuildChips(chips);
  }

  private checkLevelUp(): void {
    while (this.xp >= this.xpNeeded) {
      this.xp -= this.xpNeeded;
      this.level++;
      this.xpNeeded = 4 + this.level * 3;
      this.pendingLevelUps++;
    }
    if (this.pendingLevelUps > 0 && this.state === 'playing') {
      this.state = 'upgrade';
      if (this.level >= 3 && !this.runSkill) {
        this.ui.showSkillPick(); // level 3: skill draft (blocking)
      } else {
        this.ui.showUpgrade(this.pickUpgrades(), this.level);
      }
    }
  }

  handleSkinClick(id: string): void {
    const def = SKINS.find((s) => s.id === id);
    if (!def) return;
    const owned = this.save.ownedSkins.includes(id);
    if (owned) {
      this.save.equippedSkin = id;
      this.toast(t('equipped'));
      this.sfx.uiClick();
    } else if (this.save.oranges >= def.price) {
      this.save.oranges -= def.price;
      this.save.ownedSkins.push(id);
      this.save.equippedSkin = id;
      this.toast(t('bought'));
      this.sfx.buy();
      this.platform.hapticNotify('success');
    } else {
      this.toast(t('not_enough'));
      this.sfx.error();
      return;
    }
    void this.persist();
    this.ui.showSkins();
  }

  /** Re-seed the daily RNG (deterministic drafts for tests/debug). */
  seedDaily(): void {
    this.rng = mulberry32(hashString(todayKey()));
  }

  private rand(): number {
    return this.rng ? this.rng() : Math.random();
  }

  private dateKeyOf(d: Date): string {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  private recordDaily(): void {
    const key = todayKey();
    const prev = this.save.dailyBest[key] ?? 0;
    if (this.score > prev) {
      this.save.dailyBest[key] = this.score;
      this.dailyNewRecord = true;
    }
    // Streak: played yesterday -> +1, new day after a gap -> reset to 1,
    // same day -> keep.
    const yesterday = this.dateKeyOf(new Date(Date.now() - 86400000));
    if (this.save.lastDailyKey === yesterday) this.save.dailyStreak++;
    else if (this.save.lastDailyKey !== key) this.save.dailyStreak = 1;
    this.save.lastDailyKey = key;
  }

  /** How many upgrade cards of one archetype tag this run holds. */
  private resonanceCount(tag: Tag): number {
    let n = 0;
    for (const [id, lvl] of Object.entries(this.upgradeLevels)) {
      if (id.startsWith('skill:')) continue;
      const def = UPGRADES.find((u) => u.id === id);
      if (def && def.tag === tag) n += lvl;
    }
    return n;
  }

  private resonanceActive(tag: Tag): boolean {
    return this.resonanceCount(tag) >= 3;
  }

  /** Toast + apply side-effects the first time a resonance lights up. */
  private checkResonances(): void {
    for (const tag of ['zen', 'dash', 'harvest', 'vitality'] as Tag[]) {
      if (this.resonanceActive(tag) && !this.resonanceNotified.has(tag)) {
        this.resonanceNotified.add(tag);
        this.toast(t('resonance_' + tag));
        this.sfx.levelUp();
      }
    }
    // Vitality resonance grants longer post-hit invulnerability.
    if (this.resonanceActive('vitality') && this.stats.contactInvuln < 1.2) {
      this.stats.contactInvuln = 1.2;
    }
  }

  private dashDamage(): number {
    return this.stats.dashDamage * (this.resonanceActive('dash') ? 1.25 : 1);
  }

  /** First-run practice objectives (HUD strip, advances on real actions). */
  private tutorialAdvance(): void {
    if (!this.tutorialActive) return;
    this.tutorialStep++;
    if (this.tutorialStep >= 4) {
      this.tutorialActive = false;
      this.ui.setTutorialStep(null);
    } else {
      this.ui.setTutorialStep(TUT_KEYS[this.tutorialStep]);
    }
  }

  private ensureThreatPool(): HTMLElement[] {
    if (this.threatPool.length) return this.threatPool;
    const layer = document.getElementById('threat-layer');
    if (!layer) return this.threatPool;
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('div');
      el.className = 'threat-arrow';
      el.style.display = 'none';
      layer.appendChild(el);
      this.threatPool.push(el);
    }
    return this.threatPool;
  }

  private clearThreatIndicators(): void {
    for (const el of this.threatPool) el.style.display = 'none';
  }

  /** Off-screen danger arrows for wasps/crocs/snappers/ducks, totems and shots. */
  private updateThreatIndicators(): void {
    const capy = this.capybara;
    const pool = this.ensureThreatPool();
    if (!capy || this.state !== 'playing' || !pool.length) { this.clearThreatIndicators(); return; }
    const app = document.getElementById('app');
    const w = app?.clientWidth ?? window.innerWidth;
    const h = app?.clientHeight ?? window.innerHeight;
    type Cand = { pos: THREE.Vector3; icon: string; dist: number };
    const cand: Cand[] = [];
    const push = (pos: THREE.Vector3, icon: string) => {
      cand.push({ pos, icon, dist: Math.hypot(pos.x - capy.pos.x, pos.z - capy.pos.z) });
    };
    for (const e of this.enemies) {
      if (!e.alive) continue;
      if (e.type === 'wasp') push(e.pos, '🐝');
      else if (e.type === 'croc') push(e.pos, '🐊');
      else if (e.type === 'snapper') push(e.pos, '🐢');
      else if (e.type === 'duck') push(e.pos, '🦆');
    }
    for (const t of this.towers) if (t.alive) push(t.pos, '🗼');
    for (const s of this.shots) if (s.alive) push(s.pos, '💥');
    cand.sort((a, b) => a.dist - b.dist);
    let shown = 0;
    for (const c of cand) {
      if (shown >= pool.length) break;
      const v = this.threatTmp.copy(c.pos).project(this.rig.camera);
      if (v.z > 1) continue; // behind the camera
      if (Math.abs(v.x) <= 0.9 && Math.abs(v.y) <= 0.88) continue; // on screen
      const cx = Math.max(-0.92, Math.min(0.92, v.x));
      const cy = Math.max(-0.88, Math.min(0.88, v.y));
      const el = pool[shown++];
      el.textContent = c.icon;
      el.style.display = '';
      el.style.left = `${((cx * 0.5 + 0.5) * w).toFixed(1)}px`;
      el.style.top = `${((-cy * 0.5 + 0.5) * h).toFixed(1)}px`;
    }
    for (let i = shown; i < pool.length; i++) pool[i].style.display = 'none';
  }

  /** Shop: unlock a skill into the draft pool (meta oranges). */
  buySkill(id: SkillKind): void {
    const def = skillById(id);
    if (!def.shop || this.save.ownedSkills.includes(id)) return;
    if (this.save.oranges < def.shop) {
      this.toast(t('shop_need_oranges'));
      this.sfx.error();
      return;
    }
    this.save.oranges -= def.shop;
    this.save.ownedSkills.push(id);
    void this.persist();
    this.sfx.buy();
    this.platform.hapticNotify('success');
    this.toast(`${def.icon} ${t(`skill_${id}_name`)}`);
  }

  handlePerkClick(id: string): void {
    const def = PERKS.find((p) => p.id === id);
    if (!def) return;
    if (this.save.ownedPerks.includes(id)) { this.sfx.uiClick(); return; }
    if (this.save.oranges >= def.price) {
      this.save.oranges -= def.price;
      this.save.ownedPerks.push(id);
      this.toast(t('bought'));
      this.sfx.buy();
      this.platform.hapticNotify('success');
    } else {
      this.toast(t('not_enough'));
      this.sfx.error();
      return;
    }
    void this.persist();
    this.ui.showSkins();
  }

  private toast(msg: string): void { this.ui.toast(msg); }

  applySettings(): void {
    this.sfx.setEnabled(this.save.settings.sfx);
    this.music.setEnabled(this.save.settings.music);
    const tg = this.platform as any;
    if (typeof tg.setHapticsEnabled === 'function') tg.setHapticsEnabled(this.save.settings.haptics);
  }

  async persist(): Promise<void> {
    // Debounce cloud writes.
    if (this.saveDirtyTimer) clearTimeout(this.saveDirtyTimer);
    this.saveDirtyTimer = setTimeout(() => {
      void this.platform.saveAdapter().save(this.save);
    }, 300);
  }

  /** Bank collected oranges when a run is abandoned from the pause menu,
   *  so pressing «Заново»/«В меню» never eats the progress. Zeroes the counter
   *  so a later death screen can't double-bank the same oranges. */
  bankRunOranges(): void {
    if (this.runOranges > 0) {
      this.save.oranges += this.runOranges;
      this.runOranges = 0;
      void this.persist();
    }
  }

  async shareRun(): Promise<void> {
    const text = t('share_text', { score: this.score, wave: Math.max(1, this.wave) });
    // Native rich-share card (WebApp.shareMessage, Bot API 8.0+) — optional:
    // needs a tiny backend holding the bot token that returns a
    // PreparedInlineMessage id (savePreparedInlineMessage). With SHARE_PROXY_URL
    // empty we fall back to t.me/share/url, where the OG meta tags of this page
    // produce the rich preview card with the picture.
    const tgW = (window as unknown as { Telegram?: { WebApp?: { shareMessage?: (id: string, cb?: (ok: boolean) => void) => void } } }).Telegram?.WebApp;
    if (SHARE_PROXY_URL && typeof tgW?.shareMessage === 'function') {
      try {
        const r = await fetch(`${SHARE_PROXY_URL}?score=${this.score}&wave=${Math.max(1, this.wave)}`);
        const j = await r.json() as { id?: string };
        if (j?.id) {
          tgW.shareMessage(j.id, (sent) => { if (!sent) void this.platform.share(text); });
          this.sfx.uiClick();
          return;
        }
      } catch { /* proxy down — fall through to plain share */ }
    }
    const ok = await this.platform.share(text);
    if (!ok) this.toast(text);
    this.sfx.uiClick();
  }

  uiClick(): void { this.sfx.uiClick(); }

  toggleFullscreen(): void {
    this.platform.toggleFullscreen();
    this.sfx.uiClick();
  }

  // ================= spawning =================

  private acquireEnemy(type: EnemyType): Enemy {
    let e = this.enemyPools[type].pop();
    if (!e) {
      e = new Enemy(type);
      this.enemyGroup.add(e.rig.group);
    }
    return e;
  }

  /** True when this wasp's death was caused by exploding on the capybara (no double blast). */
  private waspDetonated = false;

  private spawnEnemy(type: EnemyType, at?: THREE.Vector3, mini = false): void {
    const capy = this.capybara;
    if (!capy) return;
    let x = 0, z = 0;
    if (at) {
      x = at.x; z = at.z;
    } else {
      for (let attempt = 0; attempt < 8; attempt++) {
        const a = Math.random() * Math.PI * 2;
        const r = this.arenaRadius() + 3 + Math.random() * 3;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (Math.hypot(x - capy.pos.x, z - capy.pos.z) > 13) break;
      }
    }
    const scale = this.difficulty();
    const e = this.acquireEnemy(type);
    if (type === 'wasp') this.waspDetonated = false;
    const ranged = (type === 'goose' && this.wave >= GOOSE_RANGED_FROM_WAVE) || type === 'duck';
    e.spawn(new THREE.Vector3(x, 0, z), scale.hp, scale.speed, ranged, mini);
    if (ranged && type === 'duck') {
      e.onShoot = (pos, dir) => this.fireQuack(pos, dir);
    } else if (ranged) {
      e.onShoot = (pos, dir) => this.fireFeather(pos, dir);
    }
    // Wasps detonate on contact; minis split further wasps handled in killEnemy.
    e.onTelegraphStart = (pos) => {
      this.floatText.spawn(pos, '❗', '#ff6b5e', type === 'croc' ? 1.6 : 1.2);
      if (type === 'croc') this.sfx.crocRoar();
      else this.sfx.hit();
      this.rig.addTrauma(type === 'croc' ? 0.25 : 0.12);
    };
    e.onLungeStart = (pos, dir) => {
      this.sfx.crocLunge();
      this.particles.burst(pos.clone().setY(0.5), {
        count: Math.round(14 * this.particleScale), color: 0x9db88a, speed: 6, up: 2, size: 0.6, life: 0.5,
      });
      void dir;
    };
    this.enemies.push(e);
    // Spawn poof.
    this.particles.burst(new THREE.Vector3(x, 0.5, z), {
      count: Math.round(8 * this.particleScale), color: 0x8899aa, speed: 3, up: 1, size: 0.45, life: 0.4, gravity: -2,
    });
    if (!mini) this.maybeEnemyHint(type);
  }

  /** One-time lore/mechanics card when a species first appears.
   *  Blocking + queued: several species in one wave are explained one by
   *  one, each with an explicit «ОК», and the world stays frozen until then. */
  private maybeEnemyHint(type: EnemyType): void {
    this.queueHint(`enemy_${type}`);
  }

  private queueHint(id: string): void {
    if (this.save.seenHints.includes(id)) return;
    this.save.seenHints.push(id);
    void this.persist();
    this.hintQueue.push(id);
    if (!this.hintHold) this.pumpHints();
  }

  private pumpHints(): void {
    const id = this.hintQueue.shift();
    if (!id) { this.hintHold = false; return; }
    this.hintHold = true;
    this.ui.showBlockingHint(id, () => this.pumpHints());
  }

  /** On-device geometry dump for bug hunting (settings toggle). */
  private debugEl: HTMLElement | null = null;
  private debugTimer: ReturnType<typeof setInterval> | null = null;

  toggleDebug(): void {
    if (this.debugEl) {
      this.debugEl.remove();
      this.debugEl = null;
      if (this.debugTimer) clearInterval(this.debugTimer);
      this.debugTimer = null;
      return;
    }
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;left:4px;top:4px;z-index:9999;background:rgba(0,0,0,.85);color:#0f0;font:12px monospace;padding:8px;white-space:pre;pointer-events:none;max-width:90vw;';
    document.body.appendChild(el);
    this.debugEl = el;
    const rect = (sel: string): string => {
      const e = document.querySelector(sel);
      if (!e) return `${sel}: —`;
      const b = e.getBoundingClientRect();
      return `${sel} ${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}×${Math.round(b.height)}`;
    };
    const draw = (): void => {
      const vv = window.visualViewport;
      const app = document.getElementById('app');
      const cs = app ? getComputedStyle(app) : null;
      el.textContent = [
        `inner ${innerWidth}×${innerHeight} vv ${vv ? Math.round(vv.width) + '×' + Math.round(vv.height) : '—'} dpr ${devicePixelRatio}`,
        `rotated ${document.body.classList.contains('rotated')} side ${this.orientation.side} angle ${this.orientation.angle} compact ${this.orientation.compact}`,
        `transform ${cs ? cs.transform : '—'} ${cs ? cs.transformOrigin : ''}`,
        rect('#app'), rect('#ui-root'), rect('.menu-screen'), rect('#game-canvas'),
        `lw ${getComputedStyle(document.documentElement).getPropertyValue('--lw').trim()}`,
        `fps ${this.fpsEma.toFixed(0)} tier ${this.qualityTier} pr ${this.renderer.getPixelRatio().toFixed(2)}`,
        `draws ${this.renderer.info.render.calls} tris ${this.renderer.info.render.triangles} geo ${this.renderer.info.memory.geometries}`,
      ].join('\n');
    };
    draw();
    this.debugTimer = setInterval(draw, 500);
  }

  /** Settings dial: rotate the virtual stick by quarter turns. */
  cycleStickRot(): void {
    const cur = ((this.save.settings.stickRot ?? 0) + 1) % 4;
    this.save.settings.stickRot = cur;
    this.input.stickRot = cur;
    void this.persist();
  }

  /** Settings: wipe seen hints so they show again next run. */
  private bootStickRot(): void { this.input.stickRot = this.save.settings.stickRot ?? 0; }

  resetHints(): void {
    this.save.seenHints = [];
    void this.persist();
    this.toast(t('hints_reset'));
  }

  /**
   * Weighted enemy pick per wave. New species gate in over time so each wave
   * teaches one new threat, then they mix into endless compositions:
   *  w1-2: goose+mosquito, w3+: snapper, w5+: wasp, w7+: leech.
   * Occasionally the pick becomes a themed "squad" of a single type.
   */
  /** Event wave rotation: 4th waves (except croc-chase ones) cycle swarm -> rain -> festival. */
  private eventForWave(w: number): EventType | null {
    if (w < 4 || w % 4 !== 0 || w % 3 === 0) return null;
    return EVENTS[this.eventCount % 3];
  }

  private pickWaveEnemy(): EnemyType {
    const w = this.wave;
    // Swarm event: mosquitoes only, everywhere.
    if (this.eventWave === 'swarm') return 'mosquito';
    // Wave 2 introduces mosquitoes alone (wave 1 is the totem spotlight).
    if (w === 2) return 'mosquito';
    const opts: { type: EnemyType; w: number }[] = [
      { type: 'mosquito', w: 30 },
      { type: 'goose', w: w >= 2 ? 22 + Math.min(18, w) : 0 },
      { type: 'snapper', w: w >= 3 ? 10 + Math.min(10, w - 2) : 0 },
      { type: 'wasp', w: w >= 5 ? 8 + Math.min(8, w - 4) : 0 },
      { type: 'leech', w: w >= 7 ? 8 + Math.min(8, w - 6) : 0 },
      { type: 'duck', w: w >= 4 ? 12 + Math.min(10, w - 3) : 0 },
      { type: 'hedgehog', w: w >= 5 ? 10 + Math.min(10, w - 4) : 0 },
    ];
    // 18% chance: an all-of-one-type squad (adds waves of variety).
    if (w >= 4 && this.rand() < 0.18) {
      const squadPool = opts.filter((o) => o.w > 0);
      const total = squadPool.reduce((s, o) => s + o.w, 0);
      let r = this.rand() * total;
      for (const o of squadPool) {
        r -= o.w;
        if (r <= 0) {
          const n = 3 + Math.floor(this.rand() * 3);
          for (let i = 1; i < n && this.waveSpawned + i < this.waveBudget; i++) this.spawnEnemy(o.type);
          this.waveSpawned += n - 1;
          return o.type;
        }
      }
    }
    const total = opts.reduce((s, o) => s + o.w, 0);
    let r = this.rand() * total;
    for (const o of opts) {
      r -= o.w;
      if (r <= 0) return o.type;
    }
    return 'mosquito';
  }

  /**
   * Endless difficulty curve. Early waves ramp linearly (readable), then it
   * blends into a gentle exponential so late game stays threatening forever
   * without becoming unplayable. Returns multipliers applied at spawn.
   */
  private difficulty(): { hp: number; speed: number } {
    const w = Math.max(0, this.wave - 1);
    // Linear component (early clarity) + exponential tail (endless pressure).
    const hp = (1 + w * 0.14) * Math.pow(1.035, w);
    const speed = Math.min(1.7, 1 + w * 0.028 + Math.pow(1.012, w) * 0.02);
    return { hp, speed };
  }

  private acquirePickup(kind: PickupKind): Pickup {
    let p = this.pickupPools[kind].pop();
    if (!p) {
      p = new Pickup(kind);
      this.pickupGroup.add(p.group);
    }
    return p;
  }

  private spawnPickup(kind: PickupKind, pos: THREE.Vector3, popIn = true): void {
    const p = this.acquirePickup(kind);
    p.spawn(pos, popIn);
    this.pickups.push(p);
  }

  /** Current arena radius grows slowly with the wave (see arenaRadius()). */
  arenaRadius(): number {
    return Math.min(ARENA_RADIUS + 14, ARENA_RADIUS + Math.max(0, this.wave - 1) * 1.6);
  }

  private randomFieldPos(avoidPond = true): THREE.Vector3 {
    const R = this.arenaRadius() - 6;
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * R;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (avoidPond && inPond(x, z, 2)) continue;
      let blocked = false;
      for (const t of this.towers) {
        if (t.alive && Math.hypot(x - t.pos.x, z - t.pos.z) < 3) { blocked = true; break; }
      }
      if (!blocked) return new THREE.Vector3(x, 0, z);
    }
    return new THREE.Vector3(0, 0, 0);
  }

  // ================= towers =================

  private acquireTower(): Tower {
    let t = this.towerPool.pop();
    if (!t) {
      t = new Tower();
      this.towerGroup.add(t.rig.group);
    }
    return t;
  }

  private spawnTower(): void {
    const capy = this.capybara;
    if (!capy) return;
    this.queueHint('tower');
    const hpScale = 1 + Math.max(0, this.wave - 1) * 0.18;
    // M1 1.4: wave 1 is the totem spotlight — soften the first totem by 20%
    // so the round fits in ~25s at average skill.
    const wave1Soft = this.wave === 1 ? 0.8 : 1;
    const t = this.acquireTower();
    // Towers stand between the player and the chaos: mid-field ring.
    let pos = this.randomFieldPos();
    for (let i = 0; i < 8; i++) {
      const d = Math.hypot(pos.x - capy.pos.x, pos.z - capy.pos.z);
      if (d > 9 && d < this.arenaRadius() - 8) break;
      pos = this.randomFieldPos();
    }
    t.spawn(pos, hpScale * wave1Soft);
    t.onFire = (p, d) => this.fireTowerBolt(p, d);
    this.towers.push(t);
    this.particles.burst(pos.clone().setY(1.2), {
      count: Math.round(18 * this.particleScale), color: 0xff5a7a, color2: 0xc84a6e,
      speed: 5, up: 4, size: 0.5, life: 0.7, gravity: -5,
    });
    this.floatText.spawn(pos, '⚠', '#ff5a7a', 1.3);
  }

  /** Towers touched by the current dash (so one dash smashes a totem once). */
  private dashTowerHits = new Set<Tower>();
  /** Enemies rammed by the current dash (one hit per enemy per dash). */
  private dashHits = new Set<Enemy>();

  /** Aura/dash damage applied to a chaos totem. */
  private damageTower(t: Tower, dmg: number): void {
    if (!t.alive) return;
    // Totem Breaker mechanic: x1.5 damage to chaos totems.
    if (this.stats.totemBreaker) dmg *= 1.5;
    const dead = t.takeDamage(dmg);
    this.particles.burst(t.pos.clone().setY(1.6), {
      count: Math.round(6 * this.particleScale), color: 0xff5a7a, speed: 4, up: 2, size: 0.35, life: 0.35,
    });
    this.sfx.hit();
    if (dead) this.onTowerBroken(t, t.pos.clone());
  }

  private onTowerBroken(tower: Tower, pos: THREE.Vector3): void {
    const idx = this.towers.indexOf(tower);
    if (idx >= 0) this.towers.splice(idx, 1);
    this.addScore(tower.state.score);
    this.xp += tower.state.xp;
    this.harmony = Math.min(100, this.harmony + 10);
    this.runOranges += 2;
    this.checkLevelUp();
    this.floatText.spawn(pos, `+${tower.state.score}`, '#ffd76e', 1.4);
    this.particles.burst(pos.clone().setY(1.6), {
      count: Math.round(40 * this.particleScale), color: 0x5a5560, color2: 0xff5a7a,
      speed: 9, up: 6, size: 0.55, life: 0.9, gravity: -8,
    });
    this.time.hitStop(0.04);
    this.rig.addTrauma(0.35);
    this.sfx.eatBig();
    this.platform.hapticNotify('success');
    for (let i = 0; i < 2; i++) {
      this.spawnPickup(i === 0 ? 'melon' : 'orange', pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3, 0, (Math.random() - 0.5) * 3)));
    }
    tower.despawn();
    this.towerPool.push(tower);
  }

  // ================= goose feathers =================

  private acquireShot(kind: 'feather' | 'bolt' | 'quack'): FeatherShot & { kind: 'feather' | 'bolt' | 'quack' } {
    let s = this.shotPool.pop();
    if (!s) {
      const mesh = kind === 'bolt' ? createTowerBolt() : kind === 'quack' ? createDuckShot() : createFeatherProjectile();
      (mesh as any).__kind = kind;
      s = { mesh, pos: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0, damage: 0, alive: false, kind };
      this.shotGroup.add(mesh);
    } else if ((s.mesh as any).__kind !== kind) {
      // Pooled shot of a different kind: swap only the visual, keep the object.
      this.shotGroup.remove(s.mesh);
      const mesh = kind === 'bolt' ? createTowerBolt() : kind === 'quack' ? createDuckShot() : createFeatherProjectile();
      (mesh as any).__kind = kind;
      s.mesh = mesh;
      this.shotGroup.add(mesh);
    }
    s.kind = kind;
    return s;
  }

  /** A hostile tower lobs a slow bolt at the capybara. */
  private fireTowerBolt(from: THREE.Vector3, dir: THREE.Vector3): void {
    const s = this.acquireShot('bolt');
    s.alive = true;
    s.mesh.visible = true;
    s.pos.copy(from);
    s.pos.y = 2.4;
    const d = dir.clone().setY(0);
    if (d.lengthSq() < 0.001) d.set(0, 0, 1);
    d.normalize();
    const capy = this.capybara;
    if (capy) {
      const toP = capy.pos.clone().sub(s.pos);
      const lead = Math.min(1, toP.length() / 26);
      d.addScaledVector(capy.vel.clone().setY(0).normalize(), lead * 0.3).normalize();
    }
    s.vel.copy(d).multiplyScalar(11);
    s.life = 3.0;
    s.damage = 12 + Math.max(0, this.wave - 1) * 0.6;
    s.mesh.position.copy(s.pos);
    this.shots.push(s);
    this.sfx.error();
  }

  private fireFeather(from: THREE.Vector3, dir: THREE.Vector3): void {
    const s = this.acquireShot('feather');
    s.alive = true;
    s.mesh.visible = true;
    s.pos.copy(from);
    s.pos.y = 1.25;
    const d = dir.clone().setY(0);
    if (d.lengthSq() < 0.001) d.set(0, 0, 1);
    d.normalize();
    // Lead the target slightly so dodging matters.
    const capy = this.capybara;
    if (capy) {
      const toP = capy.pos.clone().sub(s.pos);
      const lead = Math.min(1, toP.length() / (FEATHER_SPEED * 1.4));
      d.addScaledVector(capy.vel.clone().setY(0).normalize(), lead * 0.35).normalize();
    }
    s.vel.copy(d).multiplyScalar(FEATHER_SPEED);
    s.life = FEATHER_LIFE;
    s.damage = 7 + Math.max(0, this.wave - 1) * 0.8;
    s.mesh.position.copy(s.pos);
    s.mesh.rotation.y = Math.atan2(d.x, d.z);
    this.shots.push(s);
    this.sfx.hit();
    this.particles.burst(s.pos.clone(), {
      count: Math.round(4 * this.particleScale), color: 0xf0ede2, speed: 2, up: 1, size: 0.28, life: 0.25,
    });
  }

  /** Duck quack: slower and weaker than a goose feather. */
  private fireQuack(from: THREE.Vector3, dir: THREE.Vector3): void {
    const s = this.acquireShot('quack');
    s.alive = true;
    s.mesh.visible = true;
    s.pos.copy(from);
    s.pos.y = 1.0;
    const d = dir.clone().setY(0);
    if (d.lengthSq() < 0.001) d.set(0, 0, 1);
    d.normalize();
    s.vel.copy(d).multiplyScalar(12);
    s.life = 3;
    s.damage = 5 + Math.max(0, this.wave - 1) * 0.6;
    s.mesh.position.copy(s.pos);
    s.mesh.rotation.y = Math.atan2(d.x, d.z);
    this.shots.push(s);
    this.sfx.hit();
  }

  private updateShots(dt: number): void {
    const capy = this.capybara;
    if (!capy) return;
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i];
      s.life -= dt;
      s.pos.addScaledVector(s.vel, dt);
      s.mesh.position.copy(s.pos);
      s.mesh.rotation.z += dt * 9;
      let dead = s.life <= 0 || Math.hypot(s.pos.x, s.pos.z) > this.arenaRadius() + 8;

      if (!dead && !capy.invulnerable) {
        const dx = s.pos.x - capy.pos.x;
        const dz = s.pos.z - capy.pos.z;
        const rr = capy.radius + 0.35;
        if (dx * dx + dz * dz < rr * rr) {
          dead = true;
          const dir = s.vel.clone().setY(0).normalize().multiplyScalar(-1);
          if (capy.takeHit(s.damage, dir.multiplyScalar(0.6))) {
            this.screenFx.damageVignette(0.6);
            if (capy.hp <= 0) this.startDying();
          }
        }
      }
      // Enemy feathers are stopped by towers (friendly fire between chaos units).
      if (!dead && s.kind !== 'bolt') {
        for (const t of this.towers) {
          if (!t.alive) continue;
          if (Math.hypot(s.pos.x - t.pos.x, s.pos.z - t.pos.z) < t.state.radius + 0.3) {
            dead = true;
            this.particles.burst(s.pos.clone(), { count: 5, color: 0xcfc9b0, speed: 3, size: 0.3, life: 0.3 });
            break;
          }
        }
      }
      if (dead) {
        s.alive = false;
        s.mesh.visible = false;
        this.shots.splice(i, 1);
        this.shotPool.push(s);
      }
    }
  }

  // ================= pond koi =================

  private spawnKoi(): void {
    if (this.kois.length >= 3) return;
    const mesh = createKoi();
    this.towerGroup.add(mesh);
    this.kois.push({
      mesh,
      pos: new THREE.Vector3(POND.x, 0.18, POND.z),
      angle: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 0.4,
      cooldown: 0,
    });
  }

  private updateKois(dt: number): void {
    const capy = this.capybara;
    for (const k of this.kois) {
      k.angle += dt * k.speed;
      const r = POND.r * 0.62;
      k.pos.set(POND.x + Math.cos(k.angle) * r, 0.18 + Math.sin(this.runTime * 2 + k.angle) * 0.04, POND.z + Math.sin(k.angle) * r);
      k.mesh.position.copy(k.pos);
      k.mesh.rotation.y = -k.angle - Math.PI / 2;
      k.cooldown = Math.max(0, k.cooldown - dt);
    }
  }

  private spawnFruit(): void {
    const melonChance = this.stats.melonLove ? 0.3 : (this.eventWave === 'festival' ? 0.3 : 0.18);
    const kind: PickupKind = Math.random() < melonChance ? 'melon' : 'orange';
    this.spawnPickup(kind, this.randomFieldPos());
  }

  // ================= phase machine =================

  private setPhase(phase: PhaseType, timer: number): void {
    this.phase = phase;
    this.phaseKey = phase;
    this.phaseTimer = timer;
  }

  private updatePhases(dt: number): void {
    const capy = this.capybara;
    if (!capy) return;
    this.phaseTimer -= dt;

    switch (this.phase) {
      case 'intro': {
        this.fruitTimer -= dt;
        if (this.fruitTimer <= 0 && this.countFruits() < 6) {
          this.fruitTimer = 0.9;
          this.spawnFruit();
        }
        if (this.phaseTimer <= 0) {
          this.wave = 1;
          this.setPhase('warning', 2.3);
          this.ui.showBanner(t('banner_wave'), true);
          this.sfx.waveStart();
          this.music.setIntensity(0.5);
        }
        break;
      }
      case 'chill': {
        this.fruitTimer -= dt;
        if (this.fruitTimer <= 0 && this.countFruits() < (this.eventWave === 'festival' ? 16 : 11)) {
          this.fruitTimer = 0.8;
          this.spawnFruit();
        }
        // Towers are NOT spawned during the breather — they belong to the
        // wave and must all be destroyed before the next round starts.
        // The breather only ends when the field is actually clean.
        // Fixed breather length: leftovers carry over into the next wave.
        if (this.phaseTimer <= 0) {
          this.pendingEvent = this.eventForWave(this.wave);
          this.setPhase('warning', 2.3);
          this.ui.showBanner(t('banner_wave'), true);
          this.sfx.waveStart();
          this.music.setIntensity(0.55);
        }
        break;
      }
      case 'warning': {
        if (this.phaseTimer <= 0) {
          if (this.wave % 3 === 0) {
            // Croc chase wave: no event wave interferes.
            this.eventWave = null;
            this.pendingEvent = null;
            this.setPhase('chase', 60);
            this.chaseTimer = 60;
            this.chaseSpawnTimer = 3;
            this.ui.showBanner(t('banner_chase'), true);
            this.sfx.crocRoar();
            this.rig.addTrauma(0.6);
            this.spawnEnemy('croc');
            this.music.setIntensity(1);
          } else {
            this.setPhase('wave', WAVE_TIME_MAX);
            // Wave 1 is a tower-only spotlight wave; mosquitoes get wave 2.
            this.waveBudget = this.wave === 1 ? 0 : 10 + this.wave * 6;
            this.waveSpawned = 0;
            this.waveTowersSpawned = 0;
            this.spawnTimer = 0.2;
            // Chaos totems rise staggered at the start of the wave.
            this.towerTimer = 2.5;
            // Event wave modifiers (2.1): applied once, at wave start.
            this.eventWave = this.pendingEvent;
            if (this.eventWave) {
              this.eventCount++;
              if (this.eventWave === 'swarm') this.waveBudget = Math.round(this.waveBudget * 1.6);
              this.ui.showBanner(t('banner_event_' + this.eventWave), true);
              if (this.eventWave === 'rain' && this.capybara) {
                this.capybara.slippery = true;
                document.body.classList.add('event-rain');
              }
            }
            this.music.setIntensity(Math.min(0.95, 0.35 + this.wave * 0.07));
          }
        }
        break;
      }
      case 'wave': {
        this.spawnTimer -= dt;
        const alive = this.enemies.length;
        const cap = 40 + this.wave * 4;
        if (this.spawnTimer <= 0 && this.waveSpawned < this.waveBudget && alive < cap) {
          const baseInterval = 1.35 - this.wave * 0.06;
          this.spawnTimer = Math.max(
            this.eventWave === 'swarm' ? 0.18 : 0.3,
            baseInterval * (this.eventWave === 'swarm' ? 0.55 : 1),
          );
          const batch = 1 + Math.floor(Math.random() * Math.min(4, 1 + this.wave / 2.5));
          for (let i = 0; i < batch && this.waveSpawned < this.waveBudget; i++) {
            this.spawnEnemy(this.pickWaveEnemy());
            this.waveSpawned++;
          }
        }
        // Totems trickle in during the wave and gate its end: the round is
        // over only when every enemy AND every totem is destroyed. No refills
        // — once a totem falls for good, it stays fallen.
        this.towerTimer -= dt;
        if (this.towerTimer <= 0 && this.waveTowersSpawned < this.towersWanted() && this.towers.length < 8) {
          this.towerTimer = 6;
          this.waveTowersSpawned++;
          this.spawnTower();
        }
        const timeUp = this.phaseTimer <= 0;
        // All of this wave's totems must have risen AND fallen before a clean end,
        // so the tower-only wave 1 can't clear itself before the totem spawns.
        const cleaned = this.waveSpawned >= this.waveBudget && alive === 0 &&
          this.waveTowersSpawned >= this.towersWanted() && this.towers.length === 0;
        if (timeUp || cleaned) {
          // Timeout: the next wave starts even if stragglers or totems are
          // still on the field — leftover chaos keeps pressing you.
          if (timeUp && !cleaned) this.ui.showBanner(t('banner_urgent'), true);
          this.waveCleared();
        }
        break;
      }
      case 'chase': {
        // Trickle of minions while Grom hunts.
        this.chaseSpawnTimer -= dt;
        if (this.chaseSpawnTimer <= 0 && this.enemies.length < 20) {
          this.chaseSpawnTimer = 5;
          for (let i = 0; i < 2; i++) this.spawnEnemy('goose');
          for (let i = 0; i < 3; i++) this.spawnEnemy('mosquito');
        }
        const crocAlive = this.enemies.some((e) => e.type === 'croc');
        this.chaseTimer -= dt;
        if ((!crocAlive && this.enemies.length === 0) || this.chaseTimer <= 0) {
          this.waveCleared();
        }
        break;
      }
    }
  }

  private countFruits(): number {
    let n = 0;
    for (const p of this.pickups) if (p.alive && (p.kind === 'orange' || p.kind === 'melon')) n++;
    return n;
  }

  /** How many towers should stand on the field right now. */
  private towersWanted(): number {
    return Math.min(5, 1 + Math.floor(Math.max(0, this.wave - 1) / 2));
  }

  private waveCleared(): void {
    const completedWave = this.wave;
    if (this.tutorialActive && this.tutorialStep === 2 && completedWave === 1) this.tutorialAdvance();
    this.addScore(this.wave * 20);
    this.runOranges += 5;
    this.ui.showBanner(t('banner_wave_cleared'));
    this.sfx.waveClear();
    // Second Wind re-arms after each wave.
    if (this.capybara) this.capybara.secondWindUsed = false;
    // Event wave ends with the round.
    this.eventWave = null;
    this.pendingEvent = null;
    if (this.capybara) this.capybara.slippery = false;
    document.body.classList.remove('event-rain');
    this.wave++;
    this.setPhase('chill', 11);
    this.towerTimer = 1.2;
    this.music.setIntensity(0.12);
  }

  // ================= combat =================

  private updateAura(dt: number): void {
    const capy = this.capybara;
    if (!capy) return;

    // Idle aura disc.
    this.auraDisc.position.set(capy.pos.x, 0.06, capy.pos.z);
    this.auraDisc.scale.setScalar(capy.stats.auraRadius);
    (this.auraDisc.material as THREE.MeshBasicMaterial).opacity = 0.05 + Math.sin(this.runTime * 3) * 0.02;

    this.auraTimer -= dt;
    if (this.auraTimer > 0) return;
    this.auraTimer = capy.stats.auraCooldown;

    // Pulse ring visual.
    this.spawnRing(capy.pos, capy.stats.auraRadius, 0.3, 0x9dffc8, 0.55);

    const r = capy.stats.auraRadius;
    const auraDmg = capy.stats.auraDamage * (this.resonanceActive('zen') ? 1.25 : 1);
    let hitAny = false;
    for (const e of [...this.enemies]) {
      const dx = e.pos.x - capy.pos.x;
      const dz = e.pos.z - capy.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > r + e.stats.radius) continue;
      const dir = new THREE.Vector3(dx, 0, dz).normalize();
      // Hedgehog: the pulse pops the spike ball open (full damage).
      if (e.type === 'hedgehog' && e.hedgeState === 'curl') e.uncurl();
      this.damageEnemy(e, auraDmg, dir);
      // Static Field mechanic: aura pulses stun flyers.
      if (capy.stats.auraStun > 0 && (e.type === 'mosquito' || e.type === 'wasp')) {
        e.stunTimer = Math.max(e.stunTimer, capy.stats.auraStun);
        this.particles.burst(e.pos.clone(), {
          count: 3, color: 0xfff2a8, speed: 2.5, up: 2, size: 0.25, life: 0.3, gravity: -1,
        });
      }
      hitAny = true;
    }
    // The aura also swats hostile projectiles out of the air — goose feathers,
    // duck quacks AND tower bolts (M1 1.3): standing in your own aura is a
    // reason to stand your ground, and the pulse ring becomes a shield.
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i];
      const d = Math.hypot(s.pos.x - capy.pos.x, s.pos.z - capy.pos.z);
      if (d > r + 0.4) continue;
      s.alive = false;
      s.mesh.visible = false;
      this.shots.splice(i, 1);
      this.shotPool.push(s);
      this.particles.burst(s.pos.clone(), {
        count: Math.round(4 * this.particleScale),
        color: s.kind === 'bolt' ? 0xff5a7a : s.kind === 'quack' ? 0x9ad7f0 : 0xf0ede2,
        speed: 3, up: 1.5, size: 0.3, life: 0.3, gravity: -2,
      });
    }

    // The aura also cracks chaos totems — otherwise they are unkillable.
    for (const t of [...this.towers]) {
      if (!t.alive) continue;
      const dx = t.pos.x - capy.pos.x;
      const dz = t.pos.z - capy.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > r + t.state.radius) continue;
      this.damageTower(t, auraDmg);
      hitAny = true;
    }
    this.sfx.pulse();
    if (hitAny) this.platform.haptic('light');
  }

  private spawnRing(at: THREE.Vector3, toR: number, dur: number, color: number, opacity: number): void {
    let mesh = this.ringPool.pop();
    if (!mesh) {
      mesh = createPulseRing();
      this.ringGroup.add(mesh);
    }
    mesh.visible = true;
    mesh.position.set(at.x, 0.1, at.z);
    (mesh.material as THREE.MeshBasicMaterial).color.set(color);
    (mesh.material as THREE.MeshBasicMaterial).opacity = opacity;
    this.rings.push({ mesh, t: 0, dur, fromR: 0.4, toR, color: new THREE.Color(color) });
  }

  private updateRings(dt: number): void {
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.t += dt;
      const k = Math.min(1, r.t / r.dur);
      const ease = 1 - (1 - k) * (1 - k);
      const radius = r.fromR + (r.toR - r.fromR) * ease;
      r.mesh.scale.setScalar(radius);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - k) * 0.55);
      if (k >= 1) {
        r.mesh.visible = false;
        this.ringPool.push(r.mesh);
        this.rings.splice(i, 1);
      }
    }
  }

  private damageEnemy(e: Enemy, dmg: number, dir: THREE.Vector3): void {
    const fromDir = this.capybara
      ? new THREE.Vector3().subVectors(e.pos, this.capybara.pos).normalize()
      : undefined;
    const dead = e.takeDamage(dmg, dir, 7, fromDir);
    // Impact juice.
    const hitPos = e.pos.clone();
    hitPos.y = e.type === 'mosquito' ? e.pos.y : 0.8;
    this.particles.burstDir(hitPos, dir, {
      count: Math.round(6 * this.particleScale), color: e.type === 'goose' ? 0xffffff : e.type === 'croc' ? 0x7fb069 : 0x9c8cff,
      speed: 5, size: 0.35, life: 0.35,
    });
    this.sfx.hit();
    if (dead) this.killEnemy(e, dir);
  }

  private killEnemy(e: Enemy, dir: THREE.Vector3): void {
    const idx = this.enemies.indexOf(e);
    if (idx >= 0) this.enemies.splice(idx, 1);
    e.despawn();
    this.enemyPools[e.type].push(e);

    this.kills++;
    this.combo++;
    this.comboTimer = COMBO_WINDOW;
    if (this.combo > this.maxCombo) this.maxCombo = this.combo;
    if (this.combo >= 5 && this.combo % 5 === 0 && this.capybara) {
      this.floatText.spawn(this.capybara.pos, `x${this.combo}!`, '#ffb347', 1.35);
    }
    this.addScore(e.stats.score);

    // Death juice.
    const deathColor = e.type === 'goose' ? 0xf0ede2 : e.type === 'croc' ? 0x6faf5f : 0x8f86c9;
    this.particles.burst(e.pos.clone().setY(e.type === 'mosquito' ? e.pos.y : 0.8), {
      count: Math.round((e.isBoss ? 60 : 16) * this.particleScale), color: deathColor, color2: 0xffd76e,
      speed: e.isBoss ? 11 : 6.5, up: 3.5, size: e.isBoss ? 0.7 : 0.45, life: e.isBoss ? 1 : 0.55,
    });
    this.floatText.spawn(e.pos, `+${e.stats.score}`, '#ffe9a8', e.isBoss ? 1.6 : 1);

    // XP orb drop.
    this.spawnPickup('xp', e.pos.clone().setY(0));

    // Wasp detonates where it died — hurts the capybara if it was standing there
    // (skip when it already exploded from contact, to avoid double damage).
    if (e.type === 'wasp' && !this.waspDetonated && this.capybara && !this.dying) {
      const wp = e.pos.clone();
      this.particles.burst(wp.clone().setY(1.5), {
        count: Math.round(18 * this.particleScale), color: 0xf5c518, color2: 0xff6b3d,
        speed: 8, up: 3, size: 0.45, life: 0.5, gravity: -4,
      });
      this.sfx.hit();
      this.rig.addTrauma(0.2);
      const d = Math.hypot(this.capybara.pos.x - wp.x, this.capybara.pos.z - wp.z);
      if (d < 3.2 && !this.capybara.invulnerable) {
        const dir2 = new THREE.Vector3(this.capybara.pos.x - wp.x, 0, this.capybara.pos.z - wp.z).normalize();
        if (this.capybara.takeHit(e.stats.damage * 0.8, dir2.multiplyScalar(1.2))) {
          this.screenFx.damageVignette(0.5);
          if (this.capybara.hp <= 0) this.startDying();
        }
      }
    }

    // Leech splits into two minis (once) — a reason to save your dash.
    if (e.type === 'leech' && !e.isMini) {
      for (const s of [-1, 1]) {
        const off = new THREE.Vector3(s * 1.1, 0, (Math.random() - 0.5) * 0.8);
        this.spawnEnemy('leech', e.pos.clone().add(off), true);
      }
    }

    if (e.isBoss) {
      this.time.hitStop(0.09);
      this.time.slowMo(0.3, 0.7);
      this.rig.addTrauma(0.8);
      this.screenFx.flash('#fff3d6', 0.5, 350);
      this.sfx.bossDown();
      this.platform.hapticNotify('success');
      this.ui.showBanner(t('banner_croc_dead'));
      // Fruit shower.
      for (let i = 0; i < 6; i++) {
        const off = new THREE.Vector3((Math.random() - 0.5) * 4, 0, (Math.random() - 0.5) * 4);
        this.spawnPickup(i === 0 ? 'melon' : 'orange', e.pos.clone().add(off));
      }
    } else {
      this.time.hitStop(0.028);
      this.rig.addTrauma(0.1);
      // Small fruit drop chance.
      if (Math.random() < 0.1) this.spawnPickup('orange', e.pos.clone());
    }
    void dir;
  }

  private addScore(base: number): void {
    const mult = 1 + Math.max(0, this.combo - 1) * 0.1;
    this.score += Math.round(base * mult);
  }

  private zenBurst(): void {
    const capy = this.capybara;
    if (!capy) return;
    this.harmony = 0;
    const R = this.stats.zenMaestro ? 18 : 15;
    this.spawnRing(capy.pos, R, 0.55, 0xffe28a, 0.8);
    this.spawnRing(capy.pos, R * 0.7, 0.4, 0xffffff, 0.6);
    this.screenFx.flash('#fffbe8', 0.6, 300);
    this.rig.addTrauma(0.65);
    this.rig.addFovKick(8);
    this.time.hitStop(0.05);
    this.sfx.zenBurst();
    this.platform.haptic('heavy');
    this.platform.hapticNotify('success');
    this.ui.showBanner(t('banner_zenburst'));
    capy.heal(this.stats.zenMaestro ? 30 : 15);
    this.particles.burst(capy.pos.clone().setY(1), {
      count: Math.round(50 * this.particleScale), color: 0xffe28a, color2: 0x9dffc8,
      speed: 12, up: 6, size: 0.6, life: 1, gravity: -6,
    });
    for (const e of [...this.enemies]) {
      const d = Math.hypot(e.pos.x - capy.pos.x, e.pos.z - capy.pos.z);
      if (d < R + e.stats.radius) {
        const dir = new THREE.Vector3(e.pos.x - capy.pos.x, 0, e.pos.z - capy.pos.z).normalize();
        this.damageEnemy(e, capy.stats.auraDamage * 3, dir);
      }
    }
    // Zen burst shatters totems too.
    for (const t of [...this.towers]) {
      if (!t.alive) continue;
      const d = Math.hypot(t.pos.x - capy.pos.x, t.pos.z - capy.pos.z);
      if (d < R + t.state.radius) this.damageTower(t, capy.stats.auraDamage * 3);
    }
    this.addScore(50);
  }

  // ================= BUILD SYSTEM: active skills (docs/BUILD_SYSTEM.md §3) ==========

  private useSkill(): void {
    if (this.state !== 'playing' || this.dying || !this.runSkill) return;
    if (this.skillCdTimer > 0 || this.puddleDash) return;
    const def = skillById(this.runSkill);
    this.skillCdTimer = skillCd(def, this.skillLevel);
    this.input.setSkillCooldown(1);
    if (this.runSkill === 'zenwave') this.castZenWave(this.skillLevel);
    else if (this.runSkill === 'vortex') this.castVortex(this.skillLevel);
    else if (this.runSkill === 'shield') this.castShield(this.skillLevel);
    else if (this.runSkill === 'breath') this.castBreath(this.skillLevel);
    else this.castPuddle(this.skillLevel);
    this.platform.haptic('medium');
  }

  /** Дзен-волна: big slow ring, 4x aura damage, stun + knockback; Lv3 heals 10. */
  private castZenWave(level: number): void {
    const capy = this.capybara!;
    const R = [9, 11, 13][level - 1];
    const dmg = capy.stats.auraDamage * 4;
    this.spawnRing(capy.pos, R, 0.5, 0x9dffc8, 0.85);
    this.spawnRing(capy.pos, R * 0.72, 0.4, 0xffffff, 0.6);
    this.screenFx.flash('#eaffef', 0.45, 220);
    this.rig.addTrauma(0.5);
    this.rig.addFovKick(6);
    this.time.hitStop(0.04);
    this.sfx.zenBurst();
    for (const e of [...this.enemies]) {
      if (!e.alive) continue;
      const dx = e.pos.x - capy.pos.x, dz = e.pos.z - capy.pos.z;
      if (Math.hypot(dx, dz) > R + e.stats.radius) continue;
      const dir = new THREE.Vector3(dx, 0, dz).normalize();
      e.stunTimer = Math.max(e.stunTimer, e.isBoss ? 0.4 : 0.8);
      if (!e.isBoss) e.kb.addScaledVector(dir, 10);
      this.damageEnemy(e, dmg, dir);
      this.particles.burst(e.pos.clone().setY(1.2), {
        count: 5, color: 0xffe28a, speed: 3, up: 3.5, size: 0.3, life: 0.4, gravity: -2,
      });
    }
    for (const t of [...this.towers]) {
      if (!t.alive) continue;
      if (Math.hypot(t.pos.x - capy.pos.x, t.pos.z - capy.pos.z) < R + t.state.radius) {
        this.damageTower(t, dmg * 0.75);
      }
    }
    if (level >= 3) capy.heal(10);
  }

  /** Оранжевый вихрь: boomerang orange, 1.5x dash damage; Lv2 doubles, Lv3 splits in two. */
  private castVortex(level: number): void {
    const capy = this.capybara!;
    const dir = new THREE.Vector3(this.input.move.x, 0, this.input.move.y);
    if (dir.lengthSq() < 0.01) dir.set(Math.sin(capy.yaw), 0, Math.cos(capy.yaw));
    dir.normalize();
    const count = level >= 3 ? 2 : 1;
    const range = level >= 3 ? 10 : 8;
    const dmg = capy.stats.dashDamage * 1.5 * (level >= 2 ? 2 : 1);
    const angles = count === 1 ? [0] : [-0.45, 0.45];
    for (const a of angles) {
      const d = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), a);
      const mesh = new THREE.Group();
      const orange = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.42, 1),
        new THREE.MeshLambertMaterial({ color: 0xffa63e, flatShading: true, emissive: 0x552800 }),
      );
      mesh.add(orange);
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.07, 0.16, 5),
        new THREE.MeshLambertMaterial({ color: 0x6b8f3d, flatShading: true }),
      );
      stem.position.y = 0.46;
      mesh.add(stem);
      mesh.position.copy(capy.pos).setY(1.1);
      this.scene.add(mesh);
      this.vortices.push({
        mesh, t: 0, dur: (range / 14) * 2, from: capy.pos.clone(), dir: d, range, dmg, hits: new Set(),
      });
    }
    this.sfx.dash();
    this.particles.burst(capy.pos.clone().setY(1.2), {
      count: 10, color: 0xffa63e, color2: 0xffe28a, speed: 4, up: 2, size: 0.35, life: 0.35, gravity: -3,
    });
  }

  /** Ледяная дорожка: slide 12 units (invulnerable), leave puddles that slow enemies. */
  private castPuddle(level: number): void {
    const capy = this.capybara!;
    const dir = new THREE.Vector3(this.input.move.x, 0, this.input.move.y);
    if (dir.lengthSq() < 0.01) dir.set(Math.sin(capy.yaw), 0, Math.cos(capy.yaw));
    dir.normalize();
    const from = capy.pos.clone();
    const to = from.clone().addScaledVector(dir, 12);
    const d = Math.hypot(to.x, to.z);
    const maxR = this.arenaRadius() - 2;
    if (d > maxR) { const k = maxR / d; to.x *= k; to.z *= k; }
    to.y = 0;
    this.puddleDash = { t: 0, dur: 0.25, from, to, level };
    capy.invulnTimer = Math.max(capy.invulnTimer, 0.3);
    this.sfx.dash();
    this.particles.burst(from.clone().setY(0.6), {
      count: 14, color: 0x7ec8ff, speed: 5, up: 2, size: 0.4, life: 0.4, gravity: -3,
    });
  }

  /** Грязевой щит: 3s of -70% damage; contact attackers eat 60% back. */
  private castShield(level: number): void {
    const capy = this.capybara!;
    this.shieldTimer = 3;
    this.spawnRing(capy.pos, 2.2, 0.4, 0x7ec8ff, 0.7);
    this.sfx.pulse();
    this.floatText.spawn(capy.pos.clone().setY(2), '🛡️', '#7ec8ff', 1.2);
    void level;
  }

  /** Большой вдох: 1.2s invuln + reverse magnet + double harmony window. */
  private castBreath(level: number): void {
    const capy = this.capybara!;
    this.breathTimer = 1.2;
    capy.invulnTimer = Math.max(capy.invulnTimer, 1.2);
    this.spawnRing(capy.pos, 8, 0.5, 0x9dffc8, 0.6);
    this.sfx.zenBurst();
    this.floatText.spawn(capy.pos.clone().setY(2.2), '🌬️', '#9dffc8', 1.2);
    void level;
  }

  private ensureShieldMesh(): void {
    if (this.shieldMesh) return;
    this.shieldMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0x7ec8ff, transparent: true, opacity: 0.22, depthWrite: false }),
    );
    this.scene.add(this.shieldMesh);
  }

  private spawnPuddle(pos: THREE.Vector3, level: number): void {
    const r = level >= 3 ? 3.5 : 3;
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, 0.06, 22),
      new THREE.MeshBasicMaterial({ color: 0x6db3d9, transparent: true, opacity: 0.5, depthWrite: false }),
    );
    mesh.position.set(pos.x, 0.06, pos.z);
    this.scene.add(mesh);
    this.puddles.push({ mesh, pos: pos.clone(), r, life: 4, slow: level >= 3 ? 0.3 : 0.5, burn: level >= 3 ? 4 : 0 });
    this.spawnRing(pos, r, 0.35, 0x7ec8ff, 0.6);
  }

  private clearSkillEntities(): void {
    for (const v of this.vortices) this.scene.remove(v.mesh);
    this.vortices.length = 0;
    for (const p of this.puddles) this.scene.remove(p.mesh);
    this.puddles.length = 0;
    this.shieldTimer = 0;
    this.breathTimer = 0;
    if (this.shieldMesh) this.shieldMesh.visible = false;
  }

  private updateSkills(dt: number): void {
    this.skillCdTimer = Math.max(0, this.skillCdTimer - dt);
    // Shield / breath windows.
    this.shieldTimer = Math.max(0, this.shieldTimer - dt);
    const breathWas = this.breathTimer > 0;
    this.breathTimer = Math.max(0, this.breathTimer - dt);
    if (this.shieldTimer > 0 && this.capybara) {
      this.ensureShieldMesh();
      this.shieldMesh!.visible = true;
      this.shieldMesh!.position.copy(this.capybara.pos).setY(1.1);
      this.shieldMesh!.scale.setScalar(1.6 + Math.sin(this.shieldTimer * 10) * 0.06);
    } else if (this.shieldMesh) {
      this.shieldMesh.visible = false;
    }
    // Big Breath: reverse magnet — the wave walks into your aura.
    if (breathWas && this.capybara) {
      for (const e of [...this.enemies]) {
        const dx = this.capybara.pos.x - e.pos.x;
        const dz = this.capybara.pos.z - e.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > 0.5) {
          e.pos.x += (dx / d) * 4 * dt;
          e.pos.z += (dz / d) * 4 * dt;
        }
      }
    }
    // Boomerang vortices.
    for (let i = this.vortices.length - 1; i >= 0; i--) {
      const v = this.vortices[i];
      v.t += dt;
      const k = v.t / v.dur;
      const pos = new THREE.Vector3();
      if (k < 0.5) {
        pos.copy(v.from).addScaledVector(v.dir, k * 2 * v.range);
      } else {
        pos.copy(v.from).addScaledVector(v.dir, (1 - (k - 0.5) * 2) * v.range);
        // Return leg vacuums nearby fruit.
        for (let pi = this.pickups.length - 1; pi >= 0; pi--) {
          const p = this.pickups[pi];
          if (p.kind === 'xp') continue;
          if (Math.hypot(p.pos.x - pos.x, p.pos.z - pos.z) < 1.9) {
            this.collectPickup(p);
            p.despawn();
            this.pickups.splice(pi, 1);
            this.pickupPools[p.kind].push(p);
          }
        }
      }
      v.mesh.position.set(pos.x, 1.1 + Math.sin(v.t * 14) * 0.12, pos.z);
      v.mesh.rotation.y += dt * 12;
      // Outgoing leg pierces.
      if (k < 0.55) {
        for (const e of [...this.enemies]) {
          if (!e.alive || v.hits.has(e)) continue;
          if (Math.hypot(e.pos.x - pos.x, e.pos.z - pos.z) < e.stats.radius + 1.0) {
            v.hits.add(e);
            const dir = new THREE.Vector3(e.pos.x - pos.x, 0, e.pos.z - pos.z).normalize();
            this.damageEnemy(e, v.dmg, dir);
          }
        }
      }
      if (v.t >= v.dur) {
        this.scene.remove(v.mesh);
        this.vortices.splice(i, 1);
      }
    }
    // Puddles: timers, fade, burn ticks (slow is applied in updateEnemies).
    for (let i = this.puddles.length - 1; i >= 0; i--) {
      const p = this.puddles[i];
      p.life -= dt;
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = 0.5 * Math.min(1, p.life / 0.6);
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.puddles.splice(i, 1);
        continue;
      }
      if (p.burn > 0) {
        for (const e of [...this.enemies]) {
          if (!e.alive) continue;
          if (Math.hypot(e.pos.x - p.pos.x, e.pos.z - p.pos.z) >= p.r + e.stats.radius * 0.5) continue;
          e.hp -= p.burn * dt;
          e.bar.set(e.hpFraction);
          if (e.hp <= 0) {
            const dir = new THREE.Vector3(e.pos.x - this.capybara!.pos.x, 0, e.pos.z - this.capybara!.pos.z).normalize();
            this.killEnemy(e, dir);
          } else if (Math.random() < dt * 3) {
            this.particles.burst(e.pos.clone().setY(0.6), {
              count: 2, color: 0x7ec8ff, speed: 2, up: 2, size: 0.25, life: 0.3, gravity: -2,
            });
          }
        }
      }
    }
  }

  private updateTowers(dt: number): void {
    const capy = this.capybara;
    for (const t of this.towers) {
      t.update(dt);
      if (!capy || !t.alive) continue;
      const d = Math.hypot(t.pos.x - capy.pos.x, t.pos.z - capy.pos.z);
      t.pulseTimer -= dt;
      if (t.pulseTimer <= 0 && d > 2.5 && d < t.state.range) {
        t.pulseTimer = t.state.fireCooldown * (0.8 + Math.random() * 0.4);
        t.onFire?.(t.pos.clone().setY(2.4), new THREE.Vector3().subVectors(capy.pos, t.pos));
      }
    }
  }

  /** The pond heals the capybara — but also feeds the croc. Risk & reward. */
  private updatePond(dt: number): void {
    const capy = this.capybara;
    if (!capy || this.dying) return;
    // The WHOLE pond heals, edge included — it is a heal zone, not a koi spot.
    if (inPond(capy.pos.x, capy.pos.z, 0.2)) {
      if (capy.hp < capy.stats.maxHp) {
        capy.heal(POND_HEAL_PER_SEC * dt);
        if (Math.random() < dt * 6) {
          this.particles.burst(capy.pos.clone().setY(0.3), {
            count: Math.round(2 * this.particleScale), color: 0x8affd8, speed: 1.5, up: 2.5,
            size: 0.35, life: 0.6, gravity: -3,
          });
        }
      }
      for (const e of this.enemies) {
        if (e.isBoss && inPond(e.pos.x, e.pos.z)) {
          e.hp = Math.min(e.maxHp, e.hp + POND_CROC_HEAL_PER_SEC * dt);
          e.bar.set(e.hpFraction);
        }
      }
    }
  }

  private updateContacts(): void {
    const capy = this.capybara;
    if (!capy || this.dying) return;
    for (const e of this.enemies) {
      if (e.attackCd > 0) continue;
      const dx = e.pos.x - capy.pos.x;
      const dz = e.pos.z - capy.pos.z;
      const rr = e.stats.radius + capy.radius;
      if (dx * dx + dz * dz > rr * rr) continue;
      const dir = new THREE.Vector3(-dx, 0, -dz).normalize();

      // Wasp: explodes on contact and dies.
      if (e.type === 'wasp') {
        e.attackCd = 99;
        this.waspDetonated = true;
        if (!capy.invulnerable && capy.takeHit(e.stats.damage, dir.multiplyScalar(1.3))) {
          this.screenFx.damageVignette(0.5);
        }
        this.particles.burst(e.pos.clone().setY(1.5), {
          count: Math.round(18 * this.particleScale), color: 0xf5c518, color2: 0xff6b3d,
          speed: 8, up: 3, size: 0.45, life: 0.5, gravity: -4,
        });
        this.sfx.hit();
        this.rig.addTrauma(0.3);
        this.killEnemy(e, dir);
        if (capy.hp <= 0) this.startDying();
        continue;
      }

      // Leech: lifesteal — heals itself for what it drains (only if it landed a hit).
      const isLeech = e.type === 'leech';
      const wasHp = capy.hp;
      e.attackCd = 0.9;
      const dmgMul = e.isBoss && e.crocState === 'lunge' ? 1.35
        : e.type === 'hedgehog' && e.hedgeState === 'curl' ? 1.6 : 1;
      const baseDmg = e.stats.damage * dmgMul;
      const hit = capy.takeHit(baseDmg, dir.clone().multiplyScalar(e.isBoss ? 1.6 : 1));
      // Thorns mechanic: reflect a fraction of landed contact damage.
      if (hit && capy.stats.thorns > 0 && e.alive) {
        this.damageEnemy(e, baseDmg * capy.stats.thorns, dir.clone().negate());
      }
      // Mud Shield: the attacker eats 60% of its own hit while the shield holds.
      if (hit && this.shieldTimer > 0 && e.alive) {
        this.damageEnemy(e, baseDmg * 0.6, dir.clone().negate());
      }
      if (hit && isLeech) {
        const drained = Math.min(wasHp - capy.hp, wasHp);
        e.hp = Math.min(e.maxHp, e.hp + drained * 0.7);
        e.bar.set(e.hpFraction);
        this.particles.burst(e.pos.clone().setY(1), {
          count: Math.round(5 * this.particleScale), color: 0xb56aa5, speed: 3, up: 2, size: 0.3, life: 0.4, gravity: -3,
        });
      }
      if (hit && e.isBoss && e.crocState === 'lunge') {
        this.time.hitStop(0.05);
        this.rig.addTrauma(0.7);
      }
      if (capy.hp <= 0) this.startDying();
    }
  }

  private startDying(): void {
    const capy = this.capybara;
    if (!capy || this.dying) return;
    this.dying = true;
    this.deathTimer = 1.15;
    this.time.slowMo(0.22, 1.0);
    capy.rig.group.visible = false;
    this.auraDisc.visible = false;
    this.particles.burst(capy.pos.clone().setY(1), {
      count: Math.round(46 * this.particleScale), color: 0x9a6b45, color2: 0xffd76e,
      speed: 9, up: 5, size: 0.6, life: 0.9,
    });
    this.screenFx.damageVignette(1);
    this.screenFx.flash('#ff8d7a', 0.35, 500);
    this.rig.addTrauma(0.9);
    this.sfx.gameOver();
    this.platform.hapticNotify('error');
    this.music.setIntensity(0);
  }

  private finalizeGameOver(): void {
    this.state = 'gameover';
    this.clearThreatIndicators();
    const newRecord = this.score > this.save.bestScore;
    if (newRecord) this.save.bestScore = this.score;
    if (this.runTime > this.save.bestTime) this.save.bestTime = this.runTime;
    if (this.wave > this.save.bestWave) this.save.bestWave = this.wave;
    this.save.oranges += this.runOranges;
    if (this.dailyMode) this.recordDaily();
    void this.persist();
    this.ui.showGameOver({
      score: this.score,
      time: this.runTime,
      wave: Math.max(1, this.wave),
      fruits: this.fruits,
      kills: this.kills,
      maxCombo: this.maxCombo,
      newRecord,
      orangesEarned: this.runOranges,
      daily: this.dailyMode,
      dailyBest: this.save.dailyBest[todayKey()] ?? this.score,
      dailyNew: this.dailyNewRecord,
      dailyStreak: this.dailyMode ? this.save.dailyStreak : undefined,
      tip: this.resultTip(),
    });
  }

  /** One-line "what to try next" for the gameover screen. */
  private resultTip(): string {
    if (this.wave <= 2) return t('tip_wave1');
    if (!this.runSkill) return t('tip_noskill');
    switch (this.runSkill) {
      case 'zenwave': return t('tip_zenwave');
      case 'vortex': return t('tip_vortex');
      case 'puddle': return t('tip_puddle');
      case 'shield': return t('tip_shield');
      case 'breath': return t('tip_breath');
      default: return t('tip_default');
    }
  }

  // ================= main update =================

  private update(rawDt: number): void {
    // FPS tracking & adaptive quality.
    const instFps = rawDt > 0 ? 1 / rawDt : 60;
    this.fpsEma += (instFps - this.fpsEma) * 0.05;
    this.perfCheckTimer -= rawDt;
    if (this.perfCheckTimer <= 0) {
      this.perfCheckTimer = 2.5;
      if (this.fpsEma < 50 && this.qualityTier < 3) {
        this.qualityTier++;
        this.applyQualityTier();
      }
    }

    this.input.update();
    const dt = this.time.update(rawDt);

    switch (this.state) {
      case 'menu':
        this.updateMenu(rawDt);
        break;
      case 'playing':
        this.updatePlaying(dt, rawDt);
        break;
      case 'gameover':
        // Settle particles slowly behind the overlay.
        this.particles.update(rawDt * 0.4);
        this.world.update(rawDt);
        this.floatText.update(this.rig.camera, window.innerWidth, window.innerHeight, rawDt);
        break;
      case 'upgrade':
        // Frozen sim; the draft modal blocks input.
        break;
      case 'paused':
        // Frozen sim; UI on top. Esc/P resumes.
        if (this.input.consumePause()) this.togglePause();
        break;
    }
    this.music.update();
  }

  private applyQualityTier(): void {
    // Resolution is the last thing we sacrifice: tiers 0-1 keep device
    // sharpness, only heavy particles/shake drop first. On touch devices the
    // cap is 1.5x — fragment cost on a phone is the battery bottleneck, and
    // low-poly flat shading barely shows the difference.
    const dpr = window.devicePixelRatio || 1;
    const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    const pr = Math.min(coarse ? 1.5 : 2, dpr);
    const tiers = [pr, pr, 1.5, 1];
    this.renderer.setPixelRatio(tiers[this.qualityTier]);
    this.particleScale = [1, 0.7, 0.5, 0.35][this.qualityTier];
    this.rig.setShakeEnabled(this.qualityTier < 3);
    // Real shadow maps only on the top tier (shadow pass doubles draw cost).
    this.renderer.shadowMap.enabled = this.qualityTier === 0;
    this.renderer.shadowMap.needsUpdate = true;
    // Vegetation detail follows the tier too (instanced counts are cheap
    // to trim; no rebuild needed).
    this.world?.setQuality(this.qualityTier);
  }

  private updateMenu(dt: number): void {
    const capy = this.menuCapybara;
    if (capy) {
      capy.update(dt, new THREE.Vector2(0, 0));
      this.rig.menuOrbit(capy.pos, dt);
    }
    this.world.update(dt);
    this.particles.update(dt);
    this.floatText.update(this.rig.camera, window.innerWidth, window.innerHeight, dt);
    if (this.input.consumePause()) { /* nothing in menu */ }
    this.input.consumeDash();
  }

  private updatePlaying(dt: number, rawDt: number): void {
    const capy = this.capybara;
    if (!capy) return;

    // Hint/tutorial cards up — freeze the world behind them (before pause,
    // so the forced card can't be dismissed by pausing over it).
    if (this.tutorialHold || this.hintHold) { this.clearThreatIndicators(); return; }

    // Pause key.
    if (this.input.consumePause()) { this.togglePause(); return; }

    if (!this.dying) {
      this.runTime += dt;

      // Dash.
      if (this.input.consumeDash()) {
        if (capy.tryDash(this.input.move)) {
          if (this.tutorialActive && this.tutorialStep === 1) this.tutorialAdvance();
        }
      }

      // Active skill (E key / skill button).
      if (this.input.consumeSkill()) this.useSkill();

      // Second Wind proc: one free save per wave (mechanic card).
      if (capy.secondWindTriggered) {
        capy.secondWindTriggered = false;
        this.ui.showBanner(t('banner_secondwind'));
        this.spawnRing(capy.pos, 6, 0.45, 0xff9ab0, 0.7);
        this.screenFx.flash('#ffd7e0', 0.5, 250);
        this.rig.addTrauma(0.4);
        this.sfx.zenBurst();
        this.floatText.spawn(capy.pos.clone().setY(2.2), '💗', '#ff9ab0', 1.4);
      }

      // Mud Shield window: flat damage reduction (Capybara.takeHit).
      capy.damageReduce = this.shieldTimer > 0 ? 0.7 : 0;
      // Puddle-slide dash (skill: ice road): scripted lerp, invulnerable mid-slide.
      if (this.puddleDash) {
        const pd = this.puddleDash;
        pd.t += dt;
        const k = Math.min(1, pd.t / pd.dur);
        capy.pos.lerpVectors(pd.from, pd.to, k);
        capy.invulnTimer = Math.max(capy.invulnTimer, 0.05);
        if (k >= 1) {
          this.spawnPuddle(pd.to, pd.level);
          if (pd.level >= 2) this.spawnPuddle(pd.from, pd.level);
          this.puddleDash = null;
        }
      }
      // Dash dust trail.
      if (capy.dashing && Math.random() < 0.7) {
        this.particles.burst(capy.pos.clone().setY(0.2), {
          count: Math.round(2 * this.particleScale), color: 0xd9c9a3, speed: 1.5, up: 1, size: 0.4, life: 0.3, gravity: -3,
        });
      }

      capy.update(dt, this.input.move, this.camTarget);

      // Dashing rams enemies and smashes totems (once per target per dash).
      if (capy.dashing) {
        for (const e of [...this.enemies]) {
          if (!e.alive || this.dashHits.has(e)) continue;
          const d = Math.hypot(e.pos.x - capy.pos.x, e.pos.z - capy.pos.z);
          if (d < e.stats.radius + capy.radius + 0.3) {
            this.dashHits.add(e);
            if (e.type === 'hedgehog' && e.hedgeState === 'curl') {
              // Clank: the spike ball bounces the dash away, no damage.
              this.sfx.hit();
              this.rig.addTrauma(0.15);
              this.particles.burst(e.pos.clone().setY(0.8), {
                count: 6, color: 0xd9c9a3, speed: 4, up: 2, size: 0.3, life: 0.3, gravity: -3,
              });
              this.floatText.spawn(e.pos, 'clang!', '#d9c9a3', 0.9);
              continue;
            }
            this.damageEnemy(e, this.dashDamage(), capy.dashDir);
            // Paw Vortex mechanic: rammed enemies get knocked flying.
            if (this.stats.pawVortex && e.alive) e.kb.addScaledVector(capy.dashDir, 6);
            this.time.hitStop(0.03);
            this.rig.addTrauma(0.2);
          }
        }
        for (const t of [...this.towers]) {
          if (!t.alive || this.dashTowerHits.has(t)) continue;
          const d = Math.hypot(t.pos.x - capy.pos.x, t.pos.z - capy.pos.z);
          if (d < t.state.radius + capy.radius + 0.4) {
            this.dashTowerHits.add(t);
            this.damageTower(t, this.dashDamage());
            this.time.hitStop(0.03);
            this.rig.addTrauma(0.25);
          }
        }
      }

      // Regen.
      if (this.stats.regenRate > 0 && capy.hp < capy.stats.maxHp) {
        this.regenAccum += this.stats.regenRate * dt;
        if (this.regenAccum >= 1) {
          const heal = Math.floor(this.regenAccum);
          this.regenAccum -= heal;
          capy.heal(heal);
        }
      }

      // Safety net: any path that zeroes HP ends the run — otherwise regen
      // could resurrect the capybara between contact checks (softlock).
      if (capy.hp <= 0 && !this.dying) this.startDying();

      this.updatePhases(dt);
      this.updateAura(dt);
      this.updateSkills(dt);
      if (this.runSkill) {
        this.input.setSkillCooldown(this.skillCdTimer / skillCd(skillById(this.runSkill), this.skillLevel));
      }
      this.updateEnemies(dt);
      this.updateTowers(dt);
      this.updateShots(dt);
      this.updateKois(dt);
      this.updatePond(dt);
      this.updateContacts();
      this.updatePickups(dt);
      // HP bar: 10Hz is plenty (DOM style writes cost paint on mobile).
      this.barTimer -= dt;
      if (this.barTimer <= 0) {
        this.barTimer = 0.1;
        capy.updateBar();
      }

      // Combo decay.
      if (this.combo > 0) {
        this.comboTimer -= dt;
        if (this.comboTimer <= 0) this.combo = 0;
      }

      // Zen burst when harmony is full.
      if (this.harmony >= 100) this.zenBurst();
    } else {
      this.deathTimer -= rawDt;
      if (this.deathTimer <= 0) {
        this.finalizeGameOver();
        return;
      }
    }

    // Camera & FX.
    this.rig.follow(capy.pos, capy.vel, rawDt, false, this.arenaRadius());
    this.updateThreatIndicators();
    this.particles.update(dt);
    this.updateRings(dt);
    this.world.update(rawDt);
    this.floatText.update(this.rig.camera, window.innerWidth, window.innerHeight, rawDt);

    // HUD.
    this.ui.updateHud({
      hp: capy.hp,
      maxHp: capy.stats.maxHp,
      xp: this.xp,
      xpNeeded: this.xpNeeded,
      level: this.level,
      harmony: this.harmony,
      score: this.score,
      combo: this.combo,
      wave: this.wave,
      phaseKey: this.phaseKey,
      time: this.runTime,
      runOranges: this.runOranges,
    }, capy.dashCooldownFraction);
  }

  private updateEnemies(dt: number): void {
    const capy = this.capybara!;
    const enemies = this.enemies;
    // Pairwise separation (cheap for n < ~50).
    for (let i = 0; i < enemies.length; i++) {
      const a = enemies[i];
      for (let j = i + 1; j < enemies.length; j++) {
        const b = enemies[j];
        const dx = b.pos.x - a.pos.x;
        const dz = b.pos.z - a.pos.z;
        const rr = (a.stats.radius + b.stats.radius) * 0.9;
        const d2 = dx * dx + dz * dz;
        if (d2 < rr * rr && d2 > 0.0001) {
          const d = Math.sqrt(d2);
          const push = (rr - d) * 0.5;
          const nx = dx / d, nz = dz / d;
          if (!a.isBoss) { a.pos.x -= nx * push; a.pos.z -= nz * push; }
          if (!b.isBoss) { b.pos.x += nx * push; b.pos.z += nz * push; }
        }
      }
    }
    for (const e of enemies) {
      // Puddle slow (skill: ice road).
      e.slowMul = 1;
      for (const p of this.puddles) {
        if (Math.hypot(e.pos.x - p.pos.x, e.pos.z - p.pos.z) < p.r + e.stats.radius * 0.5) {
          e.slowMul = Math.min(e.slowMul, p.slow);
          break;
        }
      }
    }
    for (const e of enemies) {
      e.update(dt, capy.pos, capy.radius, this.sepScratch);
    }
  }

  private updatePickups(dt: number): void {
    const capy = this.capybara!;
    const magnetR = capy.stats.magnetRadius;
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      const collected = p.update(dt, capy.pos, magnetR, capy.radius + 0.4, 14);
      if (collected) {
        this.collectPickup(p);
        p.despawn();
        this.pickups.splice(i, 1);
        this.pickupPools[p.kind].push(p);
      }
    }
  }

  private collectPickup(p: Pickup): void {
    const capy = this.capybara!;
    if (p.kind === 'xp') {
      this.xp += p.def.value * (this.stats.sharpEye ? 1.15 : 1);
      this.particles.burst(p.pos.clone(), { count: 4, color: 0xb8ff5e, speed: 2.5, up: 1.5, size: 0.3, life: 0.3, gravity: -2 });
      this.checkLevelUp();
      return;
    }
    // Fruit.
    this.fruits++;
    if (this.tutorialActive && this.tutorialStep === 0) this.tutorialAdvance();
    // Lucky Orange mechanic: chance to triple the fruit value.
    const lucky = this.stats.luckyChance > 0 && Math.random() < this.stats.luckyChance;
    // Festival event: every fruit is worth double.
    const fest = this.eventWave === 'festival';
    let fruitValue = p.def.value * (lucky ? 3 : 1) * (fest ? 2 : 1);
    if (this.resonanceActive('harvest')) fruitValue *= 1.25;
    // Melon Love mechanic: melons are worth +2 extra fruit.
    if (p.kind === 'melon' && this.stats.melonLove) fruitValue += 2;
    this.runOranges += fruitValue;
    this.harmony = Math.min(100, this.harmony + p.def.harmony * (this.stats.zenMaestro ? 1.3 : 1) * (this.breathTimer > 0 ? 2 : 1));
    capy.heal(p.def.heal);
    this.addScore(10 * this.stats.fruitValue * p.def.value * (fest ? 2 : 1) * (this.resonanceActive('harvest') ? 1.25 : 1));
    this.particles.burst(p.pos.clone(), {
      count: Math.round((p.kind === 'melon' ? 22 : 12) * this.particleScale),
      color: p.kind === 'melon' ? 0x5fd35e : 0xffa63e, color2: 0xffe28a,
      speed: 5, up: 3, size: 0.4, life: 0.5,
    });
    this.floatText.spawn(p.pos, `+${fruitValue * this.stats.fruitValue}🍊`, p.kind === 'melon' ? '#8fe08a' : '#ffc36e', p.kind === 'melon' ? 1.3 : 1);
    if (lucky) {
      this.floatText.spawn(p.pos.clone().setY(p.pos.y + 0.9), '×3 🍀', '#8fe08a', 1.2);
      this.rig.addTrauma(0.08);
    }
    if (fest) {
      this.floatText.spawn(p.pos.clone().setY(p.pos.y + 1.5), '×2 🎪', '#ffc36e', 1.1);
    }
    if (p.kind === 'melon') {
      this.sfx.eatBig();
      this.rig.addTrauma(0.12);
      this.time.hitStop(0.02);
    } else {
      this.sfx.pickup(this.combo);
    }
    this.platform.haptic('soft');
  }
}
