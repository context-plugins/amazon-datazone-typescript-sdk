import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the metadata generation run type statistics. */
export const TypeMetadataGenerationRunTypeStat = {
  BusinessDescriptions: "BUSINESS_DESCRIPTIONS",
  BusinessNames: "BUSINESS_NAMES",
  BusinessGlossaryAssociations: "BUSINESS_GLOSSARY_ASSOCIATIONS",
} as const;
export type TypeMetadataGenerationRunTypeStat =
  | (typeof TypeMetadataGenerationRunTypeStat)[keyof typeof TypeMetadataGenerationRunTypeStat]
  | (string & {});

export const typeMetadataGenerationRunTypeStatSchema: EnumSchema<TypeMetadataGenerationRunTypeStat> =
  s.enumOf<TypeMetadataGenerationRunTypeStat>(TypeMetadataGenerationRunTypeStat);
