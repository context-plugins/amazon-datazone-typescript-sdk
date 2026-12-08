import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListingRevision = {
  /** An identifier of a revision of an asset published in a Amazon DataZone catalog. */
  id: string;
  /** The details of a revision of an asset published in a Amazon DataZone catalog. */
  revision: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listingRevisionSchema: Schema<ListingRevision> = s.object<ListingRevision>(
  {
    id: s.string(),
    revision: s.string(),
  },
  { additionalProperties: s.json() },
);
