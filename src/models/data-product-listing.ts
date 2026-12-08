import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailedGlossaryTermSchema, type DetailedGlossaryTerm } from "./detailed-glossary-term.js";
import { listingSummarySchema, type ListingSummary } from "./listing-summary.js";

export type DataProductListing = {
  /** The ID of the data product listing. */
  dataProductId?: string;
  /** The revision of the data product listing. */
  dataProductRevision?: string;
  /** The timestamp at which the data product listing was created. */
  createdAt?: Date;
  /** The metadata forms of the data product listing. */
  forms?: string;
  /** The glossary terms of the data product listing. */
  glossaryTerms?: DetailedGlossaryTerm[];
  /** The ID of the owning project of the data product listing. */
  owningProjectId?: string;
  /** The data assets of the data product listing. */
  items?: ListingSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProductListingSchema: Schema<DataProductListing> = s.object<DataProductListing>(
  {
    dataProductId: s.optional(s.string()),
    dataProductRevision: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    forms: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.lazy(() => detailedGlossaryTermSchema))),
    owningProjectId: s.optional(s.string()),
    items: s.optional(s.array(s.lazy(() => listingSummarySchema))),
  },
  { additionalProperties: s.json() },
);
