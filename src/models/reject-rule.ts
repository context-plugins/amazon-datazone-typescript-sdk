import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleRejectRuleSchema, type RuleRejectRule } from "./rule-reject-rule.js";

export type RejectRule = {
  /** Specifies whether you want to reject the top prediction for all targets or none. */
  rule?: RuleRejectRule;
  /** The confidence score that specifies the condition at which a prediction can be rejected. */
  threshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectRuleSchema: Schema<RejectRule> = s.object<RejectRule>(
  {
    rule: s.optional(s.lazy(() => ruleRejectRuleSchema)),
    threshold: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
