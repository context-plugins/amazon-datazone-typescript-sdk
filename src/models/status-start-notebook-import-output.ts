import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the notebook import. */
export const StatusStartNotebookImportOutput = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  SyncInProgress: "SYNC_IN_PROGRESS",
  SyncFailed: "SYNC_FAILED",
} as const;
export type StatusStartNotebookImportOutput =
  | (typeof StatusStartNotebookImportOutput)[keyof typeof StatusStartNotebookImportOutput]
  | (string & {});

export const statusStartNotebookImportOutputSchema: EnumSchema<StatusStartNotebookImportOutput> =
  s.enumOf<StatusStartNotebookImportOutput>(StatusStartNotebookImportOutput);
