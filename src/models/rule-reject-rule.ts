import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether you want to reject the top prediction for all targets or none. */
export const RuleRejectRule = {
  All: "ALL",
  None: "NONE",
} as const;
export type RuleRejectRule = (typeof RuleRejectRule)[keyof typeof RuleRejectRule] | (string & {});

export const ruleRejectRuleSchema: EnumSchema<RuleRejectRule> = s.enumOf<RuleRejectRule>(RuleRejectRule);
