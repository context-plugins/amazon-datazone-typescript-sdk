import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceErrorMessageSchema, type DataSourceErrorMessage } from "./data-source-error-message.js";
import {
  dataSourceRunLineageSummarySchema,
  type DataSourceRunLineageSummary,
} from "./data-source-run-lineage-summary.js";
import { runStatisticsForAssetsSchema, type RunStatisticsForAssets } from "./run-statistics-for-assets.js";
import {
  statusGetDataSourceRunOutputSchema,
  type StatusGetDataSourceRunOutput,
} from "./status-get-data-source-run-output.js";
import {
  typeAmazonDataZoneOperationsApiSchema,
  type TypeAmazonDataZoneOperationsApi,
} from "./type-amazon-data-zone-operations-api.js";

export type GetDataSourceRunOutput = {
  /** The ID of the domain in which this data source run was performed. */
  domainId: string;
  /** The ID of the data source for this data source run. */
  dataSourceId: string;
  /** The ID of the data source run. */
  id: string;
  /** The ID of the project in which this data source run occured. */
  projectId: string;
  /** The status of this data source run. */
  status: StatusGetDataSourceRunOutput;
  /** The type of this data source run. */
  type: TypeAmazonDataZoneOperationsApi;
  /** The configuration snapshot of the data source run. */
  dataSourceConfigurationSnapshot?: string;
  runStatisticsForAssets?: RunStatisticsForAssets;
  lineageSummary?: DataSourceRunLineageSummary;
  errorMessage?: DataSourceErrorMessage;
  /** The timestamp of when the data source run was created. */
  createdAt: Date;
  /** The timestamp of when this data source run was updated. */
  updatedAt: Date;
  /** The timestamp of when this data source run started. */
  startedAt?: Date;
  /** The timestamp of when this data source run stopped. */
  stoppedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataSourceRunOutputSchema: Schema<GetDataSourceRunOutput> = s.object<GetDataSourceRunOutput>(
  {
    domainId: s.string(),
    dataSourceId: s.string(),
    id: s.string(),
    projectId: s.string(),
    status: statusGetDataSourceRunOutputSchema,
    type: typeAmazonDataZoneOperationsApiSchema,
    dataSourceConfigurationSnapshot: s.optional(s.string()),
    runStatisticsForAssets: s.optional(s.lazy(() => runStatisticsForAssetsSchema)),
    lineageSummary: s.optional(s.lazy(() => dataSourceRunLineageSummarySchema)),
    errorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    startedAt: s.optional(s.dateTime()),
    stoppedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
