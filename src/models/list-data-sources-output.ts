import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceSummarySchema, type DataSourceSummary } from "./data-source-summary.js";

export type ListDataSourcesOutput = {
  /** The results of the ListDataSources action. */
  items: DataSourceSummary[];
  /**
   * When the number of data sources is greater than the default value for the MaxResults parameter,
   * or if you explicitly specify a value for MaxResults that is less than the number of data
   * sources, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListDataSources to list the next set of data sources.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSourcesOutputSchema: Schema<ListDataSourcesOutput> = s.object<ListDataSourcesOutput>(
  {
    items: s.array(s.lazy(() => dataSourceSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
