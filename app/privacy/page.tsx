import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = { title: "Privacy" };

export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main" style={{ maxWidth: 800, margin: "0 auto", padding: "2.5rem var(--gutter-r) 5rem var(--gutter)", display: "grid", gap: "1.2rem" }}>
        <h1>Privacy, in plain words</h1>
        <p>This website has no accounts, no adverts, no tracking and no database.</p>
        <h3>The sample paper and the maths game</h3>
        <p>Game answers and stars stay in your browser tab and disappear when you close it. We never ask for your child’s name. Nothing reaches us unless you send it yourself.</p>
        <h3>The booking form</h3>
        <p>When you press “Book the free class”, your name, mobile number, email if you give one, your child’s class, the days and times you chose, any note and any test paper photo are sent to Netlify (netlify.com), the company that hosts this site, which keeps them and emails them to us. We use them only to call you about the free class. Ask at any time and we will delete them.</p>
        <h3>If you send us a test paper</h3>
        <p>Please cover your child’s name and school first. We use what you send only to reply to you and plan the first class. We never show it to anyone else or publish it. Ask at any time and we will delete it.</p>
        <h3>Children</h3>
        <p>This website is for parents. Before we keep any record of a child’s learning, we will ask a parent or guardian for consent, and say what is kept and for how long.</p>
      </main>
      <Footer />
    </>
  );
}
