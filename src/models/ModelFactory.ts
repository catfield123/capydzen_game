import * as THREE from 'three';

/**
 * Procedural low-poly model factory. Everything is built from primitives
 * with flat shading — zero external assets, tiny download, CC0 by definition.
 * Geometries are cached & shared; meshes only carry transforms/materials.
 */

// ---------- shared geometry cache ----------
const geoCache = new Map<string, THREE.BufferGeometry>();
function cached<T extends THREE.BufferGeometry>(key: string, make: () => T): T {
  let g = geoCache.get(key);
  if (!g) { g = make(); geoCache.set(key, g); }
  return g as T;
}
const ico = (d = 1) => cached(`ico${d}`, () => new THREE.IcosahedronGeometry(1, d));
const box = () => cached('box', () => new THREE.BoxGeometry(1, 1, 1));
const cyl = (seg = 6) => cached(`cyl${seg}`, () => new THREE.CylinderGeometry(1, 1, 1, seg));
const cone = (seg = 6) => cached(`cone${seg}`, () => new THREE.ConeGeometry(1, 1, seg));
const sphere = () => cached('sphere', () => new THREE.SphereGeometry(1, 10, 8));

function mat(color: number, opts: Partial<THREE.MeshLambertMaterialParameters> = {}): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ color, flatShading: true, ...opts });
}

function part(
  geo: THREE.BufferGeometry, material: THREE.Material,
  sx: number, sy: number, sz: number,
  x = 0, y = 0, z = 0,
): THREE.Mesh {
  const m = new THREE.Mesh(geo, material);
  m.scale.set(sx, sy, sz);
  m.position.set(x, y, z);
  return m;
}

// ---------- blob shadow ----------
let shadowTex: THREE.CanvasTexture | null = null;
function getShadowTexture(): THREE.CanvasTexture {
  if (shadowTex) return shadowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
  g.addColorStop(0, 'rgba(0,0,0,0.34)');
  g.addColorStop(0.7, 'rgba(0,0,0,0.16)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  shadowTex = new THREE.CanvasTexture(c);
  return shadowTex;
}

export function makeBlobShadow(radius: number): THREE.Mesh {
  const m = new THREE.Mesh(
    cached('shadowPlane', () => new THREE.PlaneGeometry(1, 1)),
    new THREE.MeshBasicMaterial({ map: getShadowTexture(), transparent: true, depthWrite: false }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.02;
  m.scale.setScalar(radius * 2);
  m.renderOrder = 1;
  return m;
}

// ---------- palettes ----------
const CAPY = { body: 0x9a6b45, belly: 0xb98a5e, snout: 0x7d5233, ear: 0x6e4527, dark: 0x2b1d12 };
const GOOSE = { body: 0xe8e6df, wing: 0xc9c6bc, neck: 0x8f8d86, beak: 0xf5a623, tail: 0x3a3a38 };
const CROC = { body: 0x4e8f4a, belly: 0x8fbf7a, spike: 0x3a6e39, eye: 0xf2d13e };

export type SkinId = 'classic' | 'orange' | 'towel' | 'crown' | 'rocker';

export interface CapybaraRig {
  group: THREE.Group;
  body: THREE.Mesh;
  headGroup: THREE.Group;
  legs: THREE.Mesh[];
  eyes: THREE.Mesh[];
  accessory: THREE.Group | null;
  shadow: THREE.Mesh;
}

export function createCapybara(skin: SkinId = 'classic'): CapybaraRig {
  const group = new THREE.Group();

  const bodyMat = mat(CAPY.body);
  const body = part(ico(1), bodyMat, 1.05, 0.78, 1.42, 0, 0.85, 0);
  group.add(body);

  // Belly patch (slightly lighter, lower front).
  const belly = part(ico(1), mat(CAPY.belly), 0.85, 0.55, 1.1, 0, 0.62, 0.18);
  group.add(belly);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.28, 1.05);
  const head = part(ico(1), mat(CAPY.body), 0.62, 0.55, 0.6, 0, 0, 0);
  headGroup.add(head);
  const snout = part(box(), mat(CAPY.snout), 0.42, 0.34, 0.4, 0, -0.12, 0.5);
  headGroup.add(snout);
  const nose = part(box(), mat(CAPY.dark), 0.3, 0.12, 0.08, 0, -0.02, 0.72);
  headGroup.add(nose);
  // Ears
  const earGeo = mat(CAPY.ear);
  const earL = part(box(), earGeo, 0.14, 0.2, 0.1, -0.4, 0.42, -0.05);
  const earR = part(box(), earGeo.clone(), 0.14, 0.2, 0.1, 0.4, 0.42, -0.05);
  earL.rotation.z = 0.25; earR.rotation.z = -0.25;
  headGroup.add(earL, earR);
  // Eyes
  const eyeMat = mat(CAPY.dark);
  const eyeL = part(ico(1), eyeMat, 0.075, 0.075, 0.075, -0.3, 0.16, 0.42);
  const eyeR = part(ico(1), eyeMat.clone(), 0.075, 0.075, 0.075, 0.3, 0.16, 0.42);
  headGroup.add(eyeL, eyeR);
  group.add(headGroup);

  // Legs (pivot at top so they swing).
  const legMat = mat(CAPY.body);
  const legs: THREE.Mesh[] = [];
  const legPos: [number, number][] = [[-0.55, 0.75], [0.55, 0.75], [-0.55, -0.75], [0.55, -0.75]];
  for (const [lx, lz] of legPos) {
    const legGeo = box();
    const leg = new THREE.Mesh(legGeo, legMat.clone());
    leg.scale.set(0.24, 0.55, 0.24);
    leg.position.set(lx, 0.42, lz);
    leg.geometry = legGeo;
    // Move pivot to hip: wrap in a pivot group.
    const pivot = new THREE.Group();
    pivot.position.set(lx, 0.62, lz);
    leg.position.set(0, -0.28, 0);
    pivot.add(leg);
    group.add(pivot);
    legs.push(leg);
    (leg as any).pivot = pivot;
  }

  // Tail nub.
  const tail = part(ico(1), mat(CAPY.ear), 0.12, 0.1, 0.1, 0, 1.0, -1.42);
  group.add(tail);

  // ---------- skin accessories ----------
  let accessory: THREE.Group | null = null;
  if (skin === 'orange') {
    accessory = new THREE.Group();
    accessory.add(part(ico(1), mat(0xff921e), 0.34, 0.3, 0.34, 0, 0, 0));
    accessory.add(part(box(), mat(0x4f9e3d), 0.07, 0.14, 0.16, 0.05, 0.3, 0));
    accessory.position.set(0, 1.98, 0.95);
    group.add(accessory);
  } else if (skin === 'crown') {
    accessory = new THREE.Group();
    const goldMat = mat(0xf7c948, { emissive: 0x6b4e00 });
    accessory.add(part(cyl(8), goldMat, 0.3, 0.22, 0.3, 0, 0, 0));
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      accessory.add(part(cone(4), goldMat.clone(), 0.09, 0.24, 0.09, Math.cos(a) * 0.26, 0.2, Math.sin(a) * 0.26));
    }
    accessory.position.set(0, 1.95, 0.95);
    group.add(accessory);
  } else if (skin === 'towel') {
    accessory = new THREE.Group();
    const white = mat(0xf5f2ea);
    const roll = part(cyl(8), white, 0.16, 0.7, 0.16, 0, 0, 0);
    roll.rotation.z = Math.PI / 2;
    accessory.add(roll);
    accessory.add(part(box(), white.clone(), 0.14, 0.3, 0.14, 0.3, -0.12, 0));
    accessory.position.set(0, 1.95, 0.95);
    group.add(accessory);
  } else if (skin === 'rocker') {
    accessory = new THREE.Group();
    const black = mat(0x14161a);
    accessory.add(part(box(), black, 0.78, 0.16, 0.1, 0, 0.14, 0.42));
    accessory.add(part(box(), black.clone(), 0.06, 0.06, 0.5, -0.4, 0.16, 0.18));
    accessory.add(part(box(), black.clone(), 0.06, 0.06, 0.5, 0.4, 0.16, 0.18));
    headGroup.add(accessory);
  }

  const shadow = makeBlobShadow(1.5);
  group.add(shadow);

  return { group, body, headGroup, legs, eyes: [eyeL, eyeR], accessory, shadow };
}

export interface EnemyRig {
  group: THREE.Group;
  anim: { kind: 'goose' | 'mosquito' | 'croc' | 'snapper' | 'wasp' | 'leech' | 'duck' | 'hedgehog'; parts: Record<string, THREE.Object3D> };
  shadow: THREE.Object3D;
}

export function createGoose(): EnemyRig {
  const group = new THREE.Group();
  const body = part(ico(1), mat(GOOSE.body), 0.62, 0.55, 0.85, 0, 0.72, 0);
  group.add(body);
  const wingMatL = mat(GOOSE.wing);
  const wingL = part(ico(1), wingMatL, 0.18, 0.4, 0.6, -0.55, 0.75, -0.05);
  const wingR = part(ico(1), wingMatL.clone(), 0.18, 0.4, 0.6, 0.55, 0.75, -0.05);
  group.add(wingL, wingR);
  const neck = part(cyl(5), mat(GOOSE.neck), 0.14, 0.7, 0.14, 0, 1.15, 0.6);
  neck.rotation.x = 0.5;
  group.add(neck);
  const head = part(ico(1), mat(GOOSE.neck), 0.2, 0.18, 0.24, 0, 1.5, 0.78);
  group.add(head);
  const beak = part(cone(4), mat(GOOSE.beak), 0.09, 0.3, 0.09, 0, 1.46, 1.02);
  beak.rotation.x = Math.PI / 2;
  group.add(beak);
  const tail = part(cone(4), mat(GOOSE.tail), 0.18, 0.4, 0.18, 0, 0.85, -0.85);
  tail.rotation.x = -Math.PI / 2.4;
  group.add(tail);
  // Angry eyes.
  const eyeMat = mat(0xd23b2f, { emissive: 0x550000 });
  group.add(part(ico(0), eyeMat, 0.05, 0.05, 0.05, -0.12, 1.55, 0.92));
  group.add(part(ico(0), eyeMat.clone(), 0.05, 0.05, 0.05, 0.12, 1.55, 0.92));
  const shadow = makeBlobShadow(0.8);
  group.add(shadow);
  return { group, anim: { kind: 'goose', parts: { body, wingL, wingR, neck, head } }, shadow };
}

/** Duck — ranged harasser: mallard-green head, flat orange bill. */
export function createDuck(): EnemyRig {
  const group = new THREE.Group();
  const body = part(ico(1), mat(0xf6e7c9), 0.6, 0.5, 0.8, 0, 0.7, 0);
  group.add(body);
  const wingMat = mat(0xe8d3ab);
  const wingL = part(ico(1), wingMat, 0.16, 0.36, 0.55, -0.52, 0.72, -0.05);
  const wingR = part(ico(1), wingMat.clone(), 0.16, 0.36, 0.55, 0.52, 0.72, -0.05);
  group.add(wingL, wingR);
  const head = part(ico(1), mat(0x7fb069), 0.24, 0.22, 0.26, 0, 1.3, 0.6);
  group.add(head);
  const bill = part(box(), mat(0xffa63e), 0.22, 0.09, 0.3, 0, 1.24, 0.9);
  group.add(bill);
  const tail = part(cone(4), mat(0xe8d3ab), 0.16, 0.35, 0.16, 0, 0.8, -0.78);
  tail.rotation.x = -Math.PI / 2.4;
  group.add(tail);
  const eyeMat = mat(0x2a2a2a);
  group.add(part(ico(0), eyeMat, 0.045, 0.045, 0.045, -0.13, 1.36, 0.76));
  group.add(part(ico(0), eyeMat.clone(), 0.045, 0.045, 0.045, 0.13, 1.36, 0.76));
  const shadow = makeBlobShadow(0.75);
  group.add(shadow);
  return { group, anim: { kind: 'duck', parts: { body, wingL, wingR, head } }, shadow };
}

/** Hedgehog — curls into a spike ball: dash-immune, aura-pop it to open up. */
export function createHedgehog(): EnemyRig {
  const group = new THREE.Group();
  const body = part(ico(1), mat(0x8a6f4d), 0.62, 0.45, 0.75, 0, 0.55, 0);
  group.add(body);
  const spikeMat = mat(0x4d3a26);
  const spikes = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const s = part(cone(4), spikeMat.clone(), 0.09, 0.42, 0.09, Math.cos(a) * 0.42, 0.85, Math.sin(a) * 0.34);
    s.rotation.z = -Math.cos(a) * 0.7;
    s.rotation.x = Math.sin(a) * 0.7;
    spikes.add(s);
  }
  spikes.add(part(cone(4), spikeMat.clone(), 0.1, 0.5, 0.1, 0, 1.0, 0));
  group.add(spikes);
  const head = part(ico(1), mat(0xc9a876), 0.22, 0.18, 0.26, 0, 0.5, 0.72);
  group.add(head);
  group.add(part(ico(0), mat(0x33261a), 0.06, 0.06, 0.06, 0, 0.48, 0.96));
  const shadow = makeBlobShadow(0.8);
  group.add(shadow);
  return { group, anim: { kind: 'hedgehog', parts: { body, head, spikes } }, shadow };
}

/** Quack projectile: a flat orange bill with a water droplet trailing. */
export function createDuckShot(): THREE.Group {
  const g = new THREE.Group();
  g.add(part(box(), mat(0xffa63e), 0.16, 0.08, 0.4, 0, 0, 0.1));
  g.add(part(sphere(), mat(0x9ad7f0, { emissive: 0x1a4a66 }), 0.16, 0.16, 0.16, 0, 0.02, -0.18));
  return g;
}

export function createMosquito(): EnemyRig {
  const group = new THREE.Group();
  const body = part(ico(1), mat(0x3d3a4e), 0.16, 0.14, 0.26, 0, 0, 0);
  group.add(body);
  const wingMat = new THREE.MeshBasicMaterial({ color: 0xcfd8ff, transparent: true, opacity: 0.5, side: THREE.DoubleSide });
  const wingL = part(new THREE.PlaneGeometry(0.4, 0.16), wingMat, 1, 1, 1, -0.18, 0.08, 0);
  const wingR = part(new THREE.PlaneGeometry(0.4, 0.16), wingMat.clone(), 1, 1, 1, 0.18, 0.08, 0);
  group.add(wingL, wingR);
  const proboscis = part(cone(4), mat(0x23202e), 0.03, 0.24, 0.03, 0, -0.02, 0.26);
  proboscis.rotation.x = Math.PI / 2;
  group.add(proboscis);
  return { group, anim: { kind: 'mosquito', parts: { body, wingL, wingR } }, shadow: new THREE.Object3D() };
}

export function createCrocodile(): EnemyRig {
  const group = new THREE.Group();
  const bodyMat = mat(CROC.body);
  const body = part(ico(1), bodyMat, 1.25, 0.75, 2.1, 0, 0.85, 0);
  group.add(body);
  const belly = part(ico(1), mat(CROC.belly), 1.0, 0.5, 1.7, 0, 0.62, 0.1);
  group.add(belly);
  const snout = part(box(), mat(CROC.body), 0.85, 0.5, 1.7, 0, 0.72, 2.2);
  group.add(snout);
  const jaw = part(box(), mat(CROC.belly), 0.8, 0.18, 1.55, 0, 0.48, 2.25);
  group.add(jaw);
  // Eyes on top.
  const eyeMat = mat(CROC.eye, { emissive: 0x4d3d00 });
  const eyeL = part(ico(1), eyeMat, 0.16, 0.18, 0.16, -0.4, 1.35, 1.35);
  const eyeR = part(ico(1), eyeMat.clone(), 0.16, 0.18, 0.16, 0.4, 1.35, 1.35);
  group.add(eyeL, eyeR);
  // Back spikes.
  const spikeMat = mat(CROC.spike);
  for (let i = 0; i < 5; i++) {
    const z = 1.0 - i * 0.75;
    group.add(part(cone(4), spikeMat.clone(), 0.16, 0.34, 0.16, 0, 1.5 - i * 0.06, z));
  }
  // Tail segments.
  const tail1 = part(box(), mat(CROC.body), 0.7, 0.5, 1.1, 0, 0.7, -2.4);
  const tail2 = part(box(), mat(CROC.body), 0.45, 0.35, 1.0, 0, 0.6, -3.3);
  const tail3 = part(cone(4), mat(CROC.body), 0.5, 1.0, 0.3, 0, 0.55, -4.1);
  tail3.rotation.x = -Math.PI / 2;
  group.add(tail1, tail2, tail3);
  // Legs.
  const legMat = mat(CROC.body);
  const legs: THREE.Mesh[] = [];
  for (const [lx, lz] of [[-1.0, 0.9], [1.0, 0.9], [-1.0, -0.9], [1.0, -0.9]] as [number, number][]) {
    const pivot = new THREE.Group();
    pivot.position.set(lx, 0.6, lz);
    const leg = part(box(), legMat.clone(), 0.3, 0.6, 0.3, 0, -0.3, 0);
    pivot.add(leg);
    group.add(pivot);
    legs.push(leg);
    (leg as any).pivot = pivot;
  }
  const shadow = makeBlobShadow(2.6);
  group.add(shadow);
  return {
    group,
    anim: { kind: 'croc', parts: { body, snout, jaw, tail1, tail2, tail3, eyeL, eyeR } },
    shadow,
  };
}

// ---------- new enemy types ----------

const SNAP = { shell: 0x6b8f3a, shellDark: 0x4d6b28, skin: 0x9aa85a, eye: 0xf2d13e };
const WASP = { body: 0xf5c518, stripe: 0x241f14, wing: 0xd8ecff, sting: 0x2b2410 };
const LEECH = { body: 0x7a3d6e, belly: 0xb56aa5, eye: 0xffe066 };

/** Armoured turtle that rams in straight bursts; reflects damage from the front. */
export function createSnapper(): EnemyRig {
  const group = new THREE.Group();
  const shell = part(ico(1), mat(SNAP.shell, { flatShading: true }), 1.0, 0.7, 1.15, 0, 0.7, 0);
  group.add(shell);
  // Shell rim plates for an armoured silhouette.
  const plateMat = mat(SNAP.shellDark);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    group.add(part(ico(0), plateMat.clone(), 0.28, 0.22, 0.28, Math.cos(a) * 0.7, 0.72, Math.sin(a) * 0.8));
  }
  // Head pokes forward (the ramming end).
  const head = part(ico(1), mat(SNAP.skin), 0.4, 0.36, 0.5, 0, 0.6, 1.1);
  group.add(head);
  const eyeMat = mat(SNAP.eye, { emissive: 0x4d3d00 });
  group.add(part(ico(0), eyeMat, 0.08, 0.08, 0.08, -0.18, 0.72, 1.3));
  group.add(part(ico(0), eyeMat.clone(), 0.08, 0.08, 0.08, 0.18, 0.72, 1.3));
  // Stubby legs.
  const legMat = mat(SNAP.skin);
  for (const [lx, lz] of [[-0.7, 0.5], [0.7, 0.5], [-0.7, -0.5], [0.7, -0.5]] as [number, number][]) {
    const pivot = new THREE.Group();
    pivot.position.set(lx, 0.4, lz);
    pivot.add(part(box(), legMat.clone(), 0.26, 0.4, 0.26, 0, -0.2, 0));
    group.add(pivot);
  }
  const shadow = makeBlobShadow(1.3);
  group.add(shadow);
  return { group, anim: { kind: 'snapper', parts: { shell, head } }, shadow };
}

/** Fast flying kamikaze wasp that dives and explodes on contact. */
export function createWasp(): EnemyRig {
  const group = new THREE.Group();
  const body = part(ico(1), mat(WASP.body, { emissive: 0x3a2e00 }), 0.26, 0.24, 0.5, 0, 0, 0);
  group.add(body);
  // Black stripes.
  const stripeMat = mat(WASP.stripe);
  for (let i = 0; i < 2; i++) {
    group.add(part(box(), stripeMat.clone(), 0.34, 0.26, 0.08, 0, 0, -0.05 - i * 0.22));
  }
  const wingMat = new THREE.MeshBasicMaterial({ color: WASP.wing, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });
  const wingL = part(new THREE.PlaneGeometry(0.5, 0.24), wingMat, 1, 1, 1, -0.24, 0.14, 0);
  const wingR = part(new THREE.PlaneGeometry(0.5, 0.24), wingMat.clone(), 1, 1, 1, 0.24, 0.14, 0);
  group.add(wingL, wingR);
  // Sting.
  const sting = part(cone(4), mat(WASP.sting), 0.07, 0.28, 0.07, 0, -0.02, 0.4);
  sting.rotation.x = Math.PI / 2;
  group.add(sting);
  // Angry eyes.
  const eyeMat = mat(0xd23b2f, { emissive: 0x550000 });
  group.add(part(ico(0), eyeMat, 0.06, 0.06, 0.06, -0.1, 0.08, 0.32));
  group.add(part(ico(0), eyeMat.clone(), 0.06, 0.06, 0.06, 0.1, 0.08, 0.32));
  return { group, anim: { kind: 'wasp', parts: { body, wingL, wingR } }, shadow: new THREE.Object3D() };
}

/** Leech that splits into smaller copies on death and drains HP on contact. */
export function createLeech(): EnemyRig {
  const group = new THREE.Group();
  const body = part(ico(1), mat(LEECH.body, { emissive: 0x2a0f24 }), 0.5, 0.4, 0.62, 0, 0.45, 0);
  group.add(body);
  const belly = part(ico(1), mat(LEECH.belly), 0.38, 0.26, 0.44, 0, 0.28, 0.08);
  group.add(belly);
  // Tentacle snout.
  const snout = part(cone(5), mat(LEECH.body), 0.16, 0.4, 0.16, 0, 0.42, 0.5);
  snout.rotation.x = Math.PI / 2.2;
  group.add(snout);
  const eyeMat = mat(LEECH.eye, { emissive: 0x6b5a00 });
  group.add(part(ico(0), eyeMat, 0.09, 0.09, 0.09, -0.2, 0.62, 0.32));
  group.add(part(ico(0), eyeMat.clone(), 0.09, 0.09, 0.09, 0.2, 0.62, 0.32));
  const shadow = makeBlobShadow(0.8);
  group.add(shadow);
  return { group, anim: { kind: 'leech', parts: { body, belly } }, shadow };
}

// ---------- pickups & nature ----------

/** Inverted-hull outline so pickups pop against the grass. */
function addOutline(mesh: THREE.Mesh, scale = 1.16, color = 0x1a1206): THREE.Mesh {
  const outline = new THREE.Mesh(mesh.geometry, new THREE.MeshBasicMaterial({
    color, side: THREE.BackSide, transparent: true, opacity: 0.9, depthWrite: false,
  }));
  outline.scale.setScalar(scale);
  outline.renderOrder = -1;
  mesh.add(outline);
  return outline;
}

export function createOrangeFruit(): THREE.Group {
  const g = new THREE.Group();
  const fruit = part(ico(1), mat(0xff921e, { emissive: 0x5a2a00 }), 0.5, 0.45, 0.5, 0, 0, 0);
  addOutline(fruit, 1.18);
  g.add(fruit);
  g.add(part(box(), mat(0x4f9e3d), 0.09, 0.16, 0.2, 0.06, 0.44, 0));
  return g;
}

export function createWatermelon(): THREE.Group {
  const g = new THREE.Group();
  const melon = part(sphere(), mat(0x2f8f3e, { emissive: 0x0d3313 }), 0.72, 0.64, 0.72, 0, 0, 0);
  addOutline(melon, 1.14, 0x062009);
  g.add(melon);
  const stripeMat = mat(0x1f6e2d);
  for (let i = 0; i < 3; i++) {
    const s = part(new THREE.TorusGeometry(0.68, 0.05, 5, 14), stripeMat.clone(), 1, 1, 1, 0, 0, 0);
    s.rotation.y = (i / 3) * Math.PI;
    g.add(s);
  }
  return g;
}

export function createXpOrb(): THREE.Group {
  const g = new THREE.Group();
  const orb = part(ico(0), mat(0xb8ff5e, { emissive: 0x7ec93a }), 0.3, 0.3, 0.3, 0, 0, 0);
  addOutline(orb, 1.3, 0x14300a);
  g.add(orb);
  return g;
}

export function createTree(scale = 1): THREE.Group {
  const g = new THREE.Group();
  // Sun is at (+x,+z): fake shadows fall to (-x,-z).
  const shadow = makeBlobShadow(1.6);
  shadow.position.set(-0.5, 0.02, -0.35);
  g.add(shadow);
  g.add(part(cyl(5), mat(0x7a5230), 0.28, 1.7, 0.28, 0, 0.85, 0));
  const greens = [0x4e9e3f, 0x5fb04a, 0x468f3a];
  const foliage = part(ico(1), mat(greens[Math.floor(Math.random() * greens.length)]), 1.5, 1.3, 1.5, 0, 2.3, 0);
  g.add(foliage);
  g.add(part(ico(0), mat(greens[Math.floor(Math.random() * greens.length)]), 0.9, 0.8, 0.9, 0.7, 1.8, 0.3));
  g.add(part(ico(0), mat(greens[Math.floor(Math.random() * greens.length)]), 0.8, 0.7, 0.8, -0.6, 2.0, -0.4));
  g.scale.setScalar(scale);
  return g;
}

export function createRock(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const shadow = makeBlobShadow(1.2);
  shadow.position.set(-0.4, 0.02, -0.3);
  g.add(shadow);
  const r = part(ico(0), mat(0x8d9294), 1, 0.7, 0.9, 0, 0.35, 0);
  r.rotation.set(Math.random(), Math.random() * Math.PI, Math.random() * 0.4);
  g.add(r);
  g.add(part(ico(0), mat(0x767c80), 0.5, 0.4, 0.5, 0.6, 0.25, 0.3));
  g.scale.setScalar(scale);
  return g;
}

export function createCattail(): THREE.Group {
  const g = new THREE.Group();
  const shadow = makeBlobShadow(0.45);
  shadow.position.set(-0.2, 0.02, -0.15);
  g.add(shadow);
  g.add(part(cyl(4), mat(0x5e8f3f), 0.035, 1.5, 0.035, 0, 0.75, 0));
  g.add(part(cyl(5), mat(0x6e4a26), 0.09, 0.4, 0.09, 0, 1.55, 0));
  return g;
}

export function createCloud(): THREE.Group {
  const g = new THREE.Group();
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true, transparent: true, opacity: 0.35, depthWrite: false });
  g.add(part(ico(0), m, 2.4, 1.1, 1.6, 0, 0, 0));
  g.add(part(ico(0), m.clone(), 1.5, 0.9, 1.2, 1.8, -0.15, 0.3));
  g.add(part(ico(0), m.clone(), 1.2, 0.8, 1.0, -1.7, -0.1, -0.2));
  return g;
}

/** Aura pulse ring (expands & fades). */
export function createPulseRing(): THREE.Mesh {
  const geo = cached('ring', () => new THREE.RingGeometry(0.92, 1, 40));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
    color: 0x9dffc8, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false,
    blending: THREE.AdditiveBlending,
  }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.1;
  m.renderOrder = 5;
  return m;
}

// ---------- overhead HP bars (billboard sprites) ----------

const barTexCache = new Map<string, THREE.CanvasTexture>();
function getBarTexture(kind: 'capy' | 'enemy' | 'boss'): THREE.CanvasTexture {
  let tex = barTexCache.get(kind);
  if (tex) return tex;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 20;
  const ctx = c.getContext('2d')!;
  const r = 7;
  ctx.beginPath();
  ctx.roundRect(2.5, 2.5, 123, 15, r);
  ctx.fillStyle = 'rgba(8,12,9,0.78)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = kind === 'boss' ? 'rgba(255,210,90,0.95)' : 'rgba(255,255,255,0.85)';
  ctx.stroke();
  tex = new THREE.CanvasTexture(c);
  barTexCache.set(kind, tex);
  return tex;
}

const barFillTexCache = new Map<string, THREE.CanvasTexture>();
function getBarFillTexture(color: string): THREE.CanvasTexture {
  let tex = barFillTexCache.get(color);
  if (tex) return tex;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 20;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 20);
  grad.addColorStop(0, color);
  grad.addColorStop(1, color);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(0, 0, 128, 20, 7);
  ctx.fill();
  tex = new THREE.CanvasTexture(c);
  barFillTexCache.set(color, tex);
  return tex;
}

export interface BarRig {
  group: THREE.Group;
  fill: THREE.Sprite;
  /** 0..1 */
  set(frac: number): void;
  hide(): void;
}

/**
 * Screen-aligned HP bar that floats above an entity. Built from two sprites
 * so it always faces the camera and stays readable at any angle.
 */
export function createHpBar(
  width: number, height: number, yOffset: number,
  kind: 'capy' | 'enemy' | 'boss' = 'enemy',
): BarRig {
  const group = new THREE.Group();
  group.position.y = yOffset;
  group.renderOrder = 20;

  const bg = new THREE.Sprite(new THREE.SpriteMaterial({
    map: getBarTexture(kind), depthTest: false, depthWrite: false, transparent: true,
  }));
  bg.scale.set(width, height, 1);
  bg.renderOrder = 998;
  group.add(bg);

  const fillColor = kind === 'capy' ? '#5ee06e' : kind === 'boss' ? '#ffd25a' : '#ff6b5e';
  const fill = new THREE.Sprite(new THREE.SpriteMaterial({
    map: getBarFillTexture(fillColor), depthTest: false, depthWrite: false, transparent: true,
  }));
  // Inner track size in world units (inset proportionally so small bars work).
  const inset = width * 0.06;
  const trackW = Math.max(0.05, width - inset * 2);
  const trackH = Math.max(0.05, height * 0.7);
  // Anchor the fill at its LEFT edge so it drains toward the left like a bar.
  // IMPORTANT: keep z at 0 — a positive local z pushes the sprite toward/behind
  // the camera (camera near-plane is 0.1) and it gets clipped away entirely.
  fill.center.set(0, 0.5);
  fill.position.set(-trackW / 2, 0, 0);
  fill.scale.set(trackW, trackH, 1);
  fill.renderOrder = 999;
  group.add(fill);

  return {
    group,
    fill,
    set(frac: number): void {
      const f = Math.max(0, Math.min(1, frac));
      fill.scale.x = Math.max(0.0001, trackW * f);
      group.visible = f > 0.0001;
    },
    hide(): void { group.visible = false; },
  };
}

// ---------- tower bolt (hostile projectile) ----------

export function createTowerBolt(): THREE.Group {
  const g = new THREE.Group();
  const core = part(ico(0), mat(0xff5a7a, { emissive: 0x8a1030 }), 0.2, 0.2, 0.2, 0, 0, 0);
  g.add(core);
  const halo = new THREE.Mesh(
    cached('towerRing', () => new THREE.TorusGeometry(0.62, 0.05, 5, 18)),
    new THREE.MeshBasicMaterial({ color: 0xff8aa0, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  halo.scale.setScalar(0.42);
  g.add(halo);
  return g;
}

// ---------- goose projectile (feather dart) ----------

export function createFeatherProjectile(): THREE.Group {
  const g = new THREE.Group();
  const tip = part(cone(4), mat(0xf5f2e6, { emissive: 0x3a3527 }), 0.1, 0.42, 0.1, 0, 0, 0.18);
  tip.rotation.x = Math.PI / 2;
  g.add(tip);
  const shaft = part(cyl(4), mat(0xcfc9b0), 0.035, 0.5, 0.035, 0, 0, -0.12);
  shaft.rotation.x = Math.PI / 2;
  g.add(shaft);
  const fletch = part(box(), mat(0xe8e2cc), 0.16, 0.02, 0.14, 0, 0, -0.34);
  g.add(fletch);
  return g;
}

// ---------- zen tower (destructible stationary totem) ----------

export interface TowerRig {
  group: THREE.Group;
  crystal: THREE.Mesh;
  ring: THREE.Mesh;
}

export function createZenTower(): TowerRig {
  const g = new THREE.Group();
  const stone = mat(0x5a5560, { flatShading: true });
  // Stepped base.
  g.add(part(cyl(6), mat(0x4a4550), 0.95, 0.3, 0.95, 0, 0.15, 0));
  g.add(part(cyl(6), stone.clone(), 0.7, 0.5, 0.7, 0, 0.5, 0));
  // Shaft.
  g.add(part(cyl(6), stone.clone(), 0.42, 1.5, 0.42, 0, 1.4, 0));
  // Capital.
  g.add(part(cyl(6), stone.clone(), 0.72, 0.28, 0.72, 0, 2.25, 0));
  // Floating corrupted crystal (hostile red-purple).
  const crystal = part(ico(0), mat(0xc84a6e, { emissive: 0x6e1030 }), 0.42, 0.6, 0.42, 0, 3.0, 0);
  g.add(crystal);
  // Ominous halo ring around the crystal.
  const ringGeo = cached('towerRing', () => new THREE.TorusGeometry(0.62, 0.05, 5, 18));
  const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
    color: 0xff5a7a, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  ring.position.y = 3.0;
  ring.rotation.x = Math.PI / 2.4;
  g.add(ring);
  const shadow = makeBlobShadow(1.1);
  g.add(shadow);
  return { group: g, crystal, ring };
}

// ---------- pond koi (heal buff) ----------

/** Green "+" canvas texture used for the pond heal sparkles. */
let healPlusTex: THREE.CanvasTexture | null = null;
export function getHealPlusTexture(): THREE.CanvasTexture {
  if (healPlusTex) return healPlusTex;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 64, 64);
  ctx.fillStyle = '#8affd8';
  ctx.shadowColor = '#8affd8';
  ctx.shadowBlur = 10;
  // Chunky plus sign.
  ctx.fillRect(26, 10, 12, 44);
  ctx.fillRect(10, 26, 44, 12);
  healPlusTex = new THREE.CanvasTexture(c);
  return healPlusTex;
}

/** A floating heal "+" sprite that rises and fades over the pond. */
export function createHealPlus(): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({
    map: getHealPlusTexture(), transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, opacity: 0,
  }));
  s.scale.setScalar(0.7);
  return s;
}

export function createKoi(): THREE.Group {
  const g = new THREE.Group();
  const body = part(ico(1), mat(0xff9d4a, { emissive: 0x4a2400 }), 0.22, 0.16, 0.42, 0, 0, 0);
  g.add(body);
  const tail = part(cone(4), mat(0xffc37a), 0.16, 0.3, 0.1, 0, 0, -0.42);
  tail.rotation.x = -Math.PI / 2;
  g.add(tail);
  const fin = part(box(), mat(0xffe0b0), 0.3, 0.03, 0.14, 0, 0.1, 0.05);
  g.add(fin);
  // Soft glow halo so it reads as a buff.
  const halo = new THREE.Mesh(
    cached('disc', () => new THREE.CircleGeometry(1, 24)),
    new THREE.MeshBasicMaterial({ color: 0x8affd8, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = -0.1;
  halo.scale.setScalar(0.8);
  g.add(halo);
  return g;
}

// ---------- grass wind shader ----------

/** Patches a Lambert material so instanced grass sways in the wind. */
export function makeGrassWindMaterial(): THREE.MeshLambertMaterial {
  const material = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
  const uniforms = { uTime: { value: 0 } };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float uTime;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
          // Per-blade hashed phase: a linear phase made blades lean in
          // regular wavefronts, which read as a checkerboard on the ground.
          float hash = fract(sin(dot(iOrigin.xz, vec2(12.9898, 78.233))) * 43758.5453);
          float swayPhase = uTime * 1.7 + hash * 6.2831;
          float bendAmt = smoothstep(0.0, 0.55, position.y);
          transformed.x += sin(swayPhase) * 0.12 * bendAmt;
          transformed.z += cos(swayPhase * 0.83) * 0.08 * bendAmt;
        #endif`);
  };
  (material as any).userData.windUniforms = uniforms;
  return material;
}

/** Soft idle aura indicator on the ground. */
export function createAuraDisc(): THREE.Mesh {
  const geo = cached('disc', () => new THREE.CircleGeometry(1, 36));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
    color: 0x7ee0a0, transparent: true, opacity: 0.07, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.06;
  m.renderOrder = 4;
  return m;
}
