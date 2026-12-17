import type { FigmaNode } from "./types";

export function collectNodeIds(node: FigmaNode): string[] {
  const ids = [node.id];

  for (const child of node.children ?? []) {
    ids.push(...collectNodeIds(child));
  }

  return ids;
}
