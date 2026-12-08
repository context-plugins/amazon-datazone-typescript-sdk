import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataAssetStatusSchema, type DataAssetStatus } from "./data-asset-status.js";
import { dataSourceErrorMessageSchema, type DataSourceErrorMessage } from "./data-source-error-message.js";
import { lineageInfoSchema, type LineageInfo } from "./lineage-info.js";

export type DataSourceRunActivity = {
  /** The database included in the data source run activity. */
  database: string;
  /** The identifier of the data source for the data source run activity. */
  dataSourceRunId: string;
  /** The technical name included in the data source run activity. */
  technicalName: string;
  /** The status of the asset included in the data source run activity. */
  dataAssetStatus: DataAssetStatus;
  /** The project ID included in the data source run activity. */
  projectId: string;
  /** The identifier of the asset included in the data source run activity. */
  dataAssetId?: string;
  /** The technical description included in the data source run activity. */
  technicalDescription?: string;
  errorMessage?: DataSourceErrorMessage;
  lineageSummary?: LineageInfo;
  /** The timestamp of when data source run activity was created. */
  createdAt: Date;
  /** The timestamp of when data source run activity was updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceRunActivitySchema: Schema<DataSourceRunActivity> = s.object<DataSourceRunActivity>(
  {
    database: s.string(),
    dataSourceRunId: s.string(),
    technicalName: s.string(),
    dataAssetStatus: dataAssetStatusSchema,
    projectId: s.string(),
    dataAssetId: s.optional(s.string()),
    technicalDescription: s.optional(s.string()),
    errorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    lineageSummary: s.optional(s.lazy(() => lineageInfoSchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
