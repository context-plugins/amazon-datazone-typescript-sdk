import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigSchema, type ComputeConfig } from "./compute-config.js";
import { environmentConfigSchema, type EnvironmentConfig } from "./environment-config.js";
import { networkConfigSchema, type NetworkConfig } from "./network-config.js";
import { notebookRunErrorSchema, type NotebookRunError } from "./notebook-run-error.js";
import { notificationConfigSchema, type NotificationConfig } from "./notification-config.js";
import {
  statusAmazonDataZoneNotebookRunsApiSchema,
  type StatusAmazonDataZoneNotebookRunsApi,
} from "./status-amazon-data-zone-notebook-runs-api.js";
import { storageConfigSchema, type StorageConfig } from "./storage-config.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";
import { triggerSourceSchema, type TriggerSource } from "./trigger-source.js";

export type StartNotebookRunOutput = {
  /** The identifier of the notebook run. */
  id: string;
  /** The identifier of the Amazon SageMaker Unified Studio domain. */
  domainId: string;
  /** The identifier of the project that owns the notebook run. */
  owningProjectId: string;
  /** The identifier of the notebook. */
  notebookId: string;
  /** The identifier of the schedule associated with the notebook run. */
  scheduleId?: string;
  /** The status of the notebook run. */
  status: StatusAmazonDataZoneNotebookRunsApi;
  /** The ordered list of cells in the notebook run. */
  cellOrder?: Record<string, unknown>[];
  /** The metadata of the notebook run. */
  metadata?: Record<string, string>;
  /** The sensitive parameters of the notebook run. */
  parameters?: Record<string, string>;
  computeConfiguration?: ComputeConfig;
  networkConfiguration?: NetworkConfig;
  timeoutConfiguration?: TimeoutConfig;
  environmentConfiguration?: EnvironmentConfig;
  storageConfiguration?: StorageConfig;
  notificationConfiguration?: NotificationConfig;
  triggerSource?: TriggerSource;
  error?: NotebookRunError;
  /** The timestamp of when the notebook run was created. */
  createdAt?: Date;
  /** The identifier of the user who created the notebook run. */
  createdBy?: string;
  /** The timestamp of when the notebook run was last updated. */
  updatedAt?: Date;
  /** The identifier of the user who last updated the notebook run. */
  updatedBy?: string;
  /** The timestamp of when the notebook run started executing. */
  startedAt?: string;
  /** The timestamp of when the notebook run completed. */
  completedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNotebookRunOutputSchema: Schema<StartNotebookRunOutput> = s.object<StartNotebookRunOutput>(
  {
    id: s.string(),
    domainId: s.string(),
    owningProjectId: s.string(),
    notebookId: s.string(),
    scheduleId: s.optional(s.string()),
    status: statusAmazonDataZoneNotebookRunsApiSchema,
    cellOrder: s.optional(s.array(s.record(s.string(), s.unknown()))),
    metadata: s.optional(s.record(s.string(), s.string())),
    parameters: s.optional(s.record(s.string(), s.string())),
    computeConfiguration: s.optional(s.lazy(() => computeConfigSchema)),
    networkConfiguration: s.optional(s.lazy(() => networkConfigSchema)),
    timeoutConfiguration: s.optional(s.lazy(() => timeoutConfigSchema)),
    environmentConfiguration: s.optional(s.lazy(() => environmentConfigSchema)),
    storageConfiguration: s.optional(s.lazy(() => storageConfigSchema)),
    notificationConfiguration: s.optional(s.lazy(() => notificationConfigSchema)),
    triggerSource: s.optional(s.lazy(() => triggerSourceSchema)),
    error: s.optional(s.lazy(() => notebookRunErrorSchema)),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    startedAt: s.optional(s.string()),
    completedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
