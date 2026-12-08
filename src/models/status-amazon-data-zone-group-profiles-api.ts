import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the group profile. */
export const StatusAmazonDataZoneGroupProfilesApi = {
  Assigned: "ASSIGNED",
  NotAssigned: "NOT_ASSIGNED",
} as const;
export type StatusAmazonDataZoneGroupProfilesApi =
  | (typeof StatusAmazonDataZoneGroupProfilesApi)[keyof typeof StatusAmazonDataZoneGroupProfilesApi]
  | (string & {});

export const statusAmazonDataZoneGroupProfilesApiSchema: EnumSchema<StatusAmazonDataZoneGroupProfilesApi> =
  s.enumOf<StatusAmazonDataZoneGroupProfilesApi>(StatusAmazonDataZoneGroupProfilesApi);
