import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonDataZoneOperationsApiSchema,
  type ActionAmazonDataZoneOperationsApi,
} from "./action-amazon-data-zone-operations-api.js";
import { ruleDetailSchema, type RuleDetail } from "./rule-detail.js";
import { ruleScopeSchema, type RuleScope } from "./rule-scope.js";
import { ruleTargetSchema, type RuleTarget } from "./rule-target.js";

export type V2DomainsRulesRequest = {
  /** The name of the rule. */
  name: string;
  /** Exactly one member is set. */
  target: RuleTarget;
  /** The action of the rule. */
  action: ActionAmazonDataZoneOperationsApi;
  scope: RuleScope;
  /** Exactly one member is set. */
  detail: RuleDetail;
  /** The description of the rule. */
  description?: string;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsRulesRequestSchema: Schema<V2DomainsRulesRequest> = s.object<V2DomainsRulesRequest>(
  {
    name: s.string(),
    target: ruleTargetSchema,
    action: actionAmazonDataZoneOperationsApiSchema,
    scope: ruleScopeSchema,
    detail: ruleDetailSchema,
    description: s.optional(s.string()),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
