import { describe, it, expect } from "vitest";
import { extractFileKey } from "./extractFileKey";

describe("extractFileKey", () => {
  it("gets the key from a design link", () => {
    expect(
      extractFileKey(
        "https://www.figma.com/design/ZiBH2WTjrmTycnS5s3fG5a/Hndff.tkn",
      ),
    ).toBe("ZiBH2WTjrmTycnS5s3fG5a");
  });

  it("returns null for a prototype link", () => {
    expect(
      extractFileKey(
        "https://www.figma.com/proto/ZiBH2WTjrmTycnS5s3fG5a/Hndff.tkn",
      ),
    ).toBeNull();
  });

  it("gets the key from a link with ?node-id= query parameter", () => {
    expect(
      extractFileKey(
        "https://www.figma.com/design/ZiBH2WTjrmTycnS5s3fG5a/Hndff.tkn?node-id=12-345",
      ),
    ).toBe("ZiBH2WTjrmTycnS5s3fG5a");
  });

  it("returns null for text that is not a URL at all", () => {
    expect(extractFileKey("just some plain text, not a url")).toBeNull();
  });

  it("gets the key from a legacy file link", () => {
    expect(
      extractFileKey(
        "https://www.figma.com/file/ZiBH2WTjrmTycnS5s3fG5a/Hndff.tkn",
      ),
    ).toBe("ZiBH2WTjrmTycnS5s3fG5a");
  });

  it("returns null for a non-Figma domain", () => {
    expect(
      extractFileKey(
        "https://www.notfigma.com/file/ZiBH2WTjrmTycnS5s3fG5a/Hndff.tkn",
      ),
    ).toBeNull();
  });
});
