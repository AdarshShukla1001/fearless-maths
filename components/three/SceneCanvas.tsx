"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildBridge } from "./buildBridge";
import { buildHero } from "./buildHero";
import { buildMood, buildWave } from "./buildMood";
import { buildPath } from "./buildPath";
import { views, type SceneName } from "./scenes";

const builders = { hero: buildHero, mood: buildMood, path: buildPath, bridge: buildBridge, wave: buildWave };
const FOV = 26;

export type Cheer = { n: number; ok: boolean };
type Props = { name: SceneName; state: number; still?: boolean; cheer?: Cheer; onReady?: () => void; onDrop?: () => void };

function World({ name, state, still = false, cheer, onReady, onDrop }: Props) {
  const { camera, size, gl, scene } = useThree();
  const built = useMemo(() => builders[name](getComputedStyle(document.body).fontFamily), [name]);
  const view = views[name];
  const r = useRef({ first: true, told: false, aim: 0, now: 0, clock: 0.6 });
  const drop = useRef(onDrop);
  useEffect(() => { drop.current = onDrop; });

  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const tex = pm.fromScene(room, 0.04).texture;
    scene.environment = tex;
    scene.environmentIntensity = 0.36;
    pm.dispose(); room.dispose();
    return () => { scene.environment = null; tex.dispose(); };
  }, [gl, scene]);
  useEffect(() => () => built.dispose(), [built]);
  const cheered = useRef(cheer?.n ?? 0);
  useEffect(() => { if (cheer && cheer.n !== cheered.current) { cheered.current = cheer.n; built.react?.(cheer.ok); } }, [built, cheer]);
  useLayoutEffect(() => { built.apply(state, r.current.first || still); }, [built, state, still]);

  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera, tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const aspect = size.width / size.height;
    cam.userData.d = Math.max(view.h / 2 / tan, view.w / 2 / (tan * aspect));
    cam.fov = FOV; cam.aspect = aspect; cam.updateProjectionMatrix();
  }, [camera, size, view]);

  useEffect(() => {
    if (still) return;
    const el = gl.domElement, ray = new THREE.Raycaster(), p = new THREE.Vector2();
    let held = false, moved = false, sx = 0, sy = 0;
    const cast = (x: number, y: number) => {
      const b = el.getBoundingClientRect();
      p.set(((x - b.left) / b.width) * 2 - 1, 1 - ((y - b.top) / b.height) * 2);
      ray.setFromCamera(p, camera);
      return ray;
    };
    // Gappu watches the pointer anywhere on the page.
    const watch = (e: PointerEvent) => {
      if (held) return;
      const b = el.getBoundingClientRect();
      const x = THREE.MathUtils.clamp((e.clientX - b.left - b.width / 2) / (b.width * 0.6), -1, 1);
      built.look?.(x, THREE.MathUtils.clamp(-(e.clientY - b.top - b.height / 2) / (b.height * 0.6), -1, 1));
      if (e.pointerType === "mouse") { r.current.aim = x * view.sway; if (built.drag?.armed() && e.target === el) el.style.cursor = built.drag.hit(cast(e.clientX, e.clientY)) ? "grab" : ""; else el.style.cursor = ""; }
    };
    const down = (e: PointerEvent) => {
      const c = cast(e.clientX, e.clientY);
      if (built.drag?.hit(c)) { held = true; moved = false; sx = e.clientX; sy = e.clientY; el.setPointerCapture(e.pointerId); el.style.cursor = "grabbing"; return; }
      built.poke?.(c);
    };
    const move = (e: PointerEvent) => {
      if (!held) return;
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 6) return;
      moved = true;
      built.drag!.move(cast(e.clientX, e.clientY));
    };
    const up = () => { if (!held) return; held = false; el.style.cursor = ""; if (built.drag!.end(moved)) drop.current?.(); };
    // Stop the page scrolling only when the finger starts on the block.
    const touch = (e: TouchEvent) => { const t = e.touches[0]; if (t && built.drag?.hit(cast(t.clientX, t.clientY))) e.preventDefault(); };
    window.addEventListener("pointermove", watch, { passive: true });
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("touchstart", touch, { passive: false });
    return () => {
      window.removeEventListener("pointermove", watch);
      el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
      el.removeEventListener("touchstart", touch);
    };
  }, [built, camera, gl, still, view]);

  useFrame(({ camera: cam }, dt) => {
    const q = r.current;
    if (!still) q.clock += Math.min(dt, 0.05);
    built.tick(q.clock, dt, q.first || still);
    q.first = false;
    q.now += (q.aim - q.now) * (1 - Math.exp(-Math.min(dt, 0.05) * 5));
    const yaw = view.yaw - q.now, d = cam.userData.d ?? 30, [cx, cy, cz] = view.center;
    cam.position.set(cx + Math.sin(yaw) * Math.cos(view.pitch) * d, cy + Math.sin(view.pitch) * d, cz + Math.cos(yaw) * Math.cos(view.pitch) * d);
    cam.lookAt(cx, cy, cz);
    if (!q.told) { q.told = true; requestAnimationFrame(() => requestAnimationFrame(() => onReady?.())); }
  });

  return <primitive object={built.root} />;
}

export default function SceneCanvas(props: Props) {
  return (
    <Canvas flat shadows="percentage" dpr={[1, 1.75]} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: FOV, near: 1, far: 160, position: [8, 6, 30] }} style={{ touchAction: "pan-y" }}>
      <hemisphereLight args={["#ffffff", "#ffd9b0", 0.95]} />
      <directionalLight position={[-6, 13, 10]} intensity={1.45} color="#fff6e6" castShadow shadow-mapSize={[1536, 1536]} shadow-normalBias={0.05} shadow-radius={6}>
        <orthographicCamera attach="shadow-camera" args={[-11, 11, 10, -8, 0.1, 44]} />
      </directionalLight>
      <mesh rotation-x={-Math.PI / 2} receiveShadow position-y={props.name === "mood" ? -0.42 : props.name === "bridge" ? -1.26 : 0}>
        <planeGeometry args={[80, 80]} />
        <shadowMaterial opacity={0.2} />
      </mesh>
      <World {...props} />
    </Canvas>
  );
}
