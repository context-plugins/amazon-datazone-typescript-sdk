import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listingItemSchema, type ListingItem } from "./listing-item.js";
import { statusGetListingOutputSchema, type StatusGetListingOutput } from "./status-get-listing-output.js";

export type GetListingOutput = {
  /** The ID of the Amazon DataZone domain. */
  domainId: string;
  /** The ID of the listing. */
  id: string;
  /** The revision of a listing. */
  listingRevision: string;
  /** The timestamp of when the listing was created. */
  createdAt?: Date;
  /** The timestamp of when the listing was updated. */
  updatedAt?: Date;
  /** The Amazon DataZone user who created the listing. */
  createdBy?: string;
  /** The Amazon DataZone user who updated the listing. */
  updatedBy?: string;
  /** Exactly one member is set. */
  item?: ListingItem;
  /** The name of the listing. */
  name?: string;
  /** The description of the listing. */
  description?: string;
  /** The status of the listing. */
  status?: StatusGetListingOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getListingOutputSchema: Schema<GetListingOutput> = s.object<GetListingOutput>(
  {
    domainId: s.string(),
    id: s.string(),
    listingRevision: s.string(),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedBy: s.optional(s.string()),
    item: s.optional(s.lazy(() => listingItemSchema)),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGetListingOutputSchema)),
  },
  { additionalProperties: s.json() },
);
