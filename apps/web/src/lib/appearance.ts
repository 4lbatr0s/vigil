export type Theme = "system" | "light" | "dark";
export type TextSize = "small" | "medium" | "large";
export type Contrast = "normal" | "high";
export type Appearance = { theme: Theme; size: TextSize; contrast: Contrast };

export const DEFAULT_APPEARANCE: Appearance = { theme: "system", size: "medium", contrast: "normal" };
/** The prose font size per choice, in px (medium is the design's 15, ADR-0037). */
export const PROSE_PX: Record<TextSize, number> = { small: 14, medium: 15, large: 17 };

const KEY = "vigil.appearance";

/** Reads whatever was stored and keeps only valid values, so a damaged entry never breaks the page. */
export function parseAppearance(raw: string | null): Appearance {
  if (raw === null) return DEFAULT_APPEARANCE;
  try {
    const v = JSON.parse(raw) as Partial<Appearance> | null;
    return {
      theme: v?.theme === "light" || v?.theme === "dark" ? v.theme : "system",
      size: v?.size === "small" || v?.size === "large" ? v.size : "medium",
      contrast: v?.contrast === "high" ? "high" : "normal",
    };
  } catch {
    return DEFAULT_APPEARANCE;
  }
}

export function loadAppearance(): Appearance {
  try {
    return parseAppearance(localStorage.getItem(KEY));
  } catch {
    return DEFAULT_APPEARANCE;
  }
}

export function saveAppearance(a: Appearance): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(a));
  } catch {
    // A blocked store only means the choice is not remembered.
  }
}

/** Puts the choice on the page: `data-theme` for an explicit theme (system leaves it to the browser), `data-contrast` for high contrast (ADR-0037) and the prose size token. */
export function applyAppearance(a: Appearance, root: HTMLElement = document.documentElement): void {
  if (a.theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", a.theme);
  if (a.contrast === "high") root.setAttribute("data-contrast", "high");
  else root.removeAttribute("data-contrast");
  if (a.size === "medium") root.style.removeProperty("--text-prose");
  else root.style.setProperty("--text-prose", `${PROSE_PX[a.size]}px`);
}
