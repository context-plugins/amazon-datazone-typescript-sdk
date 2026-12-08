import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target type of the rule. */
export const TargetType = {
  DomainUnit: "DOMAIN_UNIT",
} as const;
export type TargetType = (typeof TargetType)[keyof typeof TargetType] | (string & {});

export const targetTypeSchema: EnumSchema<TargetType> = s.enumOf<TargetType>(TargetType);
