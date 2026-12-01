import { cta, freeClass } from "@/content/landing";
import { Jump } from "@/components/Jump";
import { Band } from "./Band";
import s from "./Proof.module.css";

export function FreeClass() {
  return (
    <Band id="free-class" tone="white" title={freeClass.title}>
      <ol className={s.free}>{freeClass.items.map((x) => <li key={x.what}><h3>{x.what}</h3><p>{x.note}</p></li>)}</ol>
      <div data-cta><Jump className="btn" href={cta.href}>{cta.label}</Jump></div>
    </Band>
  );
}
