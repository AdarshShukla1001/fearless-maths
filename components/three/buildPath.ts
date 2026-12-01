import * as THREE from "three";
import { Gappu } from "./gappu";
import { C, Kit, type Built } from "./kit";
import type { Mood } from "./moods";

const tags = ["Find", "Fill", "Play", "Win", "Catch up"];
const moods: Mood[] = ["grumpy", "curious", "curious", "happy", "happy"];
const colors = [C.red, C.gold, C.blue, C.orange, C.white];
const spot = (i: number): [number, number, number] => [(i - 2) * 2.95, 0.55 + i * 0.21, Math.sin(i * 1.5) * 0.9];

/** Five stepping blocks. State is the block Gappu stands on. */
export function buildPath(font: string): Built {
  const k = new Kit(font);
  const stones = tags.map((t, i) => {
    const [x, h, z] = spot(i);
    const m = k.box([2.3, h * 2, 2.3], colors[i], [x, 0, z], undefined, 0.26);
    m.position.y = h;
    k.text(m, t, 2.1, 0.7, [0, h - 0.48, 1.165], { color: i === 1 || i === 4 ? C.ink : "#fff", size: 0.48 });
    return m;
  });
  // Flag on the last block.
  const [fx, fh, fz] = spot(4);
  const pole = k.mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.9, 12), C.ink, [fx + 0.85, fh * 2 + 0.95, fz - 0.7]);
  const flag = k.box([0.85, 0.5, 0.06], C.gold, [0.45, 0.65, 0], pole, 0.03);

  const g = new Gappu(k, 1300);
  g.root.scale.setScalar(0.84);
  k.root.add(g.root);
  let now = -1, goal = 0;
  const stand = (i: number): [number, number, number] => { const [x, h, z] = spot(i); return [x - (i === 4 ? 0.15 : 0), h * 2, z + 0.1]; };
  const walk = () => {
    if (now === goal) return;
    now += now < goal ? 1 : -1;
    g.setMood(moods[now]);
    g.hopTo(stand(now), 1.1, 0.42, () => { if (now === 4) g.twirl(); walk(); });
  };
  return {
    root: k.root,
    apply(s, snap) {
      stones.forEach((m, i) => { const h = spot(i)[1]; k.go(m, { p: [m.position.x, h + (i === s ? 0.05 : 0), m.position.z] }); });
      const idle = now === goal;
      goal = s;
      if (now === -1 || snap) { now = s; g.setMood(moods[s]); g.place(stand(s)); } else if (idle) walk();
    },
    tick(t, dt, snap) { k.step(dt, snap); g.tick(t, dt, snap); flag.rotation.y = Math.sin(t * 2.4) * 0.28; },
    look: (x, y) => g.look(x, y),
    poke: (ray) => { const h = g.hit(ray); if (h) g.boing(1.4); return h; },
    dispose: () => k.dispose(),
  };
}
