import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListingRevisionInput = {
  /** An identifier of revision to be made to an asset published in a Amazon DataZone catalog. */
  identifier: string;
  /** The details of a revision to be made to an asset published in a Amazon DataZone catalog. */
  revision: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listingRevisionInputSchema: Schema<ListingRevisionInput> = s.object<ListingRevisionInput>(
  {
    identifier: s.string(),
    revision: s.string(),
  },
  { additionalProperties: s.json() },
);
