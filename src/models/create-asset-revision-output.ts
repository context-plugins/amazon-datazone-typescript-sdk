import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetListingDetailsSchema, type AssetListingDetails } from "./asset-listing-details.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import { predictionConfigurationSchema, type PredictionConfiguration } from "./prediction-configuration.js";
import {
  timeSeriesDataPointSummaryFormOutputSchema,
  type TimeSeriesDataPointSummaryFormOutput,
} from "./time-series-data-point-summary-form-output.js";

export type CreateAssetRevisionOutput = {
  /** The unique identifier of the asset revision. */
  id: string;
  /** The revised name of the asset. */
  name: string;
  /** The identifier of the revision type. */
  typeIdentifier: string;
  /** The revision type of the asset. */
  typeRevision: string;
  /** The external identifier of the asset. */
  externalIdentifier?: string;
  /** The revision of the asset. */
  revision: string;
  /** The revised asset description. */
  description?: string;
  /** The timestamp of when the asset revision occured. */
  createdAt?: Date;
  /** The Amazon DataZone user who performed the asset revision. */
  createdBy?: string;
  /** The timestamp of when the first asset revision occured. */
  firstRevisionCreatedAt?: Date;
  /** The Amazon DataZone user who performed the first asset revision. */
  firstRevisionCreatedBy?: string;
  /** The glossary terms that were attached to the asset as part of asset revision. */
  glossaryTerms?: string[];
  /** The glossary terms in a restricted glossary. */
  governedGlossaryTerms?: string[];
  /** The unique identifier of the revised project that owns the asset. */
  owningProjectId: string;
  /** The unique identifier of the Amazon DataZone domain where the asset was revised. */
  domainId: string;
  listing?: AssetListingDetails;
  /** The metadata forms that were attached to the asset as part of the asset revision. */
  formsOutput: FormOutput[];
  /** The read-only metadata forms that were attached to the asset as part of the asset revision. */
  readOnlyFormsOutput?: FormOutput[];
  /** The latest data point that was imported into the time series form for the asset. */
  latestTimeSeriesDataPointFormsOutput?: TimeSeriesDataPointSummaryFormOutput[];
  predictionConfiguration?: PredictionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssetRevisionOutputSchema: Schema<CreateAssetRevisionOutput> =
  s.object<CreateAssetRevisionOutput>(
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
