import { Game } from "@/components/game/Game";
import { play } from "@/content/landing";
import { Band } from "./Band";
import s from "./Playground.module.css";

export function Playground() {
  return (
    <Band id="play" tone="play" title={play.title} lead={play.body}>
      <div className={s.box}><Game /></div>
    </Band>
  );
}
