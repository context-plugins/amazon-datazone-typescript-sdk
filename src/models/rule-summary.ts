import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonDataZoneOperationsApiSchema,
  type ActionAmazonDataZoneOperationsApi,
} from "./action-amazon-data-zone-operations-api.js";
import { ruleScopeSchema, type RuleScope } from "./rule-scope.js";
import { ruleTargetSchema, type RuleTarget } from "./rule-target.js";
import { ruleTypeSchema, type RuleType } from "./rule-type.js";
import { targetTypeSchema, type TargetType } from "./target-type.js";

export type RuleSummary = {
  /** The ID of the rule. */
  identifier?: string;
  /** The revision of the rule. */
  revision?: string;
  /** The type of the rule. */
  ruleType?: RuleType;
  /** The name of the rule. */
  name?: string;
  /** The target type of the rule. */
  targetType?: TargetType;
  /** Exactly one member is set. */
  target?: RuleTarget;
  /** The action of the rule. */
  action?: ActionAmazonDataZoneOperationsApi;
  scope?: RuleScope;
  /** The timestamp at which the rule was last updated. */
  updatedAt?: Date;
  /** The timestamp at which the rule was last updated. */
  lastUpdatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSummarySchema: Schema<RuleSummary> = s.object<RuleSummary>(
  {
    identifier: s.optional(s.string()),
    revision: s.optional(s.string()),
    ruleType: s.optional(s.lazy(() => ruleTypeSchema)),
    name: s.optional(s.string()),
    targetType: s.optional(s.lazy(() => targetTypeSchema)),
    target: s.optional(s.lazy(() => ruleTargetSchema)),
    action: s.optional(s.lazy(() => actionAmazonDataZoneOperationsApiSchema)),
    scope: s.optional(s.lazy(() => ruleScopeSchema)),
    updatedAt: s.optional(s.dateTime()),
    lastUpdatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
