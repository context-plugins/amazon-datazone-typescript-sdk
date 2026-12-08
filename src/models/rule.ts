import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether you want to accept the top prediction for all targets or none. */
export const Rule = {
  All: "ALL",
  None: "NONE",
} as const;
export type Rule = (typeof Rule)[keyof typeof Rule] | (string & {});

export const ruleSchema: EnumSchema<Rule> = s.enumOf<Rule>(Rule);
