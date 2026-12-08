import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListDataSourceRunActivities = {
  Failed: "FAILED",
  PublishingFailed: "PUBLISHING_FAILED",
  SucceededCreated: "SUCCEEDED_CREATED",
  SucceededUpdated: "SUCCEEDED_UPDATED",
  SkippedAlreadyImported: "SKIPPED_ALREADY_IMPORTED",
  SkippedArchived: "SKIPPED_ARCHIVED",
  SkippedNoAccess: "SKIPPED_NO_ACCESS",
  Unchanged: "UNCHANGED",
} as const;
export type StatusListDataSourceRunActivities =
  | (typeof StatusListDataSourceRunActivities)[keyof typeof StatusListDataSourceRunActivities]
  | (string & {});

export const statusListDataSourceRunActivitiesSchema: EnumSchema<StatusListDataSourceRunActivities> =
  s.enumOf<StatusListDataSourceRunActivities>(StatusListDataSourceRunActivities);
