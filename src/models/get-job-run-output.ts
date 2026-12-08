import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobRunDetailsSchema, type JobRunDetails } from "./job-run-details.js";
import { jobRunErrorSchema, type JobRunError } from "./job-run-error.js";
import { jobTypeSchema, type JobType } from "./job-type.js";
import { runModeSchema, type RunMode } from "./run-mode.js";
import { statusGetJobRunOutputSchema, type StatusGetJobRunOutput } from "./status-get-job-run-output.js";

export type GetJobRunOutput = {
  /** The ID of the domain. */
  domainId?: string;
  /** The ID of the job run. */
  id?: string;
  /** The ID of the job run. */
  jobId?: string;
  /** The type of the job run. */
  jobType?: JobType;
  /** The mode of the job run. */
  runMode?: RunMode;
  /** Exactly one member is set. */
  details?: JobRunDetails;
  /** The status of the job run. */
  status?: StatusGetJobRunOutput;
  error?: JobRunError;
  /** The user who created the job run. */
  createdBy?: string;
  /** The timestamp of when the job run was created. */
  createdAt?: string;
  /** The timestamp of when the job run started. */
  startTime?: string;
  /** The timestamp of when the job run ended. */
  endTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getJobRunOutputSchema: Schema<GetJobRunOutput> = s.object<GetJobRunOutput>(
  {
    domainId: s.optional(s.string()),
    id: s.optional(s.string()),
    jobId: s.optional(s.string()),
    jobType: s.optional(s.lazy(() => jobTypeSchema)),
    runMode: s.optional(s.lazy(() => runModeSchema)),
    details: s.optional(s.lazy(() => jobRunDetailsSchema)),
    status: s.optional(s.lazy(() => statusGetJobRunOutputSchema)),
    error: s.optional(s.lazy(() => jobRunErrorSchema)),
    createdBy: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
