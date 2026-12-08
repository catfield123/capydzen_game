import * as THREE from 'three';

/**
 * Follow camera with trauma-based shake, FOV kicks and smooth look-ahead.
 */
export class CameraRig {
  camera: THREE.PerspectiveCamera;
  private target = new THREE.Vector3();
  private velocity = new THREE.Vector3();
  private baseOffset = new THREE.Vector3(0, 26, 17);
  private trauma = 0;
  private traumaShakeEnabled = true;
  private fovKick = 0;
  private baseFov: number;
  private time = 0;
  private lookAhead = new THREE.Vector3();
  /** <1 = closer to the action. Phones get a tighter view so things read bigger. */
  private zoom = 1;

  constructor(aspect: number, fov = 50) {
    this.camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 300);
    this.baseFov = fov;
    this.camera.position.copy(this.baseOffset);
    this.camera.lookAt(0, 0, 0);
  }

  setShakeEnabled(v: boolean): void { this.traumaShakeEnabled = v; }

  setZoom(z: number): void { this.zoom = Math.max(0.5, Math.min(1, z)); }

  /** Follow a world position, with velocity-based look-ahead. */
  follow(pos: THREE.Vector3, vel: THREE.Vector3, dt: number, snap = false, arenaRadius?: number): void {
    this.target.copy(pos);
    this.velocity.lerp(vel, 1 - Math.pow(0.001, dt));

    // Zoom the camera out as the arena grows so the fight stays readable,
    // then scale by the device zoom factor (phones see a tighter, bigger view).
    const k = arenaRadius !== undefined ? Math.max(0, Math.min(1, (arenaRadius - 44) / 14)) : 0;
    this.baseOffset.set(0, (26 + k * 7) * this.zoom, (17 + k * 4.5) * this.zoom);

    // Look-ahead: camera leans slightly in the movement direction.
    const la = Math.min(this.velocity.length() * 0.28, 3.2);
    if (this.velocity.lengthSq() > 0.01) {
      this.lookAhead.lerp(this.velocity.clone().normalize().multiplyScalar(la), 1 - Math.pow(0.02, dt));
    } else {
      this.lookAhead.lerp(new THREE.Vector3(), 1 - Math.pow(0.05, dt));
    }

    const desired = this.target.clone().add(this.baseOffset).add(this.lookAhead);
    if (snap) {
      this.camera.position.copy(desired);
    } else {
      this.camera.position.lerp(desired, 1 - Math.pow(0.0001, dt));
    }

    this.time += dt;
    const look = this.target.clone().add(this.lookAhead.clone().multiplyScalar(0.5));
    look.y = 0;
    this.camera.lookAt(look);

    this.applyShake(dt);
    this.applyFov(dt);
  }

  addTrauma(amount: number): void {
    if (!this.traumaShakeEnabled) return;
    this.trauma = Math.min(1, this.trauma + amount);
  }

  addFovKick(amount: number): void {
    this.fovKick = Math.min(14, this.fovKick + amount);
  }

  private applyShake(dt: number): void {
    this.trauma = Math.max(0, this.trauma - dt * 1.9);
    const s = this.trauma * this.trauma;
    if (s <= 0.0001) return;
    const t = this.time * 34;
    const nx = Math.sin(t * 1.1) + Math.sin(t * 2.3 + 5) * 0.5;
    const ny = Math.sin(t * 1.7 + 2) + Math.sin(t * 3.1) * 0.5;
    const nrot = Math.sin(t * 0.9 + 1) + Math.sin(t * 2.7 + 3) * 0.5;
    this.camera.position.x += nx * 0.22 * s;
    this.camera.position.y += ny * 0.16 * s;
    this.camera.rotation.z += nrot * 0.012 * s;
  }

  private applyFov(dt: number): void {
    this.fovKick = Math.max(0, this.fovKick - dt * 26);
    const fov = this.baseFov + this.fovKick;
    if (Math.abs(this.camera.fov - fov) > 0.01) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
  }

  /** Slow cinematic orbit for the main menu. */
  menuOrbit(center: THREE.Vector3, dt: number): void {
    this.time += dt;
    const a = this.time * 0.12;
    const r = 24;
    this.camera.position.set(
      center.x + Math.sin(a) * r,
      15 + Math.sin(this.time * 0.3) * 1.5,
      center.z + Math.cos(a) * r,
    );
    this.camera.lookAt(center.x, 2, center.z);
    if (Math.abs(this.camera.fov - 55) > 0.01) {
      this.camera.fov = 55;
      this.camera.updateProjectionMatrix();
    }
  }

  resize(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }
}
