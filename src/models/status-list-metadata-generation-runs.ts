import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListMetadataGenerationRuns = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Canceled: "CANCELED",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
} as const;
export type StatusListMetadataGenerationRuns =
  | (typeof StatusListMetadataGenerationRuns)[keyof typeof StatusListMetadataGenerationRuns]
  | (string & {});

export const statusListMetadataGenerationRunsSchema: EnumSchema<StatusListMetadataGenerationRuns> =
  s.enumOf<StatusListMetadataGenerationRuns>(StatusListMetadataGenerationRuns);
