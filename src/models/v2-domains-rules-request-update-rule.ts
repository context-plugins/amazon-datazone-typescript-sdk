import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleDetailSchema, type RuleDetail } from "./rule-detail.js";
import { ruleScopeSchema, type RuleScope } from "./rule-scope.js";

export type V2DomainsRulesRequestUpdateRule = {
  /** The name of the rule. */
  name?: string;
  /** The description of the rule. */
  description?: string;
  scope?: RuleScope;
  /** Exactly one member is set. */
  detail?: RuleDetail;
  /** Specifies whether to update this rule in the child domain units. */
  includeChildDomainUnits?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsRulesRequestUpdateRuleSchema: Schema<V2DomainsRulesRequestUpdateRule> =
  s.object<V2DomainsRulesRequestUpdateRule>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      scope: s.optional(s.lazy(() => ruleScopeSchema)),
      detail: s.optional(s.lazy(() => ruleDetailSchema)),
      includeChildDomainUnits: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
