import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobRunErrorSchema, type JobRunError } from "./job-run-error.js";
import {
  jobTypeAmazonDataZoneRunsApiSchema,
  type JobTypeAmazonDataZoneRunsApi,
} from "./job-type-amazon-data-zone-runs-api.js";
import {
  runModeAmazonDataZoneRunsApiSchema,
  type RunModeAmazonDataZoneRunsApi,
} from "./run-mode-amazon-data-zone-runs-api.js";
import { statusJobRunSummarySchema, type StatusJobRunSummary } from "./status-job-run-summary.js";

export type JobRunSummary = {
  /** The domain ID of the job run. */
  domainId?: string;
  /** The job ID of a job run. */
  jobId?: string;
  /** The job type of a job run. */
  jobType?: JobTypeAmazonDataZoneRunsApi;
  /** The run ID of a job run. */
  runId?: string;
  /** The run mode of a job run. */
  runMode?: RunModeAmazonDataZoneRunsApi;
  /** The status of a job run. */
  status?: StatusJobRunSummary;
  error?: JobRunError;
  /** The user who created the job run. */
  createdBy?: string;
  /** The timestamp at which job run was created. */
  createdAt?: string;
  /** The start time of a job run. */
  startTime?: string;
  /** The end time of a job run. */
  endTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobRunSummarySchema: Schema<JobRunSummary> = s.object<JobRunSummary>(
  {
    domainId: s.optional(s.string()),
    jobId: s.optional(s.string()),
    jobType: s.optional(s.lazy(() => jobTypeAmazonDataZoneRunsApiSchema)),
    runId: s.optional(s.string()),
    runMode: s.optional(s.lazy(() => runModeAmazonDataZoneRunsApiSchema)),
    status: s.optional(s.lazy(() => statusJobRunSummarySchema)),
    error: s.optional(s.lazy(() => jobRunErrorSchema)),
    createdBy: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
