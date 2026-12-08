import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationOutputSchema,
  type DataSourceConfigurationOutput,
} from "./data-source-configuration-output.js";
import { dataSourceErrorMessageSchema, type DataSourceErrorMessage } from "./data-source-error-message.js";
import {
  enableSettingVariantIszwqbSchema,
  type EnableSettingVariantIszwqb,
} from "./enable-setting-variant-iszwqb.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import {
  lastRunStatusUpdateDataSourceOutputSchema,
  type LastRunStatusUpdateDataSourceOutput,
} from "./last-run-status-update-data-source-output.js";
import {
  recommendationConfigurationSchema,
  type RecommendationConfiguration,
} from "./recommendation-configuration.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";
import { selfGrantStatusOutputSchema, type SelfGrantStatusOutput } from "./self-grant-status-output.js";
import {
  statusUpdateDataSourceOutputSchema,
  type StatusUpdateDataSourceOutput,
} from "./status-update-data-source-output.js";

export type UpdateDataSourceOutput = {
  /** The identifier of the data source to be updated. */
  id: string;
  /** The status to be updated as part of the UpdateDataSource action. */
  status?: StatusUpdateDataSourceOutput;
  /** The type to be updated as part of the UpdateDataSource action. */
  type?: string;
  /** The name to be updated as part of the UpdateDataSource action. */
  name: string;
  /** The description to be updated as part of the UpdateDataSource action. */
  description?: string;
  /** The identifier of the Amazon DataZone domain in which a data source is to be updated. */
  domainId: string;
  /** The identifier of the project where data source is to be updated. */
  projectId: string;
  /** The identifier of the environment in which a data source is to be updated. */
  environmentId?: string;
  /** The connection ID. */
  connectionId?: string;
  /** Exactly one member is set. */
  configuration?: DataSourceConfigurationOutput;
  recommendation?: RecommendationConfiguration;
  /** The enable setting to be updated as part of the UpdateDataSource action. */
  enableSetting?: EnableSettingVariantIszwqb;
  /** The publish on import setting to be updated as part of the UpdateDataSource action. */
  publishOnImport?: boolean;
  /** The asset forms to be updated as part of the UpdateDataSource action. */
  assetFormsOutput?: FormOutput[];
  schedule?: ScheduleConfiguration;
  /** The last run status of the data source. */
  lastRunStatus?: LastRunStatusUpdateDataSourceOutput;
  /** The timestamp of when the data source was last run. */
  lastRunAt?: Date;
  lastRunErrorMessage?: DataSourceErrorMessage;
  errorMessage?: DataSourceErrorMessage;
  /** The timestamp of when the data source was updated. */
  createdAt?: Date;
  /** The timestamp of when the data source was updated. */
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

export const updateDataSourceOutputSchema: Schema<UpdateDataSourceOutput> = s.object<UpdateDataSourceOutput>(
  {
    id: s.string(),
    status: s.optional(s.lazy(() => statusUpdateDataSourceOutputSchema)),
    type: s.optional(s.string()),
    name: s.string(),
    description: s.optional(s.string()),
    domainId: s.string(),
    projectId: s.string(),
    environmentId: s.optional(s.string()),
    connectionId: s.optional(s.string()),
    configuration: s.optional(s.lazy(() => dataSourceConfigurationOutputSchema)),
    recommendation: s.optional(s.lazy(() => recommendationConfigurationSchema)),
    enableSetting: s.optional(s.lazy(() => enableSettingVariantIszwqbSchema)),
    publishOnImport: s.optional(s.boolean()),
    assetFormsOutput: s.optional(s.array(s.lazy(() => formOutputSchema))),
    schedule: s.optional(s.lazy(() => scheduleConfigurationSchema)),
    lastRunStatus: s.optional(s.lazy(() => lastRunStatusUpdateDataSourceOutputSchema)),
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
