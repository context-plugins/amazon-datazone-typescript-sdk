import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetListingSchema, type AssetListing } from "./asset-listing.js";
import { dataProductListingSchema, type DataProductListing } from "./data-product-listing.js";

/** Exactly one member is set. */
export type ListingItem = {
  assetListing?: AssetListing;
  dataProductListing?: DataProductListing;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listingItemSchema: Schema<ListingItem> = s.object<ListingItem>(
  {
    assetListing: s.optional(s.lazy(() => assetListingSchema)),
    dataProductListing: s.optional(s.lazy(() => dataProductListingSchema)),
  },
  { additionalProperties: s.json() },
);
