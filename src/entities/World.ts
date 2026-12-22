import * as THREE from 'three';
import { createCattail, createCloud, createHealPlus, createRock, createTree, makeGrassWindMaterial } from '../models/ModelFactory';

export const ARENA_RADIUS = 44;
export const POND = { x: 20, z: -16, r: 7.5 };

/** Hard cap for the capybara's aura radius: 1.25x the pond radius. */
export const AURA_RADIUS_MAX = POND.r * 1.25;

/** Standing in the pond slowly heals the capybara (and enrages the croc). */
export const POND_HEAL_PER_SEC = 4;
export const POND_CROC_HEAL_PER_SEC = 9;

/** True when a world position is inside the pond water. */
export function inPond(x: number, z: number, pad = 0): boolean {
  return Math.hypot(x - POND.x, z - POND.z) < POND.r + pad;
}

/**
 * Static low-poly meadow arena: ground, pond, instanced grass & flowers,
 * boundary decorations, drifting clouds, lighting & fog.
 */
export class World {
  group = new THREE.Group();
  private clouds: THREE.Group[] = [];
  private grassMat: THREE.MeshLambertMaterial | null = null;
  private grassInst: THREE.InstancedMesh | null = null;
  private flowerInst: THREE.InstancedMesh | null = null;
  private baseGrassCount = 0;
  private baseFlowerCount = 0;
  private water: THREE.Mesh | null = null;
  private waterGlow: THREE.Mesh | null = null;
  private time = 0;
  // Day/night cycle (120s loop) + fireflies.
  private dayT = 0.22;
  private sun: THREE.DirectionalLight | null = null;
  private hemi: THREE.HemisphereLight | null = null;
  private skyUniforms: { uTop: { value: THREE.Color }; uMid: { value: THREE.Color }; uBot: { value: THREE.Color } } | null = null;
  private fireflies: THREE.Points | null = null;
  private fireflyData: { x: number; z: number; phase: number }[] = [];
  private fireflyPos: Float32Array | null = null;
  /** Floating "+" sparkles marking the pond as a heal zone. */
  private healPluses: { s: THREE.Sprite; t: number; life: number; x: number; z: number; drift: number }[] = [];

  constructor(scene: THREE.Scene) {
    scene.add(this.group);

    // ---------- sky & fog ----------
    // Gradient sky dome with live colours (one draw call, animated).
    const skyUniforms = {
      uTop: { value: new THREE.Color(0x5db9e6) },
      uMid: { value: new THREE.Color(0x9fd7e8) },
      uBot: { value: new THREE.Color(0xd8f2f4) },
    };
    this.skyUniforms = skyUniforms;
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(180, 16, 12),
      new THREE.ShaderMaterial({
        uniforms: skyUniforms,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: `varying vec3 vPos; void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uBot; varying vec3 vPos;
          void main() { float h = normalize(vPos).y * 0.5 + 0.5;
            vec3 c = h < 0.5 ? mix(uBot, uMid, h * 2.0) : mix(uMid, uTop, (h - 0.5) * 2.0);
            gl_FragColor = vec4(c, 1.0); }`,
      }),
    );
    sky.renderOrder = -10;
    scene.add(sky);
    scene.fog = new THREE.Fog(0x9fd7e8, 60, 130);

    // ---------- lights ----------
    const hemi = new THREE.HemisphereLight(0xcfeaff, 0x5e8f4a, 1.15);
    this.hemi = hemi;
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff2d8, 1.8);
    sun.position.set(35, 60, 22);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -55;
    sun.shadow.camera.right = 55;
    sun.shadow.camera.top = 55;
    sun.shadow.camera.bottom = -55;
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 160;
    sun.shadow.bias = -0.0005;
    this.sun = sun;
    scene.add(sun);
    scene.add(sun.target);
    // Cool fill from the opposite side so shadowed faces stay readable.
    const fill = new THREE.DirectionalLight(0xbfe3ff, 0.35);
    fill.position.set(-30, 25, -15);
    scene.add(fill);
    // Warm lantern glow over the pond (one point light, short range).
    const lantern = new THREE.PointLight(0xffc36e, 0.6, 20, 1.5);
    lantern.position.set(POND.x, 2.5, POND.z);
    scene.add(lantern);

    // ---------- ground ----------
    const groundGeo = new THREE.CircleGeometry(90, 56);
    const ground = new THREE.Mesh(groundGeo, new THREE.MeshLambertMaterial({ color: 0xffffff, map: makeGroundTexture() }));
    ground.receiveShadow = true;
    ground.rotation.x = -Math.PI / 2;
    this.group.add(ground);

    // Subtle darker center ring to frame the arena.
    const ringGeo = new THREE.RingGeometry(ARENA_RADIUS - 1.2, ARENA_RADIUS, 64);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshLambertMaterial({ color: 0x69a344 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.015;
    this.group.add(ring);

    // ---------- pond ----------
    const sand = new THREE.Mesh(
      new THREE.CircleGeometry(POND.r + 1.3, 28),
      new THREE.MeshLambertMaterial({ color: 0xd9c37a }),
    );
    sand.rotation.x = -Math.PI / 2;
    sand.position.set(POND.x, 0.02, POND.z);
    this.group.add(sand);

    const water = new THREE.Mesh(
      new THREE.CircleGeometry(POND.r, 28),
      new THREE.MeshLambertMaterial({ color: 0x4aa8cc, emissive: 0x0a2e3d }),
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(POND.x, 0.05, POND.z);
    this.group.add(water);
    this.water = water;

    // Pulsing heal-zone halo so players understand the pond is special.
    const glow = new THREE.Mesh(
      new THREE.RingGeometry(POND.r - 0.5, POND.r + 0.9, 40),
      new THREE.MeshBasicMaterial({
        color: 0x8affd8, transparent: true, opacity: 0.35,
        depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      }),
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(POND.x, 0.09, POND.z);
    glow.renderOrder = 4;
    this.group.add(glow);
    this.waterGlow = glow;

    // Floating heal "+" sparkles across the whole pond surface.
    for (let i = 0; i < 14; i++) {
      const s = createHealPlus();
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * (POND.r - 1);
      const hp = {
        s,
        t: Math.random() * 3, // stagger so they don't all pop at once
        life: 2.6 + Math.random() * 1.2,
        x: POND.x + Math.cos(a) * r,
        z: POND.z + Math.sin(a) * r,
        drift: (Math.random() - 0.5) * 0.4,
      };
      s.position.set(hp.x, 0.4, hp.z);
      this.group.add(s);
      this.healPluses.push(hp);
    }

    // ---------- instanced grass ----------
    this.scatterGrass();
    this.scatterFlowers();
    this.spawnFireflies();

    // ---------- boundary decorations ----------
    const decoCount = 26;
    for (let i = 0; i < decoCount; i++) {
      const a = (i / decoCount) * Math.PI * 2 + Math.random() * 0.2;
      const r = ARENA_RADIUS + 3 + Math.random() * 9;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 3) continue;
      const tree = createTree(0.8 + Math.random() * 0.7);
      tree.position.set(x, 0, z);
      tree.rotation.y = Math.random() * Math.PI;
      tree.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
      this.group.add(tree);
    }
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = ARENA_RADIUS + 2 + Math.random() * 10;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 2.5) continue;
      const rock = createRock(0.7 + Math.random() * 1.1);
      rock.position.set(x, 0, z);
      rock.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
      this.group.add(rock);
    }
    // Cattails around the pond.
    for (let i = 0; i < 9; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = POND.r + 1.6 + Math.random() * 1.6;
      const cat = createCattail();
      cat.position.set(POND.x + Math.cos(a) * r, 0, POND.z + Math.sin(a) * r);
      cat.rotation.y = Math.random() * Math.PI;
      cat.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
      this.group.add(cat);
    }

    // ---------- clouds ----------
    // Kept low (just above the play plane) and spread across the visible field
    // so they actually drift through the camera's view instead of being off-screen.
    for (let i = 0; i < 9; i++) {
      const cloud = createCloud();
      cloud.position.set(
        (Math.random() - 0.5) * 90,
        4.5 + Math.random() * 3,
        (Math.random() - 0.5) * 90,
      );
      const s = 1.0 + Math.random() * 1.4;
      cloud.scale.setScalar(s);
      this.clouds.push(cloud);
      this.group.add(cloud);
    }
  }

  private scatterGrass(): void {
    const count = 2600;
    const geo = new THREE.ConeGeometry(0.1, 0.62, 4);
    geo.translate(0, 0.31, 0);
    const material = makeGrassWindMaterial();
    this.grassMat = material;
    const inst = new THREE.InstancedMesh(geo, material, count);
    this.grassInst = inst;
    this.baseGrassCount = count;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const col = new THREE.Color();
    let placed = 0;
    let attempts = 0;
    while (placed < count && attempts < count * 4) {
      attempts++;
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * (ARENA_RADIUS + 6);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 1) continue;
      e.set((Math.random() - 0.5) * 0.35, Math.random() * Math.PI, (Math.random() - 0.5) * 0.35);
      q.setFromEuler(e);
      const s = 0.7 + Math.random() * 1.0;
      m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s * (0.8 + Math.random() * 0.6), s));
      inst.setMatrixAt(placed, m);
      const shade = 0.78 + Math.random() * 0.5;
      if (Math.random() < 0.12) {
        // Warm dry-grass accents.
        col.setRGB(0.45 * shade, 0.66 * shade, 0.22 * shade);
      } else {
        col.setRGB(0.33 * shade, 0.64 * shade, 0.24 * shade);
      }
      inst.setColorAt(placed, col);
      placed++;
    }
    inst.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    this.group.add(inst);
  }

  private scatterFlowers(): void {
    const count = 120;
    const geo = new THREE.IcosahedronGeometry(0.14, 0);
    geo.translate(0, 0.22, 0);
    const material = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
    const inst = new THREE.InstancedMesh(geo, material, count);
    this.flowerInst = inst;
    this.baseFlowerCount = count;
    const m = new THREE.Matrix4();
    const col = new THREE.Color();
    const palette = [0xffe066, 0xff8fb3, 0xffffff, 0xb39dff, 0xffab5e];
    const positions: { x: number; z: number }[] = [];
    let placed = 0;
    let attempts = 0;
    while (placed < count && attempts < count * 4) {
      attempts++;
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * ARENA_RADIUS;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 1) continue;
      m.makeTranslation(x, 0, z);
      inst.setMatrixAt(placed, m);
      col.set(palette[Math.floor(Math.random() * palette.length)]);
      inst.setColorAt(placed, col);
      positions.push({ x, z });
      placed++;
    }
    inst.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    this.group.add(inst);
    // Tiny green stems under the heads (one extra instanced draw call).
    if (positions.length) {
      const stemGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.22, 5);
      stemGeo.translate(0, 0.11, 0);
      const stems = new THREE.InstancedMesh(stemGeo, new THREE.MeshLambertMaterial({ color: 0x4e9e3f, flatShading: true }), positions.length);
      positions.forEach((p, i) => stems.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, 0, p.z)));
      stems.instanceMatrix.needsUpdate = true;
      this.group.add(stems);
    }
  }

  /** Quality tier: trim instanced vegetation, thin clouds, shadow map. */
  setQuality(tier: number): void {
    const grassF = [1, 0.85, 0.6, 0.4][Math.min(3, tier)];
    if (this.grassInst) this.grassInst.count = Math.max(1, Math.floor(this.baseGrassCount * grassF));
    if (this.flowerInst) this.flowerInst.count = Math.max(1, Math.floor(this.baseFlowerCount * grassF));
    this.clouds.forEach((c, i) => { c.visible = tier < 2 || i % 2 === 0; });
    if (this.sun) this.sun.castShadow = tier === 0;
  }

  /** Fireflies: one THREE.Points draw call, animated in update(). */
  private spawnFireflies(): void {
    const N = 42;
    this.fireflyPos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * (ARENA_RADIUS - 4);
      this.fireflyData.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, phase: Math.random() * Math.PI * 2 });
      this.fireflyPos[i * 3 + 1] = 0.6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.fireflyPos, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.5, color: 0xffe28a, transparent: true, opacity: 0.2,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    pts.renderOrder = 9;
    this.fireflies = pts;
    this.group.add(pts);
  }

  private tmpColor = new THREE.Color();

  /** Day/night cycle: sun rides the sky, colours follow. */
  private updateDayNight(dt: number): number {
    const DAY_CYCLE_S = 120;
    this.dayT = (this.dayT + dt / DAY_CYCLE_S) % 1;
    const a = this.dayT * Math.PI * 2;
    const sunY = Math.sin(a);
    const daylight = Math.max(0, Math.min(1, (sunY + 0.15) / 0.5)); // 0 night .. 1 day
    if (this.sun) {
      this.sun.position.set(Math.cos(a) * 60, Math.max(25, sunY * 55 + 10), 25);
      this.sun.intensity = 0.5 + daylight * 1.4;
      // Dawn/dusk orange -> day white -> night moon blue.
      this.tmpColor.setHex(0xfff2d8);
      if (sunY < 0.45 && daylight > 0.05) this.tmpColor.lerp(new THREE.Color(0xffb27a), 1 - daylight * 0.5);
      if (daylight <= 0.05) this.tmpColor.setHex(0x9db8ff);
      this.sun.color.copy(this.tmpColor);
    }
    if (this.hemi) {
      this.hemi.intensity = 0.8 + daylight * 0.35;
      this.hemi.color.setHex(0xcfeaff).lerp(new THREE.Color(0x8fa8c8), 1 - daylight);
      this.hemi.groundColor.setHex(0x5e8f4a).lerp(new THREE.Color(0x2a3a22), 1 - daylight);
    }
    if (this.skyUniforms) {
      this.skyUniforms.uTop.value.setHex(0x5db9e6).lerp(new THREE.Color(0x1c2f4d), 1 - daylight);
      this.skyUniforms.uMid.value.setHex(0x9fd7e8).lerp(new THREE.Color(0x2c4460), 1 - daylight);
      this.skyUniforms.uBot.value.setHex(0xd8f2f4).lerp(new THREE.Color(0x24384a), 1 - daylight);
    }
    const scene = this.group.parent as THREE.Scene | null;
    if (scene?.fog) (scene.fog as THREE.Fog).color.setHex(0x9fd7e8).lerp(new THREE.Color(0x1c2a3f), 1 - daylight);
    return daylight;
  }

  update(dt: number): void {
    this.time += dt;
    const daylight = this.updateDayNight(dt);
    // Fireflies drift and glow mostly at dusk/night.
    if (this.fireflies && this.fireflyPos) {
      const mat = this.fireflies.material as THREE.PointsMaterial;
      mat.opacity = 0.08 + (1 - daylight) * 0.75;
      this.fireflyData.forEach((f, i) => {
        this.fireflyPos![i * 3] = f.x + Math.sin(this.time * 0.35 + f.phase) * 1.4;
        this.fireflyPos![i * 3 + 1] = 0.6 + Math.sin(this.time * 0.7 + f.phase * 1.7) * 0.4 + 0.4;
        this.fireflyPos![i * 3 + 2] = f.z + Math.cos(this.time * 0.3 + f.phase) * 1.4;
      });
      (this.fireflies.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    }
    for (const c of this.clouds) {
      c.position.x += dt * 1.2;
      if (c.position.x > 55) c.position.x = -55;
    }
    // Grass wind.
    if (this.grassMat) {
      const u = (this.grassMat as any).userData.windUniforms;
      if (u?.uTime) u.uTime.value = this.time;
    }
    // Pond shimmer + heal halo pulse.
    if (this.water) {
      (this.water.material as THREE.MeshLambertMaterial).emissive.setRGB(
        0.04 + Math.sin(this.time * 1.3) * 0.02,
        0.18 + Math.sin(this.time * 1.7) * 0.03,
        0.24 + Math.sin(this.time * 1.1) * 0.03,
      );
    }
    if (this.waterGlow) {
      (this.waterGlow.material as THREE.MeshBasicMaterial).opacity = 0.28 + Math.sin(this.time * 2.4) * 0.14;
      this.waterGlow.scale.setScalar(1 + Math.sin(this.time * 2.4) * 0.02);
    }
    // Heal sparkles: rise, fade in, fade out, respawn somewhere on the pond.
    for (const hp of this.healPluses) {
      hp.t += dt;
      const k = hp.t / hp.life;
      if (k >= 1) {
        // Respawn at a fresh spot on the water.
        hp.t = 0;
        hp.life = 2.6 + Math.random() * 1.2;
        const a = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * (POND.r - 1);
        hp.x = POND.x + Math.cos(a) * r;
        hp.z = POND.z + Math.sin(a) * r;
        hp.drift = (Math.random() - 0.5) * 0.4;
      }
      const fade = k < 0.2 ? k / 0.2 : k > 0.7 ? (1 - k) / 0.3 : 1;
      (hp.s.material as THREE.SpriteMaterial).opacity = fade * 0.85;
      hp.s.position.set(hp.x + hp.drift * k, 0.4 + k * 2.2, hp.z);
      hp.s.scale.setScalar(0.55 + fade * 0.35);
    }
  }
}

/**
 * Ground texture: soft blotches + speckle so the meadow is not a flat
 * colour. One 512² canvas texture, generated at boot — no file weight.
 */
function makeGroundTexture(): THREE.CanvasTexture {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#77b34d';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 260; i++) {
    const x = Math.random() * S, y = Math.random() * S;
    const r = 14 + Math.random() * 42;
    const warm = Math.random() < 0.35;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, warm ? 'rgba(140,180,80,0.20)' : 'rgba(90,150,60,0.20)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = Math.random() < 0.5 ? 'rgba(60,120,40,0.12)' : 'rgba(170,210,110,0.10)';
    ctx.fillRect(Math.random() * S, Math.random() * S, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
