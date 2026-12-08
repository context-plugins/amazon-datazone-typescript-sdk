import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the metadata generation run. */
export const TypeVariantXeozye = {
  BusinessDescriptions: "BUSINESS_DESCRIPTIONS",
  BusinessNames: "BUSINESS_NAMES",
  BusinessGlossaryAssociations: "BUSINESS_GLOSSARY_ASSOCIATIONS",
} as const;
export type TypeVariantXeozye = (typeof TypeVariantXeozye)[keyof typeof TypeVariantXeozye] | (string & {});

export const typeVariantXeozyeSchema: EnumSchema<TypeVariantXeozye> =
  s.enumOf<TypeVariantXeozye>(TypeVariantXeozye);
