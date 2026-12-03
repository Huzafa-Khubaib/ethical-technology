import type Lenis from "lenis";

let current: Lenis | null = null;

export function bindLenis(instance: Lenis | null) {
  current = instance;
}

export function getLenis() {
  return current;
}

export function subscribeLenis(callback: () => void) {
  if (!current) return () => undefined;
  return current.on("scroll", callback);
}
