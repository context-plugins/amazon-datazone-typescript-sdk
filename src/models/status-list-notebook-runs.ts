import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListNotebookRuns = {
  Queued: "QUEUED",
  Starting: "STARTING",
  Running: "RUNNING",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusListNotebookRuns =
  | (typeof StatusListNotebookRuns)[keyof typeof StatusListNotebookRuns]
  | (string & {});

export const statusListNotebookRunsSchema: EnumSchema<StatusListNotebookRuns> =
  s.enumOf<StatusListNotebookRuns>(StatusListNotebookRuns);
