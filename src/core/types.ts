// Types for the parser's output: one RawValue per value found on a layer.
// The parser records what Figma gives it. Converting, merging and naming
// happen in later steps, so nothing here is final.

/** A Figma color: each channel is 0–1, not 0–255. */
export type Rgba = { r: number; g: number; b: number; a: number };

/** Where on the layer the value was used. */
export type Property =
  "fill" | "stroke" | "gap" | "padding" | "radius" | "text" | "effect";

/** Fields every RawValue has, whatever its kind. */
type RawBase = {
  property: Property;
  /** The layer it came from, e.g. "1:6". */
  nodeId: string;
  /** The style the layer uses for this value, or null if it's raw. */
  styleId: string | null;
};

export type RawColor = RawBase & {
  kind: "color";
  value: Rgba;
  /** False if the designer hid this fill or stroke. Kept, but defaults to Off. */
  visible: boolean;
};

export type RawDimension = RawBase & {
  kind: "dimension";
  /** In px, as Figma gives it. */
  value: number;
};

export type RawTypography = RawBase & {
  kind: "typography";
  value: {
    fontFamily: string;
    fontWeight: number;
    fontSize: number;
    lineHeightPx: number;
    letterSpacing: number;
  };
};

export type RawShadow = RawBase & {
  kind: "shadow";
  value: {
    type: "DROP_SHADOW" | "INNER_SHADOW";
    color: Rgba;
    offset: { x: number; y: number };
    /** Figma calls blur "radius". */
    radius: number;
    /** Figma leaves this out when it is 0. */
    spread?: number;
    /** False if the designer hid this shadow. Kept, but defaults to Off. */
    visible: boolean;
  };
};

/** One value the parser found. Check `kind` to know which shape you have. */
export type RawValue = RawColor | RawDimension | RawTypography | RawShadow;

/** The parts of a Figma node the parser reads. More fields get added as we need them. */
export type FigmaNode = {
  id: string;
  children?: FigmaNode[];
  fills?: { type: string; visible?: boolean; color?: Rgba; opacity?: number }[];
  styles?: { fill?: string };
};
