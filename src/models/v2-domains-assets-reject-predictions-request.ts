import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rejectChoiceSchema, type RejectChoice } from "./reject-choice.js";
import { rejectRuleSchema, type RejectRule } from "./reject-rule.js";

export type V2DomainsAssetsRejectPredictionsRequest = {
  rejectRule?: RejectRule;
  /**
   * Specifies the prediction (aka, the automatically generated piece of metadata) and the target
   * (for example, a column name) that can be rejected.
   */
  rejectChoices?: RejectChoice[];
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsAssetsRejectPredictionsRequestSchema: Schema<V2DomainsAssetsRejectPredictionsRequest> =
  s.object<V2DomainsAssetsRejectPredictionsRequest>(
    {
      rejectRule: s.optional(s.lazy(() => rejectRuleSchema)),
      rejectChoices: s.optional(s.array(s.lazy(() => rejectChoiceSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
