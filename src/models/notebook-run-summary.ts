import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDataZoneNotebookRunsApiSchema,
  type StatusAmazonDataZoneNotebookRunsApi,
} from "./status-amazon-data-zone-notebook-runs-api.js";
import { triggerSourceSchema, type TriggerSource } from "./trigger-source.js";

export type NotebookRunSummary = {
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
  triggerSource?: TriggerSource;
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

export const notebookRunSummarySchema: Schema<NotebookRunSummary> = s.object<NotebookRunSummary>(
  {
    id: s.string(),
    domainId: s.string(),
    owningProjectId: s.string(),
    notebookId: s.string(),
    scheduleId: s.optional(s.string()),
    status: statusAmazonDataZoneNotebookRunsApiSchema,
    triggerSource: s.optional(s.lazy(() => triggerSourceSchema)),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    startedAt: s.optional(s.string()),
    completedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
