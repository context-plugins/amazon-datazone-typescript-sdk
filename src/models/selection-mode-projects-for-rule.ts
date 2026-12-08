import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The selection mode of the rule. */
export const SelectionModeProjectsForRule = {
  All: "ALL",
  Specific: "SPECIFIC",
} as const;
export type SelectionModeProjectsForRule =
  | (typeof SelectionModeProjectsForRule)[keyof typeof SelectionModeProjectsForRule]
  | (string & {});

export const selectionModeProjectsForRuleSchema: EnumSchema<SelectionModeProjectsForRule> =
  s.enumOf<SelectionModeProjectsForRule>(SelectionModeProjectsForRule);
