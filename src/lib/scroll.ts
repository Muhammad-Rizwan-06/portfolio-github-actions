import type Lenis from "lenis";

let lenis: Lenis | null = null;

export const registerLenis = (instance: Lenis | null) => {
  lenis = instance;
};

const NAV_OFFSET = -72;

/** Smoothly scroll to a section by id, using Lenis when it is running. */
export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset: id === "hero" ? 0 : NAV_OFFSET });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + (id === "hero" ? 0 : NAV_OFFSET);
    window.scrollTo({ top, behavior: "smooth" });
  }
};

export const scrollToTop = () => {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
};
