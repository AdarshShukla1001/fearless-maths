import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const C = {
  ink: "#1C2B4F", blue: "#3A6BE0", sky: "#8FB8F5", white: "#F7FAFF", gold: "#FFC02E", leaf: "#2FAE72", mint: "#2CC6A0",
  red: "#EF5B4C", teal: "#1FA3B0", ice: "#8CCBF7", lilac: "#A898EA", orange: "#FF9A3D", slate: "#6A83B8",
};

export type Target = { p?: [number, number, number]; s?: number; rx?: number; ry?: number; rz?: number; color?: string };
export type SolidMesh = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;

/** A scene the canvas can run. `drag` is only used by the hero. */
export type Built = {
  root: THREE.Group;
  apply: (state: number, snap: boolean) => void;
  tick: (t: number, dt: number, snap: boolean) => void;
  look?: (x: number, y: number) => void;
  poke?: (ray: THREE.Raycaster) => boolean;
  /** A short reaction to a right or wrong answer. */
  react?: (ok: boolean) => void;
  drag?: { hit: (ray: THREE.Raycaster) => boolean; move: (ray: THREE.Raycaster) => void; end: (moved: boolean) => boolean; armed: () => boolean };
  dispose: () => void;
};

type Spring = { target: Target; wait: number; v: Record<string, number> };

/** Builds toy-like meshes and springs them towards their targets. One kit per scene. */
export class Kit {
  root = new THREE.Group();
  private springs = new Map<THREE.Object3D, Spring>();
  private tint = new THREE.Color();
  private font: string;
  constructor(font: string) { this.font = font; }

  mesh(g: THREE.BufferGeometry, color: string, pos: [number, number, number], parent: THREE.Object3D = this.root, rough = 0.42): SolidMesh {
    const m: SolidMesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 }));
    m.position.set(...pos); m.castShadow = true; m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  box(size: [number, number, number], color: string, pos: [number, number, number], parent?: THREE.Object3D, r = 0.14) {
    const radius = Math.min(r, size[0] / 2.1, size[1] / 2.1, size[2] / 2.1);
    return this.mesh(new RoundedBoxGeometry(size[0], size[1], size[2], 4, radius), color, pos, parent);
  }

  text(parent: THREE.Object3D, str: string, w: number, h: number, pos: [number, number, number], o: { color?: string; size?: number; top?: boolean } = {}) {
    const S = 160, cv = document.createElement("canvas");
    cv.width = Math.round(w * S); cv.height = Math.round(h * S);
    const c = cv.getContext("2d")!;
    c.fillStyle = o.color ?? "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
    const lines = str.split("\n");
    let fs = Math.min((o.size ?? 0.42) * S, (cv.height * 0.86) / lines.length);
    c.font = `700 ${fs}px ${this.font}`;
    const widest = Math.max(...lines.map((l) => c.measureText(l).width));
    if (widest > cv.width * 0.94) { fs *= (cv.width * 0.94) / widest; c.font = `700 ${fs}px ${this.font}`; }
    lines.forEach((l, i) => c.fillText(l, cv.width / 2, cv.height / 2 + (i - (lines.length - 1) / 2) * fs * 1.05 + fs * 0.06));
    const map = new THREE.CanvasTexture(cv);
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    plane.position.set(...pos); plane.renderOrder = 2;
    if (o.top) plane.rotation.x = -Math.PI / 2;
    parent.add(plane);
    return plane;
  }

  go(o: THREE.Object3D, target: Target, wait = 0) {
    const s = this.springs.get(o);
    if (s) { s.target = { ...s.target, ...target }; s.wait = wait; } else this.springs.set(o, { target: { ...target }, wait, v: {} });
  }
  stop(o: THREE.Object3D) { this.springs.delete(o); }

  step(dt: number, snap: boolean) {
    const h = Math.min(dt, 0.033);
    for (const [o, s] of this.springs) {
      if (!snap && s.wait > 0) { s.wait -= h; continue; }
      const move = (key: string, from: number, to: number) => {
        if (snap) { s.v[key] = 0; return to; }
        const v = (s.v[key] ?? 0) + ((to - from) * 95 - (s.v[key] ?? 0) * 13) * h;
        s.v[key] = v;
        return from + v * h;
      };
      const t = s.target;
      if (t.p) o.position.set(move("x", o.position.x, t.p[0]), move("y", o.position.y, t.p[1]), move("z", o.position.z, t.p[2]));
      if (t.s != null) o.scale.setScalar(Math.max(0.001, move("s", o.scale.x, t.s)));
      if (t.rx != null) o.rotation.x = move("rx", o.rotation.x, t.rx);
      if (t.ry != null) o.rotation.y = move("ry", o.rotation.y, t.ry);
      if (t.rz != null) o.rotation.z = move("rz", o.rotation.z, t.rz);
      if (t.color) (o as SolidMesh).material.color.lerp(this.tint.set(t.color), snap ? 1 : 1 - Math.exp(-h * 6));
    }
  }

  dispose() {
    this.root.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      (o as THREE.InstancedMesh).isInstancedMesh && (o as THREE.InstancedMesh).dispose();
      const mat = m.material as THREE.MeshBasicMaterial | undefined;
      if (mat) { mat.map?.dispose(); mat.dispose(); }
    });
  }
}
