import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceErrorMessageSchema, type DataSourceErrorMessage } from "./data-source-error-message.js";
import { enableSettingSchema, type EnableSetting } from "./enable-setting.js";
import {
  lastRunStatusDataSourceSummarySchema,
  type LastRunStatusDataSourceSummary,
} from "./last-run-status-data-source-summary.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";
import {
  statusAmazonDataZoneDataSourcesApiSchema,
  type StatusAmazonDataZoneDataSourcesApi,
} from "./status-amazon-data-zone-data-sources-api.js";

export type DataSourceSummary = {
  /** The ID of the Amazon DataZone domain in which the data source exists. */
  domainId: string;
  /** The ID of the environment in which the data source exists. */
  environmentId?: string;
  /** The connection ID that's part of the data source summary. */
  connectionId?: string;
  /** The ID of the data source. */
  dataSourceId: string;
  /** The name of the data source. */
  name: string;
  /** The type of the data source. */
  type: string;
  /** The status of the data source. */
  status: StatusAmazonDataZoneDataSourcesApi;
  /** Specifies whether the data source is enabled. */
  enableSetting?: EnableSetting;
  schedule?: ScheduleConfiguration;
  /** The status of the last data source run. */
  lastRunStatus?: LastRunStatusDataSourceSummary;
  /** The timestamp of when the data source run was last performed. */
  lastRunAt?: Date;
  lastRunErrorMessage?: DataSourceErrorMessage;
  /** The count of the assets created during the last data source run. */
  lastRunAssetCount?: number;
  /** The timestamp of when the data source was created. */
  createdAt?: Date;
  /** The timestamp of when the data source was updated. */
  updatedAt?: Date;
  /** The data source description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceSummarySchema: Schema<DataSourceSummary> = s.object<DataSourceSummary>(
  {
    domainId: s.string(),
    environmentId: s.optional(s.string()),
    connectionId: s.optional(s.string()),
    dataSourceId: s.string(),
    name: s.string(),
    type: s.string(),
    status: statusAmazonDataZoneDataSourcesApiSchema,
    enableSetting: s.optional(s.lazy(() => enableSettingSchema)),
    schedule: s.optional(s.lazy(() => scheduleConfigurationSchema)),
    lastRunStatus: s.optional(s.lazy(() => lastRunStatusDataSourceSummarySchema)),
    lastRunAt: s.optional(s.dateTime()),
    lastRunErrorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    lastRunAssetCount: s.optional(s.int()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
