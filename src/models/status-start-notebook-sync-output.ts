import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the notebook sync. */
export const StatusStartNotebookSyncOutput = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  SyncInProgress: "SYNC_IN_PROGRESS",
  SyncFailed: "SYNC_FAILED",
} as const;
export type StatusStartNotebookSyncOutput =
  | (typeof StatusStartNotebookSyncOutput)[keyof typeof StatusStartNotebookSyncOutput]
  | (string & {});

export const statusStartNotebookSyncOutputSchema: EnumSchema<StatusStartNotebookSyncOutput> =
  s.enumOf<StatusStartNotebookSyncOutput>(StatusStartNotebookSyncOutput);
