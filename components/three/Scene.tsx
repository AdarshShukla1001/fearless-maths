"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { poster, views, type SceneName } from "./scenes";
import s from "./Scene.module.css";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

let allowed: boolean | null = null;
function canRun3D() {
  if (allowed !== null) return allowed;
  try {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const saving = nav.connection?.saveData;
    // Small phones with little memory keep the still pictures: quicker, cooler and kinder to data.
    const modest = matchMedia("(max-width: 760px)").matches && ((nav.deviceMemory ?? 8) <= 3 || navigator.hardwareConcurrency <= 4);
    const gl = calm || saving || modest ? null : document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    allowed = Boolean(gl);
  } catch { allowed = false; }
  return allowed;
}

type Props = { name: SceneName; state: number; alt: string; priority?: boolean; className?: string; cheer?: { n: number; ok: boolean }; onDrop?: () => void };

/** A still picture first. The live scene runs only while it is near the screen, on devices that can manage it. */
export function Scene({ name, state, alt, priority = false, className = "", cheer, onDrop }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || !canRun3D()) return;
    let near = false, stop = false;
    const start = () => {
      const font = getComputedStyle(document.body).fontFamily;
      document.fonts.load(`700 20px ${font}`).catch(() => {}).then(() => { if (!stop && near) setLive(true); });
    };
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (!near) { setLive(false); setReady(false); } else if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 1200 }); else setTimeout(start, 300);
    }, { rootMargin: "350px" });
    io.observe(el);
    return () => { stop = true; io.disconnect(); };
  }, []);

  return (
    <div ref={box} className={`${s.box} ${className}`} role="img" aria-label={alt} data-live={ready || undefined}>
      <img className={s.poster} src={poster(name, state)} alt="" width={Math.round(views[name].w * 100)} height={Math.round(views[name].h * 100)}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" />
      {live && <div className={s.canvas}><SceneCanvas name={name} state={state} cheer={cheer} onReady={() => setReady(true)} onDrop={onDrop} /></div>}
    </div>
  );
}
