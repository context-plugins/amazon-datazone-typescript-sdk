import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the notebook run. */
export const StatusStopNotebookRunOutput = {
  Queued: "QUEUED",
  Starting: "STARTING",
  Running: "RUNNING",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusStopNotebookRunOutput =
  | (typeof StatusStopNotebookRunOutput)[keyof typeof StatusStopNotebookRunOutput]
  | (string & {});

export const statusStopNotebookRunOutputSchema: EnumSchema<StatusStopNotebookRunOutput> =
  s.enumOf<StatusStopNotebookRunOutput>(StatusStopNotebookRunOutput);
