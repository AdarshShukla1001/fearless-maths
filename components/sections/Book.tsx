"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/config/site";
import { Scene } from "@/components/three/Scene";
import { book, faq } from "@/content/landing";
import { bookingFields, checkBooking, checkPaper, days, FORM_NAME, grades, PAPER_MAX_MB, times, type Contact, type Problems } from "@/lib/booking";
import { Band } from "./Band";
import s from "./Book.module.css";
import f from "./Faq.module.css";

/** The thank-you page reads this to greet the parent by name. It stays in this browser tab only. */
export const THANKS_KEY = "fm-booking";

function Chips({ legend, name, all, value, multi, cols, label = (x) => x, error, onChange }: { legend: string; name: string; all: string[]; value: string[]; multi?: boolean; cols: "grid3" | "grid7"; label?: (x: string) => string; error?: string; onChange: (v: string[]) => void }) {
  return (
    <fieldset className={`${s.set} ${s[cols]}`} aria-describedby={error ? `${name}-err` : undefined}>
      <legend>{legend}</legend>
      <div>
        {all.map((x) => {
          const on = value.includes(x);
          return (
            <label key={x} className={s.chip} data-on={on || undefined}>
              <input type={multi ? "checkbox" : "radio"} name={name} checked={on} onChange={() => onChange(!multi ? [x] : on ? value.filter((v) => v !== x) : [...value, x])} />{label(x)}
            </label>
          );
        })}
      </div>
      {error && <p id={`${name}-err`} className={s.err}>{error}</p>}
    </fieldset>
  );
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}{hint && <span> {hint}</span>}</label>
      {children}
      {error && <p id={`${id}-err`} className={s.err}>{error}</p>}
    </div>
  );
}

/** Where Netlify finds the booking form and its fields. Bookings are posted to the same page. */
const FORMS_PAGE = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/__forms.html`;

/**
 * The form parents see checks their answers here, on the page, then posts them with any test paper to Netlify Forms.
 * Netlify keeps the booking and emails it to the inboxes set in its dashboard; the parent goes on to our /thanks page.
 */
export function Book() {
  const [grade, setGrade] = useState<string[]>([]);
  const [d, setD] = useState<string[]>([]);
  const [t, setT] = useState<string[]>([]);
  const [c, setC] = useState<Contact>({ parent: "", phone: "", email: "", note: "" });
  const [paper, setPaper] = useState<File | null>(null);
  const [problems, setProblems] = useState<Problems>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [next, setNext] = useState("");
  const ui = useRef<HTMLFormElement>(null);
  const honey = useRef<HTMLInputElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const booking = { grade: grade[0] ?? "", days: d, times: t };

  useEffect(() => {
    setNext(`${location.origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/thanks/`);
    // Coming back with the browser's Back button: let them send again.
    const back = (e: PageTransitionEvent) => { if (e.persisted) setSending(false); };
    window.addEventListener("pageshow", back);
    return () => window.removeEventListener("pageshow", back);
  }, []);

  const edit = (k: keyof Contact) => (e: { target: { value: string } }) => { setC({ ...c, [k]: e.target.value }); if (problems[k as keyof Problems]) setProblems({ ...problems, [k]: undefined }); };
  const aria = (k: keyof Problems) => ({ "aria-invalid": problems[k] ? true : undefined, "aria-describedby": problems[k] ? `b-${k}-err` : undefined });
  const choose = (picked: File | null) => { setPaper(picked); setProblems({ ...problems, paper: checkPaper(picked) }); };
  const clearPaper = () => { if (file.current) file.current.value = ""; choose(null); file.current?.focus(); };

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const found: Problems = { ...checkBooking(booking, c), paper: checkPaper(paper) };
    setProblems(found);
    const first = (["grade", "parent", "phone", "email", "paper"] as const).find((k) => found[k]);
    if (first) { ui.current?.querySelector<HTMLElement>(first === "grade" ? "input[name=b-grade]" : `#b-${first}`)?.focus(); return; }
    try { sessionStorage.setItem(THANKS_KEY, JSON.stringify({ name: c.parent.trim().split(/\s+/)[0], grade: booking.grade, paper: !!paper })); } catch { /* private mode: the thank-you page still works, just without the name */ }
    setSending(true);
    setFailed(false);
    const body = new FormData();
    body.append("form-name", FORM_NAME);
    body.append("bot-field", honey.current?.value ?? "");
    for (const [k, v] of Object.entries(bookingFields(booking, c, !!paper))) body.append(k, v);
    if (paper) body.append("attachment", paper);
    try {
      const r = await fetch(FORMS_PAGE, { method: "POST", body });
      if (!r.ok) throw new Error(`Booking not sent: ${r.status}`);
      location.assign(next);
    } catch {
      setSending(false);
      setFailed(true);
    }
  }

  return (
    <Band id="questions" tone="ink" title={faq.title}>
      <div className={f.list}>
        {faq.items.slice(0, 5).map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}
        <details className={f.more}><summary>{faq.items.length - 5} more questions</summary><div className={f.list}>{faq.items.slice(5).map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div></details>
      </div>
      <div id="book" className={s.wrap}>
      <h2>{book.title}</h2>
      <p className={s.lead}>{book.body}</p>
      <div className={s.grid}>
        {!site.bookings ? <p>Bookings open soon.</p> : (
          <form ref={ui} className={s.form} onSubmit={send} noValidate>
            <Chips legend="Your child’s class" cols="grid3" name="b-grade" all={grades} value={grade} label={(x) => `Class ${x}`} error={problems.grade} onChange={(v) => { setGrade(v); setProblems({ ...problems, grade: undefined }); }} />
            <Chips legend="Days that suit you" cols="grid7" name="b-days" all={days} value={d} multi onChange={setD} />
            <Chips legend="Time of day" cols="grid3" name="b-time" all={times} value={t} multi onChange={setT} />
            <div className={s.pair}>
              <Field id="b-parent" label="Your name" error={problems.parent}>
                <input id="b-parent" autoComplete="name" maxLength={80} value={c.parent} onChange={edit("parent")} {...aria("parent")} />
              </Field>
              <Field id="b-phone" label="Mobile number" error={problems.phone}>
                <input id="b-phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="98765 43210" value={c.phone} onChange={edit("phone")} {...aria("phone")} />
              </Field>
            </div>
            <Field id="b-email" label="Email" hint="(optional)" error={problems.email}>
              <input id="b-email" type="email" inputMode="email" autoComplete="email" maxLength={120} value={c.email} onChange={edit("email")} {...aria("email")} />
            </Field>
            <Field id="b-paper" label="Last test paper" hint={`(optional, photo or PDF up to ${PAPER_MAX_MB} MB)`} error={problems.paper}>
              <p className={s.tip}>Please cover your child’s name and school before you take the photo.</p>
              <div className={s.file}>
                <input ref={file} id="b-paper" type="file" accept="image/*,application/pdf" onChange={(e) => choose(e.target.files?.[0] ?? null)} {...aria("paper")} />
                {paper && <button type="button" className={s.remove} onClick={clearPaper}>Remove</button>}
              </div>
            </Field>
            <Field id="b-note" label="Anything we should know?" hint="(optional, no need for your child’s name)">
              <textarea id="b-note" rows={3} maxLength={500} value={c.note} onChange={edit("note")} />
            </Field>
            <input ref={honey} className={s.honey} type="text" name="bot-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className={s.go}>
              <button className="btn" type="submit" disabled={sending}>{sending ? "Sending…" : "Book the free class"}</button>
            </div>
            {failed && <p className={s.err} role="alert">Sorry, your booking did not send. Please check your internet and press the button again.</p>}
            <p className={s.note}>The first class is free. Online only, and no payment details to book.</p>
          </form>
        )}
        <Scene name="wave" state={0} className={s.scene} alt="Happy green Gappu waving" />
      </div>
      </div>
    </Band>
  );
}
