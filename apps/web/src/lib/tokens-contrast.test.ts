import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ADR-0037: every text role reaches 4.5:1 on every surface, in light, dark and high contrast.
const css = readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "styles", "tokens.css"), "utf8");

/** Reads `--token: light-dark(#light, #dark)` (or a single `#hex`) from the first block whose selector matches. */
function block(selector: string): Record<string, [string, string]> {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`no block ${selector}`);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  const out: Record<string, [string, string]> = {};
  for (const m of body.matchAll(/--([a-z0-9-]+):\s*light-dark\((#[0-9a-fA-F]{6}),\s*(#[0-9a-fA-F]{6})\)/g)) out[m[1] as string] = [(m[2] as string).toLowerCase(), (m[3] as string).toLowerCase()];
  for (const m of body.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6});/g)) out[m[1] as string] = [(m[2] as string).toLowerCase(), (m[2] as string).toLowerCase()];
  return out;
}

function luminance(hex: string): number {
  const channel = (offset: number): number => {
    const c = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const base = block(":root {");
const high = { ...base, ...block(':root[data-contrast="high"]') };
const surfaces = ["paper", "paper-sunk", "paper-float"];
const inks = ["text", "text-2", "text-3", "accent-ink", "agent", "good", "danger"];

describe("tokens.css contrast", () => {
  for (const [name, t] of [["normal", base], ["high contrast", high]] as const) {
    for (const [mode, i] of [["light", 0], ["dark", 1]] as const) {
      it(`text roles reach 4.5:1 on every surface: ${name}, ${mode}`, () => {
        for (const ink of inks) {
          for (const ground of surfaces) {
            const fg = t[ink]?.[i];
            const bg = t[ground]?.[i];
            expect(fg, `${ink} missing`).toMatch(/^#[0-9a-f]{6}$/);
            expect(bg, `${ground} missing`).toMatch(/^#[0-9a-f]{6}$/);
            const ratio = contrast(fg as string, bg as string);
            expect(ratio, `${name} ${mode}: ${ink} on ${ground} is ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(4.5);
          }
        }
      });
    }
  }

  it("text on the accent fill reaches 4.5:1", () => {
    const [accent] = base.accent as [string, string];
    const [on] = base["on-accent"] as [string, string];
    expect(contrast(on, accent)).toBeGreaterThanOrEqual(4.5);
  });
});
