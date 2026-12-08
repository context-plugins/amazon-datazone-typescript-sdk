import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationOutputSchema,
  type DataSourceConfigurationOutput,
} from "./data-source-configuration-output.js";
import { dataSourceErrorMessageSchema, type DataSourceErrorMessage } from "./data-source-error-message.js";
import {
  enableSettingGetDataSourceOutputSchema,
  type EnableSettingGetDataSourceOutput,
} from "./enable-setting-get-data-source-output.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import {
  lastRunStatusGetDataSourceOutputSchema,
  type LastRunStatusGetDataSourceOutput,
} from "./last-run-status-get-data-source-output.js";
import {
  recommendationConfigurationSchema,
  type RecommendationConfiguration,
} from "./recommendation-configuration.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";
import { selfGrantStatusOutputSchema, type SelfGrantStatusOutput } from "./self-grant-status-output.js";
import {
  statusAmazonDataZoneDataSourcesApiSchema,
  type StatusAmazonDataZoneDataSourcesApi,
} from "./status-amazon-data-zone-data-sources-api.js";

export type GetDataSourceOutput = {
  /** The ID of the data source. */
  id: string;
  /** The status of the data source. */
  status?: StatusAmazonDataZoneDataSourcesApi;
  /** The type of the data source. */
  type?: string;
  /** The name of the data source. */
  name: string;
  /** The description of the data source. */
  description?: string;
  /** The ID of the Amazon DataZone domain in which the data source exists. */
  domainId: string;
  /** The ID of the project where the data source creates and publishes assets. */
  projectId: string;
  /** The ID of the environment where this data source creates and publishes assets, */
  environmentId?: string;
  /** The ID of the connection. */
  connectionId?: string;
  /** Exactly one member is set. */
  configuration?: DataSourceConfigurationOutput;
  recommendation?: RecommendationConfiguration;
  /** Specifies whether this data source is enabled or not. */
  enableSetting?: EnableSettingGetDataSourceOutput;
  /**
   * Specifies whether the assets that this data source creates in the inventory are to be also
   * automatically published to the catalog.
   */
  publishOnImport?: boolean;
  /** The metadata forms attached to the assets created by this data source. */
  assetFormsOutput?: FormOutput[];
  schedule?: ScheduleConfiguration;
  /** The status of the last run of the data source. */
  lastRunStatus?: LastRunStatusGetDataSourceOutput;
  /** The timestamp of the last run of the data source. */
  lastRunAt?: Date;
  lastRunErrorMessage?: DataSourceErrorMessage;
  /** The number of assets created by the data source during its last run. */
  lastRunAssetCount?: number;
  errorMessage?: DataSourceErrorMessage;
  /** The timestamp of when the data source was created. */
  createdAt?: Date;
  /** The timestamp of when the data source was updated. */
  updatedAt?: Date;
  /** Exactly one member is set. */
  selfGrantStatus?: SelfGrantStatusOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataSourceOutputSchema: Schema<GetDataSourceOutput> = s.object<GetDataSourceOutput>(
  {
    id: s.string(),
    status: s.optional(s.lazy(() => statusAmazonDataZoneDataSourcesApiSchema)),
    type: s.optional(s.string()),
    name: s.string(),
    description: s.optional(s.string()),
    domainId: s.string(),
    projectId: s.string(),
    environmentId: s.optional(s.string()),
    connectionId: s.optional(s.string()),
    configuration: s.optional(s.lazy(() => dataSourceConfigurationOutputSchema)),
    recommendation: s.optional(s.lazy(() => recommendationConfigurationSchema)),
    enableSetting: s.optional(s.lazy(() => enableSettingGetDataSourceOutputSchema)),
    publishOnImport: s.optional(s.boolean()),
    assetFormsOutput: s.optional(s.array(s.lazy(() => formOutputSchema))),
    schedule: s.optional(s.lazy(() => scheduleConfigurationSchema)),
    lastRunStatus: s.optional(s.lazy(() => lastRunStatusGetDataSourceOutputSchema)),
    lastRunAt: s.optional(s.dateTime()),
    lastRunErrorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    lastRunAssetCount: s.optional(s.int()),
    errorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    selfGrantStatus: s.optional(s.lazy(() => selfGrantStatusOutputSchema)),
  },
  { additionalProperties: s.json() },
);
