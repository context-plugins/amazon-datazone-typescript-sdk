import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of an asset published in an Amazon DataZone catalog. */
export const ListingStatus = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type ListingStatus = (typeof ListingStatus)[keyof typeof ListingStatus] | (string & {});

export const listingStatusSchema: EnumSchema<ListingStatus> = s.enumOf<ListingStatus>(ListingStatus);
