import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceErrorMessageSchema, type DataSourceErrorMessage } from "./data-source-error-message.js";
import { runStatisticsForAssetsSchema, type RunStatisticsForAssets } from "./run-statistics-for-assets.js";
import {
  statusAmazonDataZoneRunsApiSchema,
  type StatusAmazonDataZoneRunsApi,
} from "./status-amazon-data-zone-runs-api.js";
import {
  typeAmazonDataZoneRunsApiSchema,
  type TypeAmazonDataZoneRunsApi,
} from "./type-amazon-data-zone-runs-api.js";

export type StartDataSourceRunOutput = {
  /** The identifier of the Amazon DataZone domain in which to start a data source run. */
  domainId: string;
  /** The identifier of the data source. */
  dataSourceId: string;
  /** The identifier of the data source run. */
  id: string;
  /** The identifier of the project. */
  projectId: string;
  /** The status of the data source run. */
  status: StatusAmazonDataZoneRunsApi;
  /** The type of the data source run. */
  type: TypeAmazonDataZoneRunsApi;
  /** The configuration snapshot of the data source that is being run. */
  dataSourceConfigurationSnapshot?: string;
  runStatisticsForAssets?: RunStatisticsForAssets;
  errorMessage?: DataSourceErrorMessage;
  /** The timestamp of when data source run was created. */
  createdAt: Date;
  /** The timestamp of when the data source run was updated. */
  updatedAt: Date;
  /** The timestamp of when the data source run was started. */
  startedAt?: Date;
  /** The timestamp of when the data source run was stopped. */
  stoppedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDataSourceRunOutputSchema: Schema<StartDataSourceRunOutput> =
  s.object<StartDataSourceRunOutput>(
    {
      domainId: s.string(),
      dataSourceId: s.string(),
      id: s.string(),
      projectId: s.string(),
      status: statusAmazonDataZoneRunsApiSchema,
      type: typeAmazonDataZoneRunsApiSchema,
      dataSourceConfigurationSnapshot: s.optional(s.string()),
      runStatisticsForAssets: s.optional(s.lazy(() => runStatisticsForAssetsSchema)),
      errorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      startedAt: s.optional(s.dateTime()),
      stoppedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
