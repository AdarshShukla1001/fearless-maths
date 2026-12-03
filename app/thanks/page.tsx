import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Thanks } from "@/components/Thanks";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false } };

export default function ThanksPage() {
  return (
    <>
      <Header />
      <main id="main" style={{ maxWidth: 800, margin: "0 auto", padding: "3rem var(--gutter-r) 5rem var(--gutter)", display: "grid", gap: "1.2rem", justifyItems: "start" }}>
        <Thanks />
        <Link className="btn" href="/">Back to the home page</Link>
      </main>
      <Footer />
    </>
  );
}
