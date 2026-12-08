import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RuleTypeListRules = {
  MetadataFormEnforcement: "METADATA_FORM_ENFORCEMENT",
  GlossaryTermEnforcement: "GLOSSARY_TERM_ENFORCEMENT",
} as const;
export type RuleTypeListRules = (typeof RuleTypeListRules)[keyof typeof RuleTypeListRules] | (string & {});

export const ruleTypeListRulesSchema: EnumSchema<RuleTypeListRules> =
  s.enumOf<RuleTypeListRules>(RuleTypeListRules);
