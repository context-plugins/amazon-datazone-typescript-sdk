import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the asset filter. */
export const StatusAmazonDataZoneFiltersApi = {
  Valid: "VALID",
  Invalid: "INVALID",
} as const;
export type StatusAmazonDataZoneFiltersApi =
  | (typeof StatusAmazonDataZoneFiltersApi)[keyof typeof StatusAmazonDataZoneFiltersApi]
  | (string & {});

export const statusAmazonDataZoneFiltersApiSchema: EnumSchema<StatusAmazonDataZoneFiltersApi> =
  s.enumOf<StatusAmazonDataZoneFiltersApi>(StatusAmazonDataZoneFiltersApi);
