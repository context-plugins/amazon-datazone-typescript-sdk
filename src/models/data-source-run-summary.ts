import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceErrorMessageSchema, type DataSourceErrorMessage } from "./data-source-error-message.js";
import {
  dataSourceRunLineageSummarySchema,
  type DataSourceRunLineageSummary,
} from "./data-source-run-lineage-summary.js";
import { runStatisticsForAssetsSchema, type RunStatisticsForAssets } from "./run-statistics-for-assets.js";
import {
  statusAmazonDataZoneRunsApiSchema,
  type StatusAmazonDataZoneRunsApi,
} from "./status-amazon-data-zone-runs-api.js";
import {
  typeAmazonDataZoneRunsApiSchema,
  type TypeAmazonDataZoneRunsApi,
} from "./type-amazon-data-zone-runs-api.js";

export type DataSourceRunSummary = {
  /** The identifier of the data source run. */
  id: string;
  /** The identifier of the data source of the data source run. */
  dataSourceId: string;
  /** The type of the data source run. */
  type: TypeAmazonDataZoneRunsApi;
  /** The status of the data source run. */
  status: StatusAmazonDataZoneRunsApi;
  /** The project ID of the data source run. */
  projectId: string;
  runStatisticsForAssets?: RunStatisticsForAssets;
  errorMessage?: DataSourceErrorMessage;
  /** The timestamp of when a data source run was created. */
  createdAt: Date;
  /** The timestamp of when a data source run was updated. */
  updatedAt: Date;
  /** The timestamp of when a data source run was started. */
  startedAt?: Date;
  /** The timestamp of when a data source run was stopped. */
  stoppedAt?: Date;
  lineageSummary?: DataSourceRunLineageSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceRunSummarySchema: Schema<DataSourceRunSummary> = s.object<DataSourceRunSummary>(
  {
    id: s.string(),
    dataSourceId: s.string(),
    type: typeAmazonDataZoneRunsApiSchema,
    status: statusAmazonDataZoneRunsApiSchema,
    projectId: s.string(),
    runStatisticsForAssets: s.optional(s.lazy(() => runStatisticsForAssetsSchema)),
    errorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    startedAt: s.optional(s.dateTime()),
    stoppedAt: s.optional(s.dateTime()),
    lineageSummary: s.optional(s.lazy(() => dataSourceRunLineageSummarySchema)),
  },
  { additionalProperties: s.json() },
);
