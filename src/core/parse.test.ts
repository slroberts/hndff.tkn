import { describe, it, expect } from "vitest";
import { collectColors, collectNodeIds } from "./parse";
import blank from "./__fixtures__/blank.json";
import nameTorture from "./__fixtures__/name-torture.json";

describe("collectNodeIds", () => {
  it("visits every node in the blank file", () => {
    expect(collectNodeIds(blank.document)).toEqual(["0:0", "0:1", "1:1"]);
  });

  it("visits every node in the name-torture file", () => {
    expect(collectNodeIds(nameTorture.document)).toHaveLength(8);
  });
});

describe("collectColors", () => {
  it("finds the Primary/500 fill on Swatch A with its style", () => {
    const colors = collectColors(nameTorture.document);
    expect(colors).toContainEqual({
      kind: "color",
      property: "fill",
      nodeId: "1:2",
      styleId: "2:1",
      value: { r: 0.231373, g: 0.356863, b: 0.858824, a: 1 },
      visible: true,
    });
  });

  it("finds every solid fill in the file", () => {
    expect(collectColors(nameTorture.document)).toHaveLength(5);
  });

  it("keeps hidden fills but marks them not visible", () => {
    const node = {
      id: "9:1",
      fills: [
        { type: "SOLID", visible: false, color: { r: 1, g: 0, b: 0, a: 1 } },
      ],
    };
    expect(collectColors(node)[0].visible).toBe(false);
  });

  it("multiplies color alpha by fill opacity", () => {
    const node = {
      id: "9:2",
      fills: [
        { type: "SOLID", opacity: 0.5, color: { r: 0, g: 0, b: 0, a: 0.5 } },
      ],
    };
    expect(collectColors(node)[0].value.a).toBeCloseTo(0.25);
  });
});
