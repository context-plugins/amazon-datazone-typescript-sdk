import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TargetTypeListRules = {
  DomainUnit: "DOMAIN_UNIT",
} as const;
export type TargetTypeListRules =
  | (typeof TargetTypeListRules)[keyof typeof TargetTypeListRules]
  | (string & {});

export const targetTypeListRulesSchema: EnumSchema<TargetTypeListRules> =
  s.enumOf<TargetTypeListRules>(TargetTypeListRules);
