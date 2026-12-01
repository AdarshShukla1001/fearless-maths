import * as THREE from "three";
import { C, Kit, type SolidMesh } from "./kit";
import type { Mood } from "./moods";

type Face = { color: string; brow: number; browY: number; lid: number; mouth: "smile" | "open" | "frown" | "wobble"; arms: [number, number]; turn: number; tilt: number; look: [number, number] | null };

const faces: Record<Mood, Face> = {
  grumpy: { color: C.red, brow: -0.5, browY: -0.1, lid: 0.82, mouth: "frown", arms: [0.5, 0.5], turn: 0, tilt: 0, look: null },
  happy: { color: C.mint, brow: 0.02, browY: 0.12, lid: 1, mouth: "open", arms: [2.35, 2.35], turn: 0, tilt: 0, look: null },
  freezer: { color: C.ice, brow: 0.32, browY: 0.16, lid: 1.12, mouth: "wobble", arms: [0.25, 0.25], turn: 0, tilt: 0, look: [0, 0] },
  avoider: { color: C.lilac, brow: 0.1, browY: -0.02, lid: 0.72, mouth: "wobble", arms: [0.3, 0.3], turn: -0.62, tilt: 0.1, look: [0.9, 0.1] },
  rusher: { color: C.orange, brow: -0.2, browY: 0.1, lid: 1.08, mouth: "open", arms: [1.5, 0.9], turn: 0.35, tilt: -0.06, look: [0.5, 0] },
  sad: { color: C.slate, brow: 0.48, browY: -0.02, lid: 0.8, mouth: "frown", arms: [0.12, 0.12], turn: 0, tilt: 0.16, look: [0, -0.8] },
  curious: { color: C.gold, brow: 0.16, browY: 0.14, lid: 1.06, mouth: "smile", arms: [0.7, 1.2], turn: 0, tilt: -0.1, look: null },
};

/** Small fixed-seed random, so the fur is the same on every visit. */
function rng(seed: number) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

/** The gap monster. About 2.3 units tall, standing on y = 0. */
export class Gappu {
  root = new THREE.Group();
  mood: Mood = "grumpy";
  waving = false;
  private rig = new THREE.Group();
  private skin: THREE.MeshStandardMaterial[] = [];
  private eyes: { group: THREE.Group; pupil: THREE.Group }[] = [];
  private brows: THREE.Object3D[] = [];
  private mouths: Record<string, THREE.Object3D> = {};
  private arms: THREE.Group[] = [];
  private stalks: THREE.Group[] = [];
  private core: SolidMesh;
  private aim = new THREE.Vector2();
  private eye = new THREE.Vector2();
  private tint = new THREE.Color();
  private hop: { from: THREE.Vector3; to: THREE.Vector3; h: number; d: number; t: number; then?: () => void } | null = null;
  private squash = 0;
  private squashV = 0;
  private spin = 0;
  private cur = { brow: -0.5, browY: 0, lid: 1, a0: 0.5, a1: 0.5, turn: 0, tilt: 0 };

  constructor(k: Kit, hairs = 1500) {
    this.root.add(this.rig);
    const skin = (m: SolidMesh) => { this.skin.push(m.material); m.material.roughness = 0.9; return m; };
    const CY = 1.12, RX = 1, RY = 1.02, RZ = 0.94;

    this.core = skin(k.mesh(new THREE.SphereGeometry(0.97, 40, 28), C.red, [0, CY, 0], this.rig));
    this.core.scale.set(RX, RY, RZ);

    // Fur: short cones pointing outwards and slightly down, thinned around the face.
    const cone = new THREE.ConeGeometry(0.062, 0.34, 5, 1, true);
    cone.translate(0, 0.14, 0);
    const furMat = new THREE.MeshStandardMaterial({ color: C.red, roughness: 1, side: THREE.DoubleSide });
    this.skin.push(furMat);
    const spots: { p: THREE.Vector3; n: THREE.Vector3; len: number; shade: number }[] = [];
    const r = rng(7);
    for (let i = 0; i < hairs; i++) {
      const y = 1 - (2 * (i + 0.5)) / hairs, a = i * 2.399963, q = Math.sqrt(1 - y * y);
      const n = new THREE.Vector3(Math.cos(a) * q, y, Math.sin(a) * q);
      const p = new THREE.Vector3(n.x * RX * 0.94, CY + n.y * RY * 0.94, n.z * RZ * 0.94);
      const face = n.z > 0.45 && Math.abs(n.x) < 0.62 && n.y > -0.42 && n.y < 0.62;
      if (n.z > 0.4 && Math.hypot(Math.abs(p.x) - 0.36, p.y - 1.43) < 0.31) continue;
      const belly = n.z > 0.35 && n.y < -0.1;
      spots.push({ p, n: n.clone().add(new THREE.Vector3((r() - 0.5) * 0.5, -0.28 + (r() - 0.5) * 0.35, (r() - 0.5) * 0.5)).normalize(), len: (face ? 0.42 : 0.95) + r() * 0.45, shade: (belly ? 1.1 : 0.94) + (r() - 0.5) * 0.22 });
    }
    const fur = new THREE.InstancedMesh(cone, furMat, spots.length);
    const up = new THREE.Vector3(0, 1, 0), m4 = new THREE.Matrix4(), quat = new THREE.Quaternion(), tone = new THREE.Color();
    spots.forEach((s, i) => {
      quat.setFromUnitVectors(up, s.n);
      m4.compose(s.p, quat, new THREE.Vector3(1, s.len, 1));
      fur.setMatrixAt(i, m4);
      fur.setColorAt(i, tone.setRGB(s.shade, s.shade, s.shade));
    });
    fur.castShadow = true; fur.frustumCulled = false;
    this.rig.add(fur);

    for (const sx of [-1, 1]) {
      const g = new THREE.Group();
      g.position.set(sx * 0.36, 1.43, 0.84);
      this.rig.add(g);
      const white = k.mesh(new THREE.SphereGeometry(0.33, 28, 20), "#ffffff", [0, 0, 0], g, 0.18);
      white.castShadow = false;
      const pupil = new THREE.Group();
      g.add(pupil);
      k.mesh(new THREE.SphereGeometry(0.165, 22, 16), "#16203c", [0, 0, 0.235], pupil, 0.12).castShadow = false;
      k.mesh(new THREE.SphereGeometry(0.055, 12, 10), "#ffffff", [0.06, 0.075, 0.375], pupil, 0.1).castShadow = false;
      this.eyes.push({ group: g, pupil });

      const brow = new THREE.Group();
      brow.position.set(sx * 0.38, 1.88, 1.0);
      k.mesh(new THREE.CapsuleGeometry(0.062, 0.34, 6, 12), "#16203c", [0, 0, 0], brow, 0.7).rotation.z = Math.PI / 2;
      this.rig.add(brow);
      this.brows.push(brow);

      const arm = new THREE.Group();
      arm.position.set(sx * 0.9, 1.22, 0.16);
      skin(k.mesh(new THREE.CapsuleGeometry(0.13, 0.46, 6, 14), C.red, [0, -0.34, 0], arm));
      skin(k.mesh(new THREE.SphereGeometry(0.2, 18, 14), C.red, [0, -0.7, 0], arm));
      this.rig.add(arm);
      this.arms.push(arm);

      // Feet are counting blocks.
      k.box([0.52, 0.34, 0.66], sx < 0 ? C.blue : C.gold, [sx * 0.4, 0.17, 0.2], this.root, 0.1);

      // One feeler ends in a plus, the other in a minus.
      const st = new THREE.Group();
      st.position.set(sx * 0.3, 2.06, 0);
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, -0.1, 0), new THREE.Vector3(sx * 0.06, 0.3, 0), new THREE.Vector3(sx * 0.24, 0.56, 0)]);
      k.mesh(new THREE.TubeGeometry(curve, 14, 0.045, 8), "#16203c", [0, 0, 0], st, 0.6);
      const bar = k.box([0.36, 0.12, 0.12], "#ffffff", [sx * 0.27, 0.64, 0], st, 0.05);
      if (sx < 0) bar.add(new THREE.Mesh(k.box([0.12, 0.36, 0.12], "#ffffff", [0, 0, 0], bar, 0.05).geometry, bar.material));
      this.rig.add(st);
      this.stalks.push(st);
    }

    const mouth = (name: string) => { const g = new THREE.Group(); g.position.set(0, 0.98, 1.13); this.rig.add(g); this.mouths[name] = g; return g; };
    const arc = new THREE.TorusGeometry(0.25, 0.048, 10, 26, Math.PI);
    k.mesh(arc, "#16203c", [0, -0.16, -0.03], mouth("frown"), 0.6);
    k.mesh(arc.clone(), "#16203c", [0, 0.14, 0], mouth("smile"), 0.6).rotation.z = Math.PI;
    const wob = new THREE.CatmullRomCurve3([-0.28, -0.14, 0, 0.14, 0.28].map((x, i) => new THREE.Vector3(x, i % 2 ? 0.07 : -0.05, 0)));
    k.mesh(new THREE.TubeGeometry(wob, 28, 0.045, 8), "#16203c", [0, 0, 0], mouth("wobble"), 0.6);
    const half = new THREE.Shape();
    half.moveTo(-0.36, 0.12); half.quadraticCurveTo(0, 0.2, 0.36, 0.12); half.bezierCurveTo(0.34, -0.36, -0.34, -0.36, -0.36, 0.12);
    const open = mouth("open");
    k.mesh(new THREE.ExtrudeGeometry(half, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 18 }), "#5a1830", [0, 0, -0.02], open, 0.6);
    const tongue = k.mesh(new THREE.SphereGeometry(0.16, 18, 12), "#ff7d86", [0, -0.14, 0.05], open, 0.5);
    tongue.scale.set(1, 0.55, 0.3);
    k.box([0.15, 0.13, 0.05], "#ffffff", [-0.1, 0.1, 0.07], open, 0.03);

    this.setMood("grumpy");
  }

  setMood(m: Mood) {
    this.mood = m;
    for (const [n, g] of Object.entries(this.mouths)) g.visible = n === faces[m].mouth;
  }
  look(x: number, y: number) { this.aim.set(x, y); }
  boing(strength = 1) { this.squashV -= 7 * strength; }
  twirl() { this.spin = Math.PI * 2; }

  hopTo(to: [number, number, number], height = 1.4, seconds = 0.5, then?: () => void) {
    this.hop = { from: this.root.position.clone(), to: new THREE.Vector3(...to), h: height, d: seconds, t: 0, then };
  }
  place(p: [number, number, number]) { this.hop = null; this.root.position.set(...p); }

  hit(ray: THREE.Raycaster) { return ray.intersectObject(this.core).length > 0; }

  tick(t: number, dt: number, snap: boolean) {
    const h = Math.min(dt, 0.033), f = faces[this.mood];
    const e = snap ? 1 : 1 - Math.exp(-h * 8);
    const c = this.cur;
    c.brow += (f.brow - c.brow) * e; c.browY += (f.browY - c.browY) * e; c.lid += (f.lid - c.lid) * e;
    c.a0 += (f.arms[0] - c.a0) * e; c.a1 += (f.arms[1] - c.a1) * e; c.turn += (f.turn - c.turn) * e; c.tilt += (f.tilt - c.tilt) * e;
    for (const m of this.skin) m.color.lerp(this.tint.set(f.color), snap ? 1 : 1 - Math.exp(-h * 5));

    if (this.hop) {
      const p = this.hop;
      p.t = snap ? p.d : p.t + h;
      const u = Math.min(1, p.t / p.d);
      this.root.position.lerpVectors(p.from, p.to, u);
      this.root.position.y += Math.sin(u * Math.PI) * p.h;
      if (u >= 1) { this.hop = null; this.boing(0.9); p.then?.(); }
    }

    this.squashV += (-this.squash * 190 - this.squashV * 11) * h;
    this.squash += this.squashV * h;
    if (snap) { this.squash = 0; this.squashV = 0; }
    this.spin += (0 - this.spin) * (snap ? 1 : 1 - Math.exp(-h * 4));

    const quick = this.mood === "rusher" ? 9 : this.mood === "happy" ? 5 : 2;
    const amp = this.mood === "rusher" ? 0.06 : this.mood === "happy" ? 0.04 : 0.02;
    const breathe = Math.sin(t * quick) * amp + this.squash;
    this.rig.scale.set(1 - breathe * 0.5, 1 + breathe, 1 - breathe * 0.5);
    const shiver = this.mood === "freezer" ? Math.sin(t * 46) * 0.022 : 0;
    const bounce = this.mood === "rusher" ? Math.abs(Math.sin(t * 6)) * 0.16 : this.mood === "happy" && !this.hop ? Math.abs(Math.sin(t * 3.2)) * 0.12 : 0;
    this.rig.position.set(shiver, bounce, 0);
    this.rig.rotation.set(c.tilt, c.turn + this.spin, this.mood === "avoider" ? Math.sin(t * 1.2) * 0.05 : 0);

    const look = f.look ?? [this.aim.x, this.aim.y];
    this.eye.x += (look[0] - this.eye.x) * e; this.eye.y += (look[1] - this.eye.y) * e;
    const cycle = (t + 0.9) % 3.6, blink = cycle < 0.14 && !snap ? Math.abs(cycle - 0.07) / 0.07 : 1;
    for (const { group, pupil } of this.eyes) {
      group.scale.y = Math.max(0.06, c.lid * blink);
      pupil.rotation.set(-this.eye.y * 0.45, this.eye.x * 0.6, 0);
    }
    this.brows.forEach((b, i) => { const sx = i ? 1 : -1; b.rotation.z = -sx * c.brow; b.position.y = 1.9 + c.browY; });

    const flap = this.mood === "happy" ? Math.sin(t * 7) * 0.18 : this.mood === "rusher" ? Math.sin(t * 13) * 0.5 : Math.sin(t * 2) * 0.05;
    this.arms[0].rotation.z = -(c.a0 + flap);
    this.arms[1].rotation.z = this.waving ? 2.45 + Math.sin(t * 6) * 0.38 : c.a1 + flap;
    if (this.waving) this.arms[0].rotation.z = -0.45;
    this.stalks.forEach((s, i) => { s.rotation.z = Math.sin(t * 2.4 + i * 1.7) * 0.1 - this.squash * 0.8 * (i ? -1 : 1); });
  }
}
