import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listingStatusSchema, type ListingStatus } from "./listing-status.js";

export type AssetListingDetails = {
  /** The identifier of an asset published in an Amazon DataZone catalog. */
  listingId: string;
  /** The status of an asset published in an Amazon DataZone catalog. */
  listingStatus: ListingStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetListingDetailsSchema: Schema<AssetListingDetails> = s.object<AssetListingDetails>(
  {
    listingId: s.string(),
    listingStatus: listingStatusSchema,
  },
  { additionalProperties: s.json() },
);
