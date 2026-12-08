import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type AcceptRule = {
  /** Specifies whether you want to accept the top prediction for all targets or none. */
  rule?: Rule;
  /** The confidence score that specifies the condition at which a prediction can be accepted. */
  threshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptRuleSchema: Schema<AcceptRule> = s.object<AcceptRule>(
  {
    rule: s.optional(s.lazy(() => ruleSchema)),
    threshold: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
