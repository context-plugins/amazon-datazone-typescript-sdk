import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the status of the listing. */
export const StatusAmazonDataZoneListingsApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAmazonDataZoneListingsApi =
  | (typeof StatusAmazonDataZoneListingsApi)[keyof typeof StatusAmazonDataZoneListingsApi]
  | (string & {});

export const statusAmazonDataZoneListingsApiSchema: EnumSchema<StatusAmazonDataZoneListingsApi> =
  s.enumOf<StatusAmazonDataZoneListingsApi>(StatusAmazonDataZoneListingsApi);
