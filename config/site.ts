/**
 * Everything that changes per deployment lives here.
 * Leave a value empty and the page hides whatever depends on it.
 */
export const site = {
  name: "FearLess Maths",
  promise: "Confidence first, marks follow.",
  title: "One-to-One Maths Classes, Class 5 to 10",
  description:
    "Maths marks slipping? Live one-to-one online classes for Class 5 to 10. We find the missing idea, rebuild it, then practise the school chapter. The first class is free.",
  /** Full address once the domain is bought, e.g. "https://fearlessmaths.in" */
  url: "",
  /**
   * The booking form (with any test paper photo) is emailed here through formsubmit.co (free, no account).
   * The first booking sends an "Activate Form" email to this address: click it once, and bookings arrive from then on.
   * After activating, FormSubmit also gives a random code you can put here instead of the address, to keep it away from spam bots.
   * Leave empty to hide the form.
   */
  bookingTo: "princit10@gmail.com",
  /** Gets a copy of every booking. Separate more addresses with commas. */
  bookingCc: "adarshshukladevloper@gmail.com",
  /** Shown in "Your teacher". Leave empty to stay unnamed. */
  tutorName: "",
} as const;
