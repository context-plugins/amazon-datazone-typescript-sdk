import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the data source run. */
export const TypeAmazonDataZoneRunsApi = {
  Prioritized: "PRIORITIZED",
  Scheduled: "SCHEDULED",
} as const;
export type TypeAmazonDataZoneRunsApi =
  | (typeof TypeAmazonDataZoneRunsApi)[keyof typeof TypeAmazonDataZoneRunsApi]
  | (string & {});

export const typeAmazonDataZoneRunsApiSchema: EnumSchema<TypeAmazonDataZoneRunsApi> =
  s.enumOf<TypeAmazonDataZoneRunsApi>(TypeAmazonDataZoneRunsApi);
