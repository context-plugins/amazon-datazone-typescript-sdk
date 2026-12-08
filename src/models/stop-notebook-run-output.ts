import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusStopNotebookRunOutputSchema,
  type StatusStopNotebookRunOutput,
} from "./status-stop-notebook-run-output.js";

export type StopNotebookRunOutput = {
  /** The identifier of the notebook run. */
  id: string;
  /** The identifier of the Amazon SageMaker Unified Studio domain. */
  domainId: string;
  /** The identifier of the project that owns the notebook run. */
  owningProjectId: string;
  /** The status of the notebook run. */
  status: StatusStopNotebookRunOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopNotebookRunOutputSchema: Schema<StopNotebookRunOutput> = s.object<StopNotebookRunOutput>(
  {
    id: s.string(),
    domainId: s.string(),
    owningProjectId: s.string(),
    status: statusStopNotebookRunOutputSchema,
  },
  { additionalProperties: s.json() },
);
