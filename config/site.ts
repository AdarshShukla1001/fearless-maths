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
   * Show the booking form. Bookings (with any test paper) go to Netlify Forms, so the form only works on the Netlify site.
   * Who gets the emails is set in Netlify, not here: Project configuration > Notifications > Emails and webhooks >
   * Form submission notifications > Add notification > Email notification, once for each inbox:
   * princit10@gmail.com and adarshshukladevloper@gmail.com.
   */
  bookings: true,
  /** Shown in "Your teacher". Leave empty to stay unnamed. */
  tutorName: "",
} as const;
