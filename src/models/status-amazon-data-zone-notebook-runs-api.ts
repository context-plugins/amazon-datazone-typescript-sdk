import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the notebook run. */
export const StatusAmazonDataZoneNotebookRunsApi = {
  Queued: "QUEUED",
  Starting: "STARTING",
  Running: "RUNNING",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusAmazonDataZoneNotebookRunsApi =
  | (typeof StatusAmazonDataZoneNotebookRunsApi)[keyof typeof StatusAmazonDataZoneNotebookRunsApi]
  | (string & {});

export const statusAmazonDataZoneNotebookRunsApiSchema: EnumSchema<StatusAmazonDataZoneNotebookRunsApi> =
  s.enumOf<StatusAmazonDataZoneNotebookRunsApi>(StatusAmazonDataZoneNotebookRunsApi);
