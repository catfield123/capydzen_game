import * as THREE from 'three';

const VERT = `
  attribute float size;
  attribute float alpha;
  attribute vec3 customColor;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vAlpha = alpha;
    vColor = customColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (240.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.18, d) * vAlpha;
    gl_FragColor = vec4(vColor, a);
  }
`;

interface Particle {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  r: number; g: number; b: number;
  size: number;
  life: number;
  maxLife: number;
  gravity: number;
  drag: number;
}

export interface BurstOpts {
  count?: number;
  color?: THREE.Color | number;
  color2?: THREE.Color | number;
  speed?: number;
  speedVar?: number;
  up?: number;         // upward bias
  size?: number;
  sizeVar?: number;
  life?: number;
  lifeVar?: number;
  gravity?: number;
  drag?: number;
  spread?: number;     // radius of spawn sphere
}

const MAX = 1400;

/**
 * Single GPU point cloud, CPU-simulated. Pooled — zero allocations per burst.
 */
export class ParticleSystem {
  points: THREE.Points;
  private geo: THREE.BufferGeometry;
  private mat: THREE.ShaderMaterial;
  private pool: Particle[] = [];
  private active: Particle[] = [];
  private posArr: Float32Array;
  private colArr: Float32Array;
  private sizeArr: Float32Array;
  private alphaArr: Float32Array;
  private tmpColor = new THREE.Color();
  private tmpColor2 = new THREE.Color();

  constructor(scene: THREE.Scene) {
    this.geo = new THREE.BufferGeometry();
    this.posArr = new Float32Array(MAX * 3);
    this.colArr = new Float32Array(MAX * 3);
    this.sizeArr = new Float32Array(MAX);
    this.alphaArr = new Float32Array(MAX);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.posArr, 3));
    this.geo.setAttribute('customColor', new THREE.BufferAttribute(this.colArr, 3));
    this.geo.setAttribute('size', new THREE.BufferAttribute(this.sizeArr, 1));
    this.geo.setAttribute('alpha', new THREE.BufferAttribute(this.alphaArr, 1));
    this.geo.setDrawRange(0, 0);
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);

    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 10;
    scene.add(this.points);

    for (let i = 0; i < MAX; i++) {
      this.pool.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 1, g: 1, b: 1, size: 1, life: 0, maxLife: 1, gravity: 0, drag: 0 });
    }
  }

  burst(pos: THREE.Vector3, opts: BurstOpts = {}): void {
    const count = opts.count ?? 12;
    const speed = opts.speed ?? 6;
    const speedVar = opts.speedVar ?? speed * 0.5;
    const up = opts.up ?? 2;
    const size = opts.size ?? 0.5;
    const sizeVar = opts.sizeVar ?? size * 0.4;
    const life = opts.life ?? 0.6;
    const lifeVar = opts.lifeVar ?? life * 0.4;
    const gravity = opts.gravity ?? -9;
    const drag = opts.drag ?? 1.5;
    const spread = opts.spread ?? 0.3;
    this.tmpColor.set(opts.color ?? 0xffd76e);
    const hasColor2 = opts.color2 !== undefined;
    if (hasColor2) this.tmpColor2.set(opts.color2 as any);

    for (let i = 0; i < count; i++) {
      if (this.active.length >= MAX) break;
      const p = this.pool.pop()!;
      // Random direction on sphere, biased upward.
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const sx = Math.sin(phi) * Math.cos(theta);
      const sy = Math.abs(Math.cos(phi)) * 0.8 + 0.2;
      const sz = Math.sin(phi) * Math.sin(theta);
      const sp = speed + (Math.random() - 0.5) * 2 * speedVar;
      p.x = pos.x + (Math.random() - 0.5) * spread * 2;
      p.y = Math.max(0.15, pos.y) + (Math.random() - 0.5) * spread;
      p.z = pos.z + (Math.random() - 0.5) * spread * 2;
      p.vx = sx * sp;
      p.vy = sy * sp * 0.7 + up;
      p.vz = sz * sp;
      const c = hasColor2 && Math.random() < 0.5 ? this.tmpColor2 : this.tmpColor;
      p.r = c.r; p.g = c.g; p.b = c.b;
      p.size = Math.max(0.05, size + (Math.random() - 0.5) * 2 * sizeVar);
      p.maxLife = Math.max(0.05, life + (Math.random() - 0.5) * 2 * lifeVar);
      p.life = p.maxLife;
      p.gravity = gravity;
      p.drag = drag;
      this.active.push(p);
    }
  }

  /** Directional cone burst (e.g. juice splash on impact). */
  burstDir(pos: THREE.Vector3, dir: THREE.Vector3, opts: BurstOpts = {}): void {
    const count = opts.count ?? 10;
    const speed = opts.speed ?? 7;
    this.tmpColor.set(opts.color ?? 0xffffff);
    for (let i = 0; i < count; i++) {
      if (this.active.length >= MAX) break;
      const p = this.pool.pop()!;
      const sp = speed * (0.6 + Math.random() * 0.7);
      p.x = pos.x; p.y = Math.max(0.2, pos.y); p.z = pos.z;
      p.vx = dir.x * sp + (Math.random() - 0.5) * 3;
      p.vy = Math.abs(dir.y) * sp * 0.4 + 2 + Math.random() * 2;
      p.vz = dir.z * sp + (Math.random() - 0.5) * 3;
      p.r = this.tmpColor.r; p.g = this.tmpColor.g; p.b = this.tmpColor.b;
      p.size = (opts.size ?? 0.45) * (0.7 + Math.random() * 0.6);
      p.maxLife = (opts.life ?? 0.5) * (0.7 + Math.random() * 0.6);
      p.life = p.maxLife;
      p.gravity = opts.gravity ?? -12;
      p.drag = opts.drag ?? 2;
      this.active.push(p);
    }
  }

  update(dt: number): void {
    if (dt <= 0) return;
    const act = this.active;
    for (let i = act.length - 1; i >= 0; i--) {
      const p = act[i];
      p.life -= dt;
      if (p.life <= 0) {
        act[i] = act[act.length - 1];
        act.pop();
        this.pool.push(p);
        continue;
      }
      p.vy += p.gravity * dt;
      const dragF = Math.max(0, 1 - p.drag * dt);
      p.vx *= dragF; p.vy *= dragF; p.vz *= dragF;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.y < 0.05 && p.vy < 0) { p.y = 0.05; p.vy *= -0.3; p.vx *= 0.7; p.vz *= 0.7; }
    }

    const n = act.length;
    for (let i = 0; i < n; i++) {
      const p = act[i];
      const t = p.life / p.maxLife;
      this.posArr[i * 3] = p.x;
      this.posArr[i * 3 + 1] = p.y;
      this.posArr[i * 3 + 2] = p.z;
      this.colArr[i * 3] = p.r;
      this.colArr[i * 3 + 1] = p.g;
      this.colArr[i * 3 + 2] = p.b;
      this.sizeArr[i] = p.size * (0.5 + 0.5 * t);
      this.alphaArr[i] = Math.min(1, t * 2.2);
    }
    this.geo.setDrawRange(0, n);
    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.customColor as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.size as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.alpha as THREE.BufferAttribute).needsUpdate = true;
  }

  clear(): void {
    while (this.active.length) this.pool.push(this.active.pop()!);
    this.geo.setDrawRange(0, 0);
  }
}
