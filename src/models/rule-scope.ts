import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetTypesForRuleSchema, type AssetTypesForRule } from "./asset-types-for-rule.js";
import { projectsForRuleSchema, type ProjectsForRule } from "./projects-for-rule.js";

export type RuleScope = {
  assetType?: AssetTypesForRule;
  /** The data product included in the rule scope. */
  dataProduct?: boolean;
  project?: ProjectsForRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleScopeSchema: Schema<RuleScope> = s.object<RuleScope>(
  {
    assetType: s.optional(s.lazy(() => assetTypesForRuleSchema)),
    dataProduct: s.optional(s.boolean()),
    project: s.optional(s.lazy(() => projectsForRuleSchema)),
  },
  { additionalProperties: s.json() },
);
