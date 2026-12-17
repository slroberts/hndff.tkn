import { differenceEuclidean } from "culori";
import type { Rgba } from "./types";

export function rgbaToHex(color: Rgba): string {
  const rgb = [color.r, color.g, color.b];
  const alpha = color.a;
  const rgba = [...rgb, alpha];

  const channels = Math.round(alpha * 255) === 255 ? rgb : rgba;

  return `#${channels
    .map((value) =>
      Math.round(value * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

const distance = differenceEuclidean("oklch");

export function colorDistance(a: Rgba, b: Rgba): number {
  return (
    distance(
      { mode: "rgb", r: a.r, g: a.g, b: a.b },
      { mode: "rgb", r: b.r, g: b.g, b: b.b },
    ) * 100
  );
}
