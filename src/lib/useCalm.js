/* True when the visitor asked for less motion, in the system or in the accessibility panel. */
export const isCalm = () =>
  typeof window !== "undefined" && (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("a11yp-motion"));
