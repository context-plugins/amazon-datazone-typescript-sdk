import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobRunSummarySchema, type JobRunSummary } from "./job-run-summary.js";

export type ListJobRunsOutput = {
  /** The results of the ListJobRuns action. */
  items?: JobRunSummary[];
  /**
   * When the number of job runs is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of job runs, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListJobRuns to list the next set of job runs.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobRunsOutputSchema: Schema<ListJobRunsOutput> = s.object<ListJobRunsOutput>(
  {
    items: s.optional(s.array(s.lazy(() => jobRunSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
