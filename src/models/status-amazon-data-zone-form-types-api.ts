import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the metadata form type. */
export const StatusAmazonDataZoneFormTypesApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusAmazonDataZoneFormTypesApi =
  | (typeof StatusAmazonDataZoneFormTypesApi)[keyof typeof StatusAmazonDataZoneFormTypesApi]
  | (string & {});

export const statusAmazonDataZoneFormTypesApiSchema: EnumSchema<StatusAmazonDataZoneFormTypesApi> =
  s.enumOf<StatusAmazonDataZoneFormTypesApi>(StatusAmazonDataZoneFormTypesApi);
