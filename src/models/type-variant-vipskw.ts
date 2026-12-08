import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeVariantVipskw = {
  BusinessDescriptions: "BUSINESS_DESCRIPTIONS",
  BusinessNames: "BUSINESS_NAMES",
  BusinessGlossaryAssociations: "BUSINESS_GLOSSARY_ASSOCIATIONS",
} as const;
export type TypeVariantVipskw = (typeof TypeVariantVipskw)[keyof typeof TypeVariantVipskw] | (string & {});

export const typeVariantVipskwSchema: EnumSchema<TypeVariantVipskw> =
  s.enumOf<TypeVariantVipskw>(TypeVariantVipskw);
