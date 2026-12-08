import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscribedAssetListingSchema, type SubscribedAssetListing } from "./subscribed-asset-listing.js";
import {
  subscribedProductListingSchema,
  type SubscribedProductListing,
} from "./subscribed-product-listing.js";

/** Exactly one member is set. */
export type SubscribedListingItem = {
  assetListing?: SubscribedAssetListing;
  productListing?: SubscribedProductListing;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedListingItemSchema: Schema<SubscribedListingItem> = s.object<SubscribedListingItem>(
  {
    assetListing: s.optional(s.lazy(() => subscribedAssetListingSchema)),
    productListing: s.optional(s.lazy(() => subscribedProductListingSchema)),
  },
  { additionalProperties: s.json() },
);
