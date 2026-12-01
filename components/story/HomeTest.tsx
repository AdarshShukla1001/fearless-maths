"use client";

import s from "./Story.module.css";

type V = { home: number; test: number };
const rows = [{ id: "home", label: "At home, with time", of: "sums right at home" }, { id: "test", label: "In a school test", of: "sums right in a test" }] as const;

/** Two rows of ten blocks. A real slider sits over each row, so touch, mouse and keys all work. */
export function HomeTest({ value, onChange, still = false }: { value: V; onChange?: (v: V) => void; still?: boolean }) {
  return (
    <div className={s.rows}>
      {rows.map((r) => (
        <div key={r.id} className={s.ten}>
          <p><b>{r.label}</b><span>{value[r.id]} out of 10</span></p>
          <div className={s.track}>
            {Array.from({ length: 10 }, (_, i) => <i key={i} data-on={i < value[r.id] || undefined} data-kind={r.id} />)}
            {!still && <input type="range" min={0} max={10} step={1} value={value[r.id]} aria-label={`Out of ten, ${r.of}`} onChange={(e) => onChange?.({ ...value, [r.id]: +e.target.value })} onPointerUp={() => onChange?.({ ...value })} />}
          </div>
        </div>
      ))}
    </div>
  );
}
