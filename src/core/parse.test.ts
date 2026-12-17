import { describe, it, expect } from "vitest";
import { collectNodeIds } from "./parse";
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
