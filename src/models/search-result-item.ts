import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetListingItemSchema, type AssetListingItem } from "./asset-listing-item.js";
import { dataProductListingItemSchema, type DataProductListingItem } from "./data-product-listing-item.js";

/** Exactly one member is set. */
export type SearchResultItem = {
  assetListing?: AssetListingItem;
  dataProductListing?: DataProductListingItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResultItemSchema: Schema<SearchResultItem> = s.object<SearchResultItem>(
  {
    assetListing: s.optional(s.lazy(() => assetListingItemSchema)),
    dataProductListing: s.optional(s.lazy(() => dataProductListingItemSchema)),
  },
  { additionalProperties: s.json() },
);
