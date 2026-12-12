import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

/** Pause / resume inertia scrolling (e.g. while a modal or bottom sheet is open). */
export function setScrollLocked(locked: boolean) {
  if (typeof document === "undefined") return;
  if (locked) {
    instance?.stop();
    document.documentElement.style.overflow = "hidden";
  } else {
    document.documentElement.style.overflow = "";
    instance?.start();
  }
}
