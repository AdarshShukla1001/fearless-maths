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
        <h3>The maths story and the booking form</h3>
        <p>What you draw and type stays in your browser tab and disappears when you close it. Your child’s words are never put in any message. We never ask for your child’s name. Nothing reaches us unless you send it yourself.</p>
        <h3>If you send us your answers</h3>
        <p>We use them only to reply to you and plan the first class. Ask at any time and we will delete them. If you use WhatsApp, its own privacy terms apply to the message.</p>
        <h3>Children</h3>
        <p>This website is for parents. Before we keep any record of a child’s learning, we will ask a parent or guardian for consent, and say what is kept and for how long.</p>
      </main>
      <Footer />
    </>
  );
}
