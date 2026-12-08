import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of this business glossary. */
export const StatusAmazonDataZoneGlossariesApi = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusAmazonDataZoneGlossariesApi =
  | (typeof StatusAmazonDataZoneGlossariesApi)[keyof typeof StatusAmazonDataZoneGlossariesApi]
  | (string & {});

export const statusAmazonDataZoneGlossariesApiSchema: EnumSchema<StatusAmazonDataZoneGlossariesApi> =
  s.enumOf<StatusAmazonDataZoneGlossariesApi>(StatusAmazonDataZoneGlossariesApi);
