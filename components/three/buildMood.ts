import { Gappu } from "./gappu";
import { C, Kit, type Built } from "./kit";
import * as THREE from "three";
import type { Mood } from "./moods";

const order: Mood[] = ["freezer", "avoider", "rusher", "sad"];

/** One Gappu on a round stand. States follow the mood cards. */
export function buildMood(font: string): Built {
  const k = new Kit(font);
  k.mesh(new THREE.CylinderGeometry(1.75, 1.85, 0.3, 64), "#eef3fb", [0, -0.15, 0]);
  k.mesh(new THREE.CylinderGeometry(1.86, 1.9, 0.12, 64), C.ink, [0, -0.36, 0]);
  const g = new Gappu(k, 1900);
  k.root.add(g.root);
  let was = -1;
  return {
    root: k.root,
    apply(s) { g.setMood(order[s]); if (was !== -1 && was !== s) { g.boing(1.4); } was = s; },
    tick(t, dt, snap) { k.step(dt, snap); g.tick(t, dt, snap); },
    look: (x, y) => g.look(x, y),
    poke: (ray) => { const h = g.hit(ray); if (h) g.boing(1.6); return h; },
    dispose: () => k.dispose(),
  };
}

/** Happy Gappu waving beside the booking form. */
export function buildWave(font: string): Built {
  const k = new Kit(font);
  const g = new Gappu(k, 1500);
  g.setMood("happy"); g.waving = true;
  k.root.add(g.root);
  return {
    root: k.root, apply() {},
    tick(t, dt, snap) { k.step(dt, snap); g.tick(t, dt, snap); },
    look: (x, y) => g.look(x, y),
    poke: (ray) => { const h = g.hit(ray); if (h) { g.boing(1.4); g.twirl(); } return h; },
    dispose: () => k.dispose(),
  };
}
