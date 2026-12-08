import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of metadata generation run. */
export const TypeAmazonDataZoneMetadataGenerationRunsApi = {
  BusinessDescriptions: "BUSINESS_DESCRIPTIONS",
  BusinessNames: "BUSINESS_NAMES",
  BusinessGlossaryAssociations: "BUSINESS_GLOSSARY_ASSOCIATIONS",
} as const;
export type TypeAmazonDataZoneMetadataGenerationRunsApi =
  | (typeof TypeAmazonDataZoneMetadataGenerationRunsApi)[keyof typeof TypeAmazonDataZoneMetadataGenerationRunsApi]
  | (string & {});

export const typeAmazonDataZoneMetadataGenerationRunsApiSchema: EnumSchema<TypeAmazonDataZoneMetadataGenerationRunsApi> =
  s.enumOf<TypeAmazonDataZoneMetadataGenerationRunsApi>(TypeAmazonDataZoneMetadataGenerationRunsApi);
