import * as THREE from "three";
import { Gappu } from "./gappu";
import { C, Kit, type Built } from "./kit";

const W = 2.2, H = 1.45, D = 1.9, X0 = -1.05, BASE = 0.36;
const rows: [string, string, string?][][] = [
  [["Place value", C.blue], ["Tables", C.white, C.ink], ["Shapes", C.teal]],
  [["Division", C.sky, C.ink], ["", ""], ["Decimals", C.blue]],
  [["Ratio", C.teal], ["Area", C.blue], ["Percent", C.white, C.ink]],
  [["Algebra", C.white, C.ink], ["Angles", C.teal], ["Graphs", C.blue]],
];
const at = (r: number, c: number): [number, number, number] => [X0 + (c - 1) * (W + 0.05), BASE + r * (H + 0.04) + H / 2, 0];
const START: [number, number, number] = [3.9, H / 2 + 0.02, 1.5];
const LAND: [number, number, number] = [3.7, 0, 1.4];

/** States: 0 to 4 levels solved, each steadying the tower. 5 the last block can be dragged home. 6 filled. */
const READY = 5, DONE = 6;
export function buildHero(font: string): Built {
  const k = new Kit(font);
  k.box([8, 0.36, 3], "#f3f6fc", [X0, 0.18, 0], undefined, 0.16);

  const floors = rows.map((row, r) => {
    const g = new THREE.Group();
    k.root.add(g);
    row.forEach(([label, color, ink], c) => {
      if (!label) return;
      const m = k.box([W, H, D], color, at(r, c), g, 0.2);
      k.text(m, label, W - 0.2, 0.8, [0, 0, D / 2 + 0.012], { color: ink ?? "#fff" });
    });
    return g;
  });

  const loose = k.box([W, H, D], C.ink, START, undefined, 0.2);
  k.text(loose, "Fractions", W - 0.2, 0.8, [0, 0, D / 2 + 0.012], { color: "#fff", size: 0.46 });

  const gappu = new Gappu(k);
  k.root.add(gappu.root);
  const home = at(1, 1);
  const nest: [number, number, number] = [home[0], home[1] - 1.1, 1.2];

  // A burst of signs when the gap closes.
  const signs = ["+", "−", "×", "÷", "=", "½", "%", "π"].flatMap((s, i) => [s, s].map((x, j) => {
    const p = k.text(k.root, x, 0.8, 0.8, [0, -50, 0], { color: ["#fff", C.ink, C.red, C.blue][(i + j) % 4], size: 0.78 });
    p.visible = false;
    return { p, v: new THREE.Vector3(), spin: 0 };
  }));
  let burst = -1, state = -1, dragging = false, first = true, shake = 0;
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -1.6), hitAt = new THREE.Vector3();

  function settle(s: number, snap: boolean) {
    const done = s === DONE, lean = done ? 0 : 1 - s * 0.14;
    floors.forEach((g, r) => { const n = Math.max(0, r - 1); k.go(g, { p: [lean * n * 0.3, 0, 0], rz: -lean * n * 0.035 }, done ? 0.12 : 0); });
    k.go(loose, { p: done ? home : START, ry: done ? 0 : -0.18, rz: 0, s: 1, color: done ? C.leaf : C.ink });
    if (done) {
      gappu.setMood("happy");
      if (snap) gappu.place(LAND); else { gappu.hopTo(LAND, 2.6, 0.75, () => gappu.twirl()); burst = 0; scatter(); }
      k.go(gappu.root, { s: 0.92 });
    } else {
      gappu.setMood(s >= 3 ? "curious" : "grumpy");
      if (snap || first) gappu.place(nest); else gappu.hopTo(nest, s ? 0.5 : 2, s ? 0.35 : 0.6);
      k.go(gappu.root, { s: 0.95 });
    }
    first = false;
  }
  function scatter(big = true) {
    signs.forEach((b, i) => {
      const a = (i / signs.length) * Math.PI * 2;
      b.p.visible = i % 2 === 0 || big; b.p.position.set(home[0], home[1], 1.7); b.p.scale.setScalar(0.4);
      b.v.set(Math.cos(a) * (2.6 + (i % 3)), 3.4 + Math.sin(a) * 2.6, 1.6 + (i % 2)); b.spin = (i % 2 ? 1 : -1) * 3;
    });
  }

  return {
    root: k.root,
    apply(s, snap) { if (s === state) return; state = s; settle(s, snap); },
    react(ok) { if (ok) { if (state !== DONE) { burst = 0; scatter(false); } gappu.boing(1.5); } else { shake = 0.6; gappu.boing(0.8); } },
    tick(t, dt, snap) {
      k.step(dt, snap);
      gappu.tick(t, dt, snap);
      if (shake > 0) { shake = Math.max(0, shake - dt); floors.forEach((g, r) => { g.position.z = Math.sin(shake * 46 + r) * 0.05 * r * shake; }); }
      if (state === READY && !dragging && !snap) { loose.rotation.z = Math.sin(t * 3) * 0.045; loose.scale.setScalar(1 + Math.max(0, Math.sin(t * 3)) * 0.045); }
      if (burst >= 0) {
        const h = Math.min(dt, 0.033);
        burst += h;
        for (const b of signs) {
          b.v.y -= 7 * h; b.p.position.addScaledVector(b.v, h); b.p.rotation.z += b.spin * h;
          b.p.scale.setScalar(Math.min(1, 0.4 + burst * 3)); (b.p.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - Math.max(0, burst - 0.8) / 0.7);
          if (burst > 1.5) b.p.visible = false;
        }
        if (burst > 1.5) burst = -1;
      }
    },
    look: (x, y) => gappu.look(x, y),
    poke: (ray) => { const hit = gappu.hit(ray); if (hit) gappu.boing(1.3); return hit; },
    drag: {
      armed: () => state === READY,
      hit: (ray) => state === READY && ray.intersectObject(loose).length > 0,
      move(ray) {
        dragging = true;
        if (!ray.ray.intersectPlane(plane, hitAt)) return;
        k.stop(loose);
        loose.scale.setScalar(1.06); loose.rotation.set(0, -0.1, 0);
        loose.position.set(THREE.MathUtils.clamp(hitAt.x, -4, 5), THREE.MathUtils.clamp(hitAt.y, H / 2, 6.4), 1.6);
        gappu.look(THREE.MathUtils.clamp((loose.position.x - home[0]) / 3, -1, 1), THREE.MathUtils.clamp((loose.position.y - home[1]) / 3, -1, 1));
      },
      end(moved) {
        dragging = false;
        // A simple tap counts too, so nobody has to be good at dragging.
        const near = Math.hypot(loose.position.x - home[0], loose.position.y - home[1]) < 2;
        if (!moved || near) return true;
        settle(READY, false);
        return false;
      },
    },
    dispose: () => k.dispose(),
  };
}
