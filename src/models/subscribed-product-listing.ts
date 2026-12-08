import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetInDataProductListingItemSchema,
  type AssetInDataProductListingItem,
} from "./asset-in-data-product-listing-item.js";
import { detailedGlossaryTermSchema, type DetailedGlossaryTerm } from "./detailed-glossary-term.js";

export type SubscribedProductListing = {
  /** The ID of the data product listing. */
  entityId?: string;
  /** The revision of the data product listing. */
  entityRevision?: string;
  /** The glossary terms of the data product listing. */
  glossaryTerms?: DetailedGlossaryTerm[];
  /** The name of the data product listing. */
  name?: string;
  /** The description of the data product listing. */
  description?: string;
  /** The data assets of the data product listing. */
  assetListings?: AssetInDataProductListingItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedProductListingSchema: Schema<SubscribedProductListing> =
  s.object<SubscribedProductListing>(
    {
      entityId: s.optional(s.string()),
      entityRevision: s.optional(s.string()),
      glossaryTerms: s.optional(s.array(s.lazy(() => detailedGlossaryTermSchema))),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      assetListings: s.optional(s.array(s.lazy(() => assetInDataProductListingItemSchema))),
    },
    { additionalProperties: s.json() },
  );
