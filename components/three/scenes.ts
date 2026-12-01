/** Framing shared by the live canvas and the still pictures. No three.js import here. */
export type SceneName = "hero" | "mood" | "path" | "bridge" | "wave";
export type View = { w: number; h: number; center: [number, number, number]; yaw: number; pitch: number; sway: number };

export const views: Record<SceneName, View> = {
  hero: { w: 11.4, h: 9, center: [0.75, 2.95, 0.4], yaw: 0.34, pitch: 0.16, sway: 0.28 },
  mood: { w: 5, h: 4.6, center: [0, 1.22, 0], yaw: 0.12, pitch: 0.08, sway: 0.3 },
  path: { w: 17, h: 6.6, center: [0.3, 2.05, 0], yaw: 0.14, pitch: 0.3, sway: 0.16 },
  bridge: { w: 20.6, h: 8.3, center: [0.2, 1.35, 0], yaw: 0.14, pitch: 0.24, sway: 0.16 },
  wave: { w: 4.6, h: 4.1, center: [0, 1.4, 0], yaw: -0.18, pitch: 0.06, sway: 0.2 },
};
export const stateCount: Record<SceneName, number> = { hero: 7, mood: 4, path: 5, bridge: 2, wave: 1 };
export const poster = (name: SceneName, state: number) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/scenes/${name}-${name === "hero" ? (state === 6 ? 1 : 0) : state}.webp`;
