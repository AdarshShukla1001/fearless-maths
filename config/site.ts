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
  /** Country code and number, digits only. */
  whatsapp: "917651848582",
  /** Shown in "Your teacher". Leave empty to stay unnamed. */
  tutorName: "",
} as const;

export function whatsappLink(message: string): string | null {
  const number: string = site.whatsapp;
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
}

/** 91XXXXXXXXXX -> +91 XXXXX XXXXX */
export const whatsappDisplay = site.whatsapp.replace(/^91(\d{5})(\d{5})$/, "+91 $1 $2");
