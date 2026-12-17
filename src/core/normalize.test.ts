import { describe, it, expect } from "vitest";
import { rgbaToHex, colorDistance } from "./normalize";
import { parse } from "culori";

describe("rgbaToHex", () => {
  it("converts the Primary/500 blue from name-torture", () => {
    expect(rgbaToHex({ r: 0.231373, g: 0.356863, b: 0.858824, a: 1 })).toBe(
      "#3b5bdb",
    );
  });
  it("pads single-digit channels", () => {
    // black: each channel is 0, which converts to "0", not "00"
    expect(rgbaToHex({ r: 0, g: 0, b: 0, a: 1 })).toBe("#000000");
  });
  it("handles full channels", () => {
    expect(rgbaToHex({ r: 1, g: 1, b: 1, a: 1 })).toBe("#ffffff");
  });
  it("adds an alpha pair when the color is see-through", () => {
    // the card 1 shadow: black at 8%
    expect(rgbaToHex({ r: 0, g: 0, b: 0, a: 0.08 })).toBe("#00000014");
  });
  it("rounds rgb channel numbers", () => {
    expect(rgbaToHex({ r: 0.5, g: 0.5, b: 0.5, a: 1 })).toBe("#808080");
  });
  it("drops alpha when it rounds to fully opaque", () => {
    expect(rgbaToHex({ r: 0, g: 0, b: 0, a: 0.9985 })).toBe("#000000");
  });
});

// test-only helper: "#1a1a1a" → Rgba
const rgba = (hex: string) => {
  const c = parse(hex) as { r: number; g: number; b: number };
  return { r: c.r, g: c.g, b: c.b, a: 1 };
};

describe("colorDistance", () => {
  it("sees #1A1A1A and #1B1B1B as near-duplicates", () => {
    expect(colorDistance(rgba("#1a1a1a"), rgba("#1b1b1b"))).toBeLessThan(1.0);
  });
  it("keeps ramp steps apart", () => {
    expect(colorDistance(rgba("#f7f7f5"), rgba("#efefec"))).toBeGreaterThan(
      1.0,
    );
  });
  it("returns 0 for the same color", () => {
    expect(colorDistance(rgba("#3b5bdb"), rgba("#3b5bdb"))).toBeCloseTo(0);
  });
});
