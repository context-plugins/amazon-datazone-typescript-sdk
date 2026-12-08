import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListNotebooks = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  SyncInProgress: "SYNC_IN_PROGRESS",
  SyncFailed: "SYNC_FAILED",
} as const;
export type StatusListNotebooks =
  | (typeof StatusListNotebooks)[keyof typeof StatusListNotebooks]
  | (string & {});

export const statusListNotebooksSchema: EnumSchema<StatusListNotebooks> =
  s.enumOf<StatusListNotebooks>(StatusListNotebooks);
