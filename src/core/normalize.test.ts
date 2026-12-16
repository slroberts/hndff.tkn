import { describe, it, expect } from "vitest";
import { rgbaToHex } from "./normalize";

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
