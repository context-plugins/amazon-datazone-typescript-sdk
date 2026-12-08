import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated status of the notebook. */
export const StatusV2DomainsNotebooksRequest = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  SyncInProgress: "SYNC_IN_PROGRESS",
  SyncFailed: "SYNC_FAILED",
} as const;
export type StatusV2DomainsNotebooksRequest =
  | (typeof StatusV2DomainsNotebooksRequest)[keyof typeof StatusV2DomainsNotebooksRequest]
  | (string & {});

export const statusV2DomainsNotebooksRequestSchema: EnumSchema<StatusV2DomainsNotebooksRequest> =
  s.enumOf<StatusV2DomainsNotebooksRequest>(StatusV2DomainsNotebooksRequest);
