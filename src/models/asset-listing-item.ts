import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetListingItemAdditionalAttributesSchema,
  type AssetListingItemAdditionalAttributes,
} from "./asset-listing-item-additional-attributes.js";
import { detailedGlossaryTermSchema, type DetailedGlossaryTerm } from "./detailed-glossary-term.js";

export type AssetListingItem = {
  /** The identifier of the listing (asset published in Amazon DataZone catalog). */
  listingId?: string;
  /** The revision of the listing (asset published in Amazon DataZone catalog). */
  listingRevision?: string;
  /** The name of the inventory asset. */
  name?: string;
  /** The identifier of the inventory asset. */
  entityId?: string;
  /** The revision of the inventory asset. */
  entityRevision?: string;
  /** The type of the inventory asset. */
  entityType?: string;
  /** The description of an asset published in an Amazon DataZone catalog. */
  description?: string;
  /** The timestamp of when an asset published in an Amazon DataZone catalog was created. */
  createdAt?: Date;
  /** The Amazon DataZone user who created the listing. */
  listingCreatedBy?: string;
  /** The Amazon DataZone user who updated the listing. */
  listingUpdatedBy?: string;
  /** Glossary terms attached to the inventory asset. */
  glossaryTerms?: DetailedGlossaryTerm[];
  /** The restricted glossary terms associated with an asset. */
  governedGlossaryTerms?: DetailedGlossaryTerm[];
  /** The identifier of the project that owns the inventory asset. */
  owningProjectId?: string;
  additionalAttributes?: AssetListingItemAdditionalAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetListingItemSchema: Schema<AssetListingItem> = s.object<AssetListingItem>(
  {
    listingId: s.optional(s.string()),
    listingRevision: s.optional(s.string()),
    name: s.optional(s.string()),
    entityId: s.optional(s.string()),
    entityRevision: s.optional(s.string()),
    entityType: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    listingCreatedBy: s.optional(s.string()),
    listingUpdatedBy: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.lazy(() => detailedGlossaryTermSchema))),
    governedGlossaryTerms: s.optional(s.array(s.lazy(() => detailedGlossaryTermSchema))),
    owningProjectId: s.optional(s.string()),
    additionalAttributes: s.optional(s.lazy(() => assetListingItemAdditionalAttributesSchema)),
  },
  { additionalProperties: s.json() },
);
