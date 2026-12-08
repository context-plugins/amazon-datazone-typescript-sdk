import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Project profile status. */
export const StatusAmazonDataZoneProjectProfilesApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusAmazonDataZoneProjectProfilesApi =
  | (typeof StatusAmazonDataZoneProjectProfilesApi)[keyof typeof StatusAmazonDataZoneProjectProfilesApi]
  | (string & {});

export const statusAmazonDataZoneProjectProfilesApiSchema: EnumSchema<StatusAmazonDataZoneProjectProfilesApi> =
  s.enumOf<StatusAmazonDataZoneProjectProfilesApi>(StatusAmazonDataZoneProjectProfilesApi);
