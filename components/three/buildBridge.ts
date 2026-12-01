import * as THREE from "three";
import { Gappu } from "./gappu";
import { C, Kit, type Built } from "./kit";

const planks: [string, string, string, string][] = [
  ["Fractions", "Class 5", C.gold, C.ink], ["Ratio", "Class 6", C.blue, "#fff"], ["Percent", "Class 7", C.teal, "#fff"],
  ["Profit, loss", "Class 8", C.sky, C.ink], ["Algebra", "Class 9", C.blue, "#fff"], ["Trigonometry", "Class 10", C.teal, "#fff"],
];
const Y = 1.95, PW = 1.82, STEP = 1.9;
const px = (i: number) => (i - 2.5) * STEP;

/** States: 0 whole bridge, 1 fractions pulled out and everything after it sinks. */
export function buildBridge(font: string): Built {
  const k = new Kit(font);
  const water = k.box([17.2, 1.6, 5.2], "#3f8cff", [0, -0.45, 0], undefined, 0.24);
  water.material.transparent = true; water.material.opacity = 0.82; water.material.roughness = 0.15; water.castShadow = false;

  for (const sx of [-1, 1]) {
    k.box([2.3, 2, 3.4], "#b9774a", [sx * 7, 1, 0], undefined, 0.24);
    k.box([2.4, 0.46, 3.5], C.leaf, [sx * 7, 2.05, 0], undefined, 0.2);
  }
  // Left: where the child is now. Right: the star.
  k.text(k.root, "Now", 1.6, 0.6, [-7, 1.2, 1.72], { color: "#fff", size: 0.5 });
  k.text(k.root, "Class 10", 2, 0.6, [7, 1.2, 1.72], { color: "#fff", size: 0.46 });
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.3 : 0.66; star[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
  const s3 = k.mesh(new THREE.ExtrudeGeometry(star, { depth: 0.16, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4 }), C.gold, [7.75, 4.3, -0.9], undefined, 0.25);
  // A few trees, made from blocks.
  [[-7.7, -1], [-6.4, -1.2], [7.8, -1.2]].forEach(([x, z], i) => { k.mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.6, 10), "#7a4a2c", [x, 2.5, z]); k.box([0.7, 0.7, 0.7], i % 2 ? C.mint : C.leaf, [x, 3, z], undefined, 0.2); });

  const groups = planks.map(([name, cls, color, ink], i) => {
    const g = new THREE.Group();
    g.position.set(px(i), Y, 0);
    k.root.add(g);
    const top = k.box([PW, 0.72, 2.4], color, [0, 0, 0], g, 0.18);
    k.text(top, name, PW - 0.14, 0.46, [0, 0.06, 1.212], { color: ink, size: 0.36 });
    k.text(g, cls, PW, 0.4, [0, 0.366, 0.75], { color: ink, size: 0.28, top: true });
    const leg = k.mesh(new THREE.CylinderGeometry(0.26, 0.32, 2.2, 20), "#e8eefb", [0, -1.35, 0], g);
    return Object.assign(g, { leg });
  });

  const g = new Gappu(k, 1300);
  g.root.scale.setScalar(0.72);
  k.root.add(g.root);
  const left: [number, number, number] = [-6.9, 2.28, 0.35], right: [number, number, number] = [6.35, 2.28, 0.5];
  let state = -1, run = 0;
  const cross = (i: number, id: number) => {
    if (id !== run) return;
    if (i > 5) { g.hopTo(right, 1, 0.45, () => g.twirl()); return; }
    g.hopTo([px(i), Y + 0.36, 0.2], 0.8, 0.34, () => cross(i + 1, id));
  };
  return {
    root: k.root,
    apply(s, snap) {
      if (s === state) return;
      const opening = state === -1;
      state = s; run++;
      groups.forEach((p, i) => {
        k.go(p.leg, { p: [0, s === 0 ? -1.35 : -0.5, 0], s: s === 0 ? 1 : i === 0 ? 0.001 : 0.3 });
        if (s === 0) k.go(p, { p: [px(i), Y, 0], rz: 0, rx: 0 }, snap ? 0 : i * 0.13);
        else if (i === 0) k.go(p, { p: [px(0) + 1.5, Y + 2, 1.2], rz: 0.14, rx: 0 });
        else k.go(p, { p: [px(i), -0.14, 0.1], rz: (i % 2 ? 1 : -1) * 0.1, rx: 0.1 }, snap ? 0 : 0.15 + i * 0.2);
      });
      if (s === 1) { g.setMood("sad"); if (snap || opening) g.place(left); else g.hopTo(left, 2.4, 0.8); }
      else { g.setMood("happy"); if (snap || opening) g.place(right); else { const id = run; g.hopTo(left, 0.5, 0.7, () => cross(0, id)); } }
    },
    tick(t, dt, snap) {
      k.step(dt, snap); g.tick(t, dt, snap);
      s3.rotation.y = snap ? -0.3 : t * 1.1; s3.position.y = 4.3 + Math.sin(t * 2) * 0.1;
      if (state === 1 && !snap) groups[0].position.y += Math.sin(t * 2.5) * 0.003;
    },
    look: (x, y) => g.look(x, y),
    poke: (ray) => { const h = g.hit(ray); if (h) g.boing(1.4); return h; },
    dispose: () => k.dispose(),
  };
}
