import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of this business glossary term. */
export const StatusAmazonDataZoneGlossaryTermsApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusAmazonDataZoneGlossaryTermsApi =
  | (typeof StatusAmazonDataZoneGlossaryTermsApi)[keyof typeof StatusAmazonDataZoneGlossaryTermsApi]
  | (string & {});

export const statusAmazonDataZoneGlossaryTermsApiSchema: EnumSchema<StatusAmazonDataZoneGlossaryTermsApi> =
  s.enumOf<StatusAmazonDataZoneGlossaryTermsApi>(StatusAmazonDataZoneGlossaryTermsApi);
