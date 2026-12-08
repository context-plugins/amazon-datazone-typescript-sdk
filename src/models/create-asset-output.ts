import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetListingDetailsSchema, type AssetListingDetails } from "./asset-listing-details.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import { predictionConfigurationSchema, type PredictionConfiguration } from "./prediction-configuration.js";
import {
  timeSeriesDataPointSummaryFormOutputSchema,
  type TimeSeriesDataPointSummaryFormOutput,
} from "./time-series-data-point-summary-form-output.js";

export type CreateAssetOutput = {
  /** The unique identifier of the created asset. */
  id: string;
  /** The name of the created asset. */
  name: string;
  /** The identifier of the created asset type. */
  typeIdentifier: string;
  /** The revision type of the asset. */
  typeRevision: string;
  /** The external identifier of the asset. */
  externalIdentifier?: string;
  /** The revision of the asset. */
  revision: string;
  /** The description of the created asset. */
  description?: string;
  /** The timestamp of when the asset was created. */
  createdAt?: Date;
  /** The Amazon DataZone user that created this asset in the catalog. */
  createdBy?: string;
  /** The timestamp of when the first revision of the asset took place. */
  firstRevisionCreatedAt?: Date;
  /** The Amazon DataZone user that made the first revision of the asset. */
  firstRevisionCreatedBy?: string;
  /** The glossary terms that are attached to the created asset. */
  glossaryTerms?: string[];
  /** The glossary terms in a restricted glossary. */
  governedGlossaryTerms?: string[];
  /** The ID of the Amazon DataZone project that owns the created asset. */
  owningProjectId: string;
  /** The ID of the Amazon DataZone domain in which the asset was created. */
  domainId: string;
  listing?: AssetListingDetails;
  /** The metadata forms that are attached to the created asset. */
  formsOutput: FormOutput[];
  /** The read-only metadata forms that are attached to the created asset. */
  readOnlyFormsOutput?: FormOutput[];
  /** The latest data point that was imported into the time series form for the asset. */
  latestTimeSeriesDataPointFormsOutput?: TimeSeriesDataPointSummaryFormOutput[];
  predictionConfiguration?: PredictionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssetOutputSchema: Schema<CreateAssetOutput> = s.object<CreateAssetOutput>(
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
    predictionConfiguration: s.optional(s.lazy(() => predictionConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
