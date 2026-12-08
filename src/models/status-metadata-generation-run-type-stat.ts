import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the metadata generation run type statistics. */
export const StatusMetadataGenerationRunTypeStat = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Canceled: "CANCELED",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
} as const;
export type StatusMetadataGenerationRunTypeStat =
  | (typeof StatusMetadataGenerationRunTypeStat)[keyof typeof StatusMetadataGenerationRunTypeStat]
  | (string & {});

export const statusMetadataGenerationRunTypeStatSchema: EnumSchema<StatusMetadataGenerationRunTypeStat> =
  s.enumOf<StatusMetadataGenerationRunTypeStat>(StatusMetadataGenerationRunTypeStat);
