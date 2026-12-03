"use client";

import { useEffect, useState } from "react";
import { THANKS_KEY } from "@/components/sections/Book";

type Sent = { name?: string; grade?: string; paper?: boolean };

/** Where parents land once their booking has reached Netlify. */
export function Thanks() {
  const [sent, setSent] = useState<Sent>({});
  useEffect(() => { try { setSent(JSON.parse(sessionStorage.getItem(THANKS_KEY) ?? "{}")); } catch { /* nothing saved */ } }, []);
  return (
    <>
      <h1>Thank you{sent.name ? `, ${sent.name}` : ""}.</h1>
      <p style={{ fontSize: "1.25rem" }}>
        Your request for a free {sent.grade ? `Class ${sent.grade} ` : ""}maths class has reached us.
        {sent.paper ? " We will look at the test paper before we talk." : ""} We will call you on the number you gave to fix a time.
      </p>
      <p>The first class is free. Online only, and no payment details are needed.</p>
    </>
  );
}
