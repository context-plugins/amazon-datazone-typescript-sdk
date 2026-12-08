import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the notebook. */
export const StatusAmazonDataZoneNotebooksApi = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  SyncInProgress: "SYNC_IN_PROGRESS",
  SyncFailed: "SYNC_FAILED",
} as const;
export type StatusAmazonDataZoneNotebooksApi =
  | (typeof StatusAmazonDataZoneNotebooksApi)[keyof typeof StatusAmazonDataZoneNotebooksApi]
  | (string & {});

export const statusAmazonDataZoneNotebooksApiSchema: EnumSchema<StatusAmazonDataZoneNotebooksApi> =
  s.enumOf<StatusAmazonDataZoneNotebooksApi>(StatusAmazonDataZoneNotebooksApi);
