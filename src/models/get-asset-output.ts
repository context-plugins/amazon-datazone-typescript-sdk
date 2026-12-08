import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetListingDetailsSchema, type AssetListingDetails } from "./asset-listing-details.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import {
  timeSeriesDataPointSummaryFormOutputSchema,
  type TimeSeriesDataPointSummaryFormOutput,
} from "./time-series-data-point-summary-form-output.js";

export type GetAssetOutput = {
  /** The ID of the asset. */
  id: string;
  /** The name of the asset. */
  name: string;
  /** The ID of the asset type. */
  typeIdentifier: string;
  /** The revision of the asset type. */
  typeRevision: string;
  /** The external ID of the asset. */
  externalIdentifier?: string;
  /** The revision of the asset. */
  revision: string;
  /** The description of the Amazon DataZone asset. */
  description?: string;
  /** The timestamp of when the asset was created. */
  createdAt?: Date;
  /** The Amazon DataZone user who created the asset. */
  createdBy?: string;
  /** The timestamp of when the first revision of the asset was created. */
  firstRevisionCreatedAt?: Date;
  /** The Amazon DataZone user who created the first revision of the asset. */
  firstRevisionCreatedBy?: string;
  /** The business glossary terms attached to the asset. */
  glossaryTerms?: string[];
  /** The restricted glossary terms attached to an asset. */
  governedGlossaryTerms?: string[];
  /** The ID of the project that owns the asset. */
  owningProjectId: string;
  /** The ID of the Amazon DataZone domain to which the asset belongs. */
  domainId: string;
  listing?: AssetListingDetails;
  /** The metadata forms attached to the asset. */
  formsOutput: FormOutput[];
  /** The read-only metadata forms attached to the asset. */
  readOnlyFormsOutput?: FormOutput[];
  /** The latest data point that was imported into the time series form for the asset. */
  latestTimeSeriesDataPointFormsOutput?: TimeSeriesDataPointSummaryFormOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssetOutputSchema: Schema<GetAssetOutput> = s.object<GetAssetOutput>(
  {
    id: s.string(),
    name: s.string(),
    typeIdentifier: s.string(),
    typeRevision: s.string(),
    externalIdentifier: s.optional(s.string()),
    revision: s.string(),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    firstRevisionCreatedAt: s.optional(s.dateTime()),
    firstRevisionCreatedBy: s.optional(s.string()),
    glossaryTerms: s.optional(s.array(s.string())),
    governedGlossaryTerms: s.optional(s.array(s.string())),
    owningProjectId: s.string(),
    domainId: s.string(),
    listing: s.optional(s.lazy(() => assetListingDetailsSchema)),
    formsOutput: s.array(s.lazy(() => formOutputSchema)),
    readOnlyFormsOutput: s.optional(s.array(s.lazy(() => formOutputSchema))),
    latestTimeSeriesDataPointFormsOutput: s.optional(
      s.array(s.lazy(() => timeSeriesDataPointSummaryFormOutputSchema)),
    ),
  },
  { additionalProperties: s.json() },
);
