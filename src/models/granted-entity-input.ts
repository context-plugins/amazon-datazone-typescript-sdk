import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listingRevisionInputSchema, type ListingRevisionInput } from "./listing-revision-input.js";

/** Exactly one member is set. */
export type GrantedEntityInput = {
  listing?: ListingRevisionInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantedEntityInputSchema: Schema<GrantedEntityInput> = s.object<GrantedEntityInput>(
  {
    listing: s.optional(s.lazy(() => listingRevisionInputSchema)),
  },
  { additionalProperties: s.json() },
);
