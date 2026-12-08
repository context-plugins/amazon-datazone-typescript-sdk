import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notebookRunSummarySchema, type NotebookRunSummary } from "./notebook-run-summary.js";

export type ListNotebookRunsOutput = {
  /** The results of the ListNotebookRuns action. */
  items?: NotebookRunSummary[];
  /**
   * When the number of notebook runs is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * notebook runs, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListNotebookRuns to list the next set of notebook runs.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNotebookRunsOutputSchema: Schema<ListNotebookRunsOutput> = s.object<ListNotebookRunsOutput>(
  {
    items: s.optional(s.array(s.lazy(() => notebookRunSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
