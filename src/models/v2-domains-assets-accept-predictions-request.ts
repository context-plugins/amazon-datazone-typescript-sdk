import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceptChoiceSchema, type AcceptChoice } from "./accept-choice.js";
import { acceptRuleSchema, type AcceptRule } from "./accept-rule.js";

export type V2DomainsAssetsAcceptPredictionsRequest = {
  acceptRule?: AcceptRule;
  /**
   * Specifies the prediction (aka, the automatically generated piece of metadata) and the target
   * (for example, a column name) that can be accepted.
   */
  acceptChoices?: AcceptChoice[];
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsAssetsAcceptPredictionsRequestSchema: Schema<V2DomainsAssetsAcceptPredictionsRequest> =
  s.object<V2DomainsAssetsAcceptPredictionsRequest>(
    {
      acceptRule: s.optional(s.lazy(() => acceptRuleSchema)),
      acceptChoices: s.optional(s.array(s.lazy(() => acceptChoiceSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
