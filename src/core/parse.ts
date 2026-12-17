import type { FigmaNode, RawColor } from "./types";

export function collectNodeIds(node: FigmaNode): string[] {
  const ids = [node.id];

  for (const child of node.children ?? []) {
    ids.push(...collectNodeIds(child));
  }

  return ids;
}

export function collectColors(node: FigmaNode): RawColor[] {
  const found: RawColor[] = [];

  for (const fill of node.fills ?? []) {
    if (fill.type !== "SOLID" || !fill.color) continue;

    found.push({
      kind: "color",
      property: "fill",
      nodeId: node.id,
      styleId: node.styles?.fill ?? null,
      value: {
        r: fill.color.r,
        g: fill.color.g,
        b: fill.color.b,
        a: fill.color.a * (fill.opacity ?? 1),
      },
      visible: fill.visible !== false,
    });
  }

  for (const child of node.children ?? []) {
    found.push(...collectColors(child));
  }
  return found;
}
