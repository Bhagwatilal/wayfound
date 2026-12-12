import type { CSSProperties } from "react";

/** Allows CSS custom properties (e.g. --w) in React style objects. */
export const vars = (o: Record<string, string | number>) => o as unknown as CSSProperties;
