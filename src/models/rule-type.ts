import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the rule. */
export const RuleType = {
  MetadataFormEnforcement: "METADATA_FORM_ENFORCEMENT",
  GlossaryTermEnforcement: "GLOSSARY_TERM_ENFORCEMENT",
} as const;
export type RuleType = (typeof RuleType)[keyof typeof RuleType] | (string & {});

export const ruleTypeSchema: EnumSchema<RuleType> = s.enumOf<RuleType>(RuleType);
