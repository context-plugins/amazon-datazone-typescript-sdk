import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailedGlossaryTermSchema, type DetailedGlossaryTerm } from "./detailed-glossary-term.js";
import {
  timeSeriesDataPointSummaryFormOutputSchema,
  type TimeSeriesDataPointSummaryFormOutput,
} from "./time-series-data-point-summary-form-output.js";

export type AssetListing = {
  /** The identifier of an asset published in an Amazon DataZone catalog. */
  assetId?: string;
  /** The revision of an asset published in an Amazon DataZone catalog. */
  assetRevision?: string;
  /** The type of an asset published in an Amazon DataZone catalog. */
  assetType?: string;
  /** The timestamp of when an asset published in an Amazon DataZone catalog was created. */
  createdAt?: Date;
  /** The metadata forms attached to an asset published in an Amazon DataZone catalog. */
  forms?: string;
  /** The latest time series data points forms included in the additional attributes of an asset. */
  latestTimeSeriesDataPointForms?: TimeSeriesDataPointSummaryFormOutput[];
  /** The glossary terms attached to an asset published in an Amazon DataZone catalog. */
  glossaryTerms?: DetailedGlossaryTerm[];
  /** The restricted glossary terms associated with an asset. */
  governedGlossaryTerms?: DetailedGlossaryTerm[];
  /**
   * The identifier of the project where an asset published in an Amazon DataZone catalog exists.
   */
  owningProjectId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetListingSchema: Schema<AssetListing> = s.object<AssetListing>(
  {
    assetId: s.optional(s.string()),
    assetRevision: s.optional(s.string()),
    assetType: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    forms: s.optional(s.string()),
    latestTimeSeriesDataPointForms: s.optional(
      s.array(s.lazy(() => timeSeriesDataPointSummaryFormOutputSchema)),
    ),
    glossaryTerms: s.optional(s.array(s.lazy(() => detailedGlossaryTermSchema))),
    governedGlossaryTerms: s.optional(s.array(s.lazy(() => detailedGlossaryTermSchema))),
    owningProjectId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
