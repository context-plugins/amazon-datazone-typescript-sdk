import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataProductListingItemAdditionalAttributesSchema,
  type DataProductListingItemAdditionalAttributes,
} from "./data-product-listing-item-additional-attributes.js";
import { detailedGlossaryTermSchema, type DetailedGlossaryTerm } from "./detailed-glossary-term.js";
import { listingSummaryItemSchema, type ListingSummaryItem } from "./listing-summary-item.js";

export type DataProductListingItem = {
  /** The ID of the listing. */
  listingId?: string;
  /** The revision of the listing. */
  listingRevision?: string;
  /** The name of the asset of the data product. */
  name?: string;
  /** The entity ID of the asset of the asset of the data product. */
  entityId?: string;
  /** The revision of the asset of the asset of the data product. */
  entityRevision?: string;
  /** The description of the asset of the asset of the data product. */
  description?: string;
  /** The timestamp at which the asset of the data product listing was created. */
  createdAt?: Date;
  /** The timestamp at which the listing was created. */
  listingCreatedBy?: string;
  /** The user who updated the listing. */
  listingUpdatedBy?: string;
  /** The glossary terms of the asset of the asset of the data product. */
  glossaryTerms?: DetailedGlossaryTerm[];
  /** The ID of the owning project of the asset of the data product. */
  owningProjectId?: string;
  additionalAttributes?: DataProductListingItemAdditionalAttributes;
  /** The data of the asset of the data product. */
  items?: ListingSummaryItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProductListingItemSchema: Schema<DataProductListingItem> = s.object<DataProductListingItem>(
  {
    listingId: s.optional(s.string()),
    listingRevision: s.optional(s.string()),
    name: s.optional(s.string()),
    entityId: s.optional(s.string()),
    entityRevision: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    listingCreatedBy: s.optional(s.string()),
    listingUpdatedBy: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.lazy(() => detailedGlossaryTermSchema))),
    owningProjectId: s.optional(s.string()),
    additionalAttributes: s.optional(s.lazy(() => dataProductListingItemAdditionalAttributesSchema)),
    items: s.optional(s.array(s.lazy(() => listingSummaryItemSchema))),
  },
  { additionalProperties: s.json() },
);
