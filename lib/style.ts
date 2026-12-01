import type { CSSProperties } from "react";

/** Sets the --d custom property used by the .rise and .settle entrance animations. */
export function delay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}
