import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listingRevisionSchema, type ListingRevision } from "./listing-revision.js";

/** Exactly one member is set. */
export type GrantedEntity = {
  listing?: ListingRevision;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantedEntitySchema: Schema<GrantedEntity> = s.object<GrantedEntity>(
  {
    listing: s.optional(s.lazy(() => listingRevisionSchema)),
  },
  { additionalProperties: s.json() },
);
