import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceRunSummarySchema, type DataSourceRunSummary } from "./data-source-run-summary.js";

export type ListDataSourceRunsOutput = {
  /** The results of the ListDataSourceRuns action. */
  items: DataSourceRunSummary[];
  /**
   * When the number of runs is greater than the default value for the MaxResults parameter, or if
   * you explicitly specify a value for MaxResults that is less than the number of runs, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to ListDataSourceRuns to list the next set of runs.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSourceRunsOutputSchema: Schema<ListDataSourceRunsOutput> =
  s.object<ListDataSourceRunsOutput>(
    {
      items: s.array(s.lazy(() => dataSourceRunSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
