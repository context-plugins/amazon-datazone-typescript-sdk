import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonDataZoneOperationsApiSchema,
  type ActionAmazonDataZoneOperationsApi,
} from "./action-amazon-data-zone-operations-api.js";
import { ruleDetailSchema, type RuleDetail } from "./rule-detail.js";
import { ruleScopeSchema, type RuleScope } from "./rule-scope.js";
import { ruleTargetSchema, type RuleTarget } from "./rule-target.js";
import { ruleTypeSchema, type RuleType } from "./rule-type.js";
import { targetTypeSchema, type TargetType } from "./target-type.js";

export type GetRuleOutput = {
  /** The ID of the rule. */
  identifier: string;
  /** The revision of the rule. */
  revision: string;
  /** The name of the rule. */
  name: string;
  /** The type of the rule. */
  ruleType: RuleType;
  /** Exactly one member is set. */
  target: RuleTarget;
  /** The action of the rule. */
  action: ActionAmazonDataZoneOperationsApi;
  scope: RuleScope;
  /** Exactly one member is set. */
  detail: RuleDetail;
  /** The target type of the rule. */
  targetType?: TargetType;
  /** The description of the rule. */
  description?: string;
  /** The timestamp at which the rule was created. */
  createdAt: Date;
  /** The timestamp at which the rule was last updated. */
  updatedAt: Date;
  /** The user who created the rule. */
  createdBy: string;
  /** The timestamp at which the rule was last updated. */
  lastUpdatedBy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRuleOutputSchema: Schema<GetRuleOutput> = s.object<GetRuleOutput>(
  {
    identifier: s.string(),
    revision: s.string(),
    name: s.string(),
    ruleType: ruleTypeSchema,
    target: ruleTargetSchema,
    action: actionAmazonDataZoneOperationsApiSchema,
    scope: ruleScopeSchema,
    detail: ruleDetailSchema,
    targetType: s.optional(s.lazy(() => targetTypeSchema)),
    description: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    createdBy: s.string(),
    lastUpdatedBy: s.string(),
  },
  { additionalProperties: s.json() },
);
