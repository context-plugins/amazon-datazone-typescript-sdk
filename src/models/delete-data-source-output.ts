import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationOutputSchema,
  type DataSourceConfigurationOutput,
} from "./data-source-configuration-output.js";
import { dataSourceErrorMessageSchema, type DataSourceErrorMessage } from "./data-source-error-message.js";
import {
  enableSettingDeleteDataSourceOutputSchema,
  type EnableSettingDeleteDataSourceOutput,
} from "./enable-setting-delete-data-source-output.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import { lastRunStatusSchema, type LastRunStatus } from "./last-run-status.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";
import { selfGrantStatusOutputSchema, type SelfGrantStatusOutput } from "./self-grant-status-output.js";
import {
  statusDeleteDataSourceOutputSchema,
  type StatusDeleteDataSourceOutput,
} from "./status-delete-data-source-output.js";

export type DeleteDataSourceOutput = {
  /** The ID of the data source that is deleted. */
  id: string;
  /** The status of this data source. */
  status?: StatusDeleteDataSourceOutput;
  /** The type of this data source. */
  type?: string;
  /** The name of the data source that is deleted. */
  name: string;
  /** The description of the data source that is deleted. */
  description?: string;
  /** The ID of the Amazon DataZone domain in which the data source is deleted. */
  domainId: string;
  /** The ID of the project in which this data source exists and from which it's deleted. */
  projectId: string;
  /** The ID of the environemnt associated with this data source. */
  environmentId?: string;
  /** The ID of the connection that is deleted. */
  connectionId?: string;
  /** Exactly one member is set. */
  configuration?: DataSourceConfigurationOutput;
  /**
   * The enable setting of the data source that specifies whether the data source is enabled or
   * disabled.
   */
  enableSetting?: EnableSettingDeleteDataSourceOutput;
  /**
   * Specifies whether the assets that this data source creates in the inventory are to be also
   * automatically published to the catalog.
   */
  publishOnImport?: boolean;
  /** The asset data forms associated with this data source. */
  assetFormsOutput?: FormOutput[];
  schedule?: ScheduleConfiguration;
  /** The status of the last run of this data source. */
  lastRunStatus?: LastRunStatus;
  /** The timestamp of when the data source was last run. */
  lastRunAt?: Date;
  lastRunErrorMessage?: DataSourceErrorMessage;
  errorMessage?: DataSourceErrorMessage;
  /** The timestamp of when this data source was created. */
  createdAt?: Date;
  /** The timestamp of when this data source was updated. */
  updatedAt?: Date;
  /** Exactly one member is set. */
  selfGrantStatus?: SelfGrantStatusOutput;
  /**
   * Specifies that the granted permissions are retained in case of a self-subscribe functionality
   * failure for a data source.
   */
  retainPermissionsOnRevokeFailure?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDataSourceOutputSchema: Schema<DeleteDataSourceOutput> = s.object<DeleteDataSourceOutput>(
  {
    id: s.string(),
    status: s.optional(s.lazy(() => statusDeleteDataSourceOutputSchema)),
    type: s.optional(s.string()),
    name: s.string(),
    description: s.optional(s.string()),
    domainId: s.string(),
    projectId: s.string(),
    environmentId: s.optional(s.string()),
    connectionId: s.optional(s.string()),
    configuration: s.optional(s.lazy(() => dataSourceConfigurationOutputSchema)),
    enableSetting: s.optional(s.lazy(() => enableSettingDeleteDataSourceOutputSchema)),
    publishOnImport: s.optional(s.boolean()),
    assetFormsOutput: s.optional(s.array(s.lazy(() => formOutputSchema))),
    schedule: s.optional(s.lazy(() => scheduleConfigurationSchema)),
    lastRunStatus: s.optional(s.lazy(() => lastRunStatusSchema)),
    lastRunAt: s.optional(s.dateTime()),
    lastRunErrorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    errorMessage: s.optional(s.lazy(() => dataSourceErrorMessageSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    selfGrantStatus: s.optional(s.lazy(() => selfGrantStatusOutputSchema)),
    retainPermissionsOnRevokeFailure: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
