import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The selection mode for the rule. */
export const SelectionMode = {
  All: "ALL",
  Specific: "SPECIFIC",
} as const;
export type SelectionMode = (typeof SelectionMode)[keyof typeof SelectionMode] | (string & {});

export const selectionModeSchema: EnumSchema<SelectionMode> = s.enumOf<SelectionMode>(SelectionMode);
