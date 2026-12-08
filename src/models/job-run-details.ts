import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineageRunDetailsSchema, type LineageRunDetails } from "./lineage-run-details.js";

/** Exactly one member is set. */
export type JobRunDetails = {
  lineageRunDetails?: LineageRunDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobRunDetailsSchema: Schema<JobRunDetails> = s.object<JobRunDetails>(
  {
    lineageRunDetails: s.optional(s.lazy(() => lineageRunDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
