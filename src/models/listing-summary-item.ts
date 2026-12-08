import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailedGlossaryTermSchema, type DetailedGlossaryTerm } from "./detailed-glossary-term.js";

export type ListingSummaryItem = {
  /** The ID of the data product listing. */
  listingId?: string;
  /** The revision of the data product listing. */
  listingRevision?: string;
  /** The glossary terms of the data product listing. */
  glossaryTerms?: DetailedGlossaryTerm[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listingSummaryItemSchema: Schema<ListingSummaryItem> = s.object<ListingSummaryItem>(
  {
    listingId: s.optional(s.string()),
    listingRevision: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.lazy(() => detailedGlossaryTermSchema))),
  },
  { additionalProperties: s.json() },
);
