import * as THREE from 'three';

interface Floater {
  el: HTMLDivElement;
  world: THREE.Vector3;
  age: number;
  ttl: number;
  active: boolean;
  drift: number;
}

const POOL_SIZE = 26;

/**
 * DOM-based floating combat text projected from 3D world space.
 * Crisp text at any DPR, GPU-cheap, easy to style.
 */
export class FloatTextSystem {
  private layer: HTMLElement;
  private pool: Floater[] = [];
  private v = new THREE.Vector3();

  constructor() {
    this.layer = document.getElementById('float-layer') as HTMLElement;
    for (let i = 0; i < POOL_SIZE; i++) {
      const el = document.createElement('div');
      el.className = 'float-text';
      el.style.display = 'none';
      this.layer.appendChild(el);
      this.pool.push({ el, world: new THREE.Vector3(), age: 0, ttl: 1, active: false, drift: 0 });
    }
  }

  spawn(world: THREE.Vector3, text: string, color = '#ffd76e', scale = 1): void {
    let f = this.pool.find((p) => !p.active);
    if (!f) {
      // Recycle oldest.
      f = this.pool.reduce((a, b) => (a.age > b.age ? a : b));
    }
    f.active = true;
    f.age = 0;
    f.ttl = 0.95;
    f.world.copy(world);
    f.world.y += 1.2;
    f.drift = (Math.random() - 0.5) * 30;
    f.el.textContent = text;
    f.el.style.color = color;
    f.el.style.fontSize = `${Math.round(17 * scale)}px`;
    f.el.style.display = 'block';
    f.el.classList.remove('anim');
    // Force reflow so the animation restarts.
    void f.el.offsetWidth;
    f.el.classList.add('anim');
  }

  /** Project & position; CSS animation handles rise/fade. */
  update(camera: THREE.Camera, width: number, height: number, dt: number): void {
    for (const f of this.pool) {
      if (!f.active) continue;
      f.age += dt;
      if (f.age >= f.ttl) {
        f.active = false;
        f.el.style.display = 'none';
        continue;
      }
      this.v.copy(f.world).project(camera);
      if (this.v.z > 1) { f.el.style.display = 'none'; continue; }
      f.el.style.display = 'block';
      const x = (this.v.x * 0.5 + 0.5) * width + f.drift * (f.age / f.ttl);
      const y = (-this.v.y * 0.5 + 0.5) * height;
      f.el.style.left = `${x}px`;
      f.el.style.top = `${y}px`;
    }
  }

  clear(): void {
    for (const f of this.pool) {
      f.active = false;
      f.el.style.display = 'none';
    }
  }
}
