import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the asset included in the data source run activity. */
export const DataAssetStatus = {
  Failed: "FAILED",
  PublishingFailed: "PUBLISHING_FAILED",
  SucceededCreated: "SUCCEEDED_CREATED",
  SucceededUpdated: "SUCCEEDED_UPDATED",
  SkippedAlreadyImported: "SKIPPED_ALREADY_IMPORTED",
  SkippedArchived: "SKIPPED_ARCHIVED",
  SkippedNoAccess: "SKIPPED_NO_ACCESS",
  Unchanged: "UNCHANGED",
} as const;
export type DataAssetStatus = (typeof DataAssetStatus)[keyof typeof DataAssetStatus] | (string & {});

export const dataAssetStatusSchema: EnumSchema<DataAssetStatus> = s.enumOf<DataAssetStatus>(DataAssetStatus);
