import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EntityTypeAssetListing = {
  Asset: "ASSET",
  Listing: "LISTING",
} as const;
export type EntityTypeAssetListing =
  | (typeof EntityTypeAssetListing)[keyof typeof EntityTypeAssetListing]
  | (string & {});

export const entityTypeAssetListingSchema: EnumSchema<EntityTypeAssetListing> =
  s.enumOf<EntityTypeAssetListing>(EntityTypeAssetListing);
