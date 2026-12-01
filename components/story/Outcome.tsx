"use client";

import { useState, type RefObject } from "react";
import { whatsappLink } from "@/config/site";
import { blocksFor, buildMessage, buildResult, maxGrade, readGoal, type Story } from "@/lib/story";
import { EveningLine } from "./EveningLine";
import { HomeTest } from "./HomeTest";
import { Tower } from "./Tower";
import s from "./Story.module.css";

type Props = { story: Story; heading: RefObject<HTMLHeadingElement | null>; onBack: () => void; onRestart: () => void };

export function Outcome({ story, heading, onBack, onRestart }: Props) {
  const r = buildResult(story), message = buildMessage(story, r), link = whatsappLink(message);
  const grade = story.grade ?? maxGrade;
  const [copied, setCopied] = useState<"" | "yes" | "no">("");
  const copy = async () => { try { await navigator.clipboard.writeText(message); setCopied("yes"); } catch { setCopied("no"); } };
  const drew = story.evening || story.homeTest || story.tower;
  return (
    <div className={`${s.wrap} ${s.wide}`}>
      <p className={s.kicker}>Your child’s maths story{story.grade ? `, Class ${story.grade}` : ""}</p>
      <h1 ref={heading} tabIndex={-1}>{r.lookFirst}.</h1>
      <p className={s.big}>{r.because}</p>
      <p className={s.soft}>This is a first guess from what you drew. The first class with your child confirms it or corrects it.</p>
      {drew && (
        <div className={s.picture}>
          {story.tower && blocksFor(grade).length > 0 && <figure><Tower grade={grade} value={story.tower} glow={r.block?.id} /><figcaption>The tower</figcaption></figure>}
          {story.evening && <figure><EveningLine value={story.evening} still /><figcaption>A maths evening</figcaption></figure>}
          {story.homeTest && <figure><HomeTest value={story.homeTest} still /><figcaption>Home and test</figcaption></figure>}
        </div>
      )}
      <div className={s.cols}>
        <div><h2>What we noticed</h2>{r.noticed.map((n) => <p key={n}>{n}</p>)}</div>
        <div><h2>Say this tonight</h2><p className={s.quote}>“{r.sayTonight}”</p></div>
        <div><h2>Three small wins this week</h2><ul className={s.wins}>{r.wins.map((w) => <li key={w}>{w}</li>)}</ul></div>
        {story.goal && <div><h2>About your goal</h2><p>{readGoal(story.goal)}</p><p className={s.soft}>We do not promise a mark or a date.</p></div>}
      </div>
      <div className={s.next}>
        <h2>What class 1 would check</h2>
        <p>{r.classOne}</p>
        {link ? (
          <>
            <div className={s.nav}><a className="btn" href={link} target="_blank" rel="noopener noreferrer">Check this with a teacher, free</a><button type="button" className="btn-plain" onClick={copy}>Copy the story</button></div>
            <p className={s.soft}>WhatsApp opens with the story as a message. You can read it before it goes, and sending it costs nothing. Your child’s words are never included.</p>
          </>
        ) : (
          <>
            <p>Bookings open soon. Copy the story now so you do not have to draw it again.</p>
            <div className={s.nav}><button type="button" className="btn" onClick={copy}>Copy the story</button></div>
          </>
        )}
        <p role="status" className={s.soft}>{copied === "yes" ? "Copied. You can paste it anywhere." : copied === "no" ? "Copying was blocked. Select the text below instead." : ""}</p>
        {copied === "no" && <textarea className={s.area} readOnly value={message} rows={10} aria-label="Your story as text" onFocus={(e) => e.target.select()} />}
      </div>
      <p className={s.soft}>If your child panics in every subject, has stopped sleeping or eating well, or cannot judge quantity at all, please also speak to a doctor, a school counsellor or a learning specialist.</p>
      <div className={s.nav}><button type="button" className="btn-plain" onClick={onBack}>Change something</button><button type="button" className="btn-plain" onClick={onRestart}>Start again</button></div>
    </div>
  );
}
