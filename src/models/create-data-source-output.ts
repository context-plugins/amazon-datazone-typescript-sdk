import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationOutputSchema,
  type DataSourceConfigurationOutput,
} from "./data-source-configuration-output.js";
import { dataSourceErrorMessageSchema, type DataSourceErrorMessage } from "./data-source-error-message.js";
import { enableSettingSchema, type EnableSetting } from "./enable-setting.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import { lastRunStatusSchema, type LastRunStatus } from "./last-run-status.js";
import {
  recommendationConfigurationSchema,
  type RecommendationConfiguration,
} from "./recommendation-configuration.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";
import {
  statusAmazonDataZoneDataSourcesApiSchema,
  type StatusAmazonDataZoneDataSourcesApi,
} from "./status-amazon-data-zone-data-sources-api.js";

export type CreateDataSourceOutput = {
  /** The unique identifier of the data source. */
  id: string;
  /** The status of the data source. */
  status?: StatusAmazonDataZoneDataSourcesApi;
  /** The type of the data source. */
  type?: string;
  /** The name of the data source. */
  name: string;
  /** The description of the data source. */
  description?: string;
  /** The ID of the Amazon DataZone domain in which the data source is created. */
  domainId: string;
  /** The ID of the Amazon DataZone project to which the data source is added. */
  projectId: string;
  /**
   * The unique identifier of the Amazon DataZone environment to which the data source publishes
   * assets.
   */
  environmentId?: string;
  /** The ID of the connection. */
  connectionId?: string;
  /** Exactly one member is set. */
  configuration?: DataSourceConfigurationOutput;
  recommendation?: RecommendationConfiguration;
  /** Specifies whether the data source is enabled. */
  enableSetting?: EnableSetting;
  /**
   * Specifies whether the assets that this data source creates in the inventory are to be also
   * automatically published to the catalog.
   */
  publishOnImport?: boolean;
  /** The metadata forms attached to the assets that this data source creates. */
  assetFormsOutput?: FormOutput[];
  schedule?: ScheduleConfiguration;
  /** The status of the last run of this data source. */
  lastRunStatus?: LastRunStatus;
  /** The timestamp that specifies when the data source was last run. */
  lastRunAt?: Date;
  lastRunErrorMessage?: DataSourceErrorMessage;
  errorMessage?: DataSourceErrorMessage;
  /** The timestamp of when the data source was created. */
  createdAt?: Date;
  /** The timestamp of when the data source was updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataSourceOutputSchema: Schema<CreateDataSourceOutput> = s.object<CreateDataSourceOutput>(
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
    enableSetting: s.optional(s.lazy(() => enableSettingSchema)),
    publishOnImport: s.optional(s.boolean()),
    assetFormsOutput: s.optional(s.array(s.lazy(() => formOutputSchema))),
    schedule: s.optional(s.lazy(() => scheduleConfigurationSchema)),
    lastRunStatus: s.optional(s.lazy(() => lastRunStatusSchema)),
    lastRunAt: s.optional(s.dateTime()),
    lastRunErrorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    errorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
