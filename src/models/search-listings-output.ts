import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationOutputSchema, type AggregationOutput } from "./aggregation-output.js";
import { searchResultItemSchema, type SearchResultItem } from "./search-result-item.js";

export type SearchListingsOutput = {
  /** The results of the SearchListings action. */
  items?: SearchResultItem[];
  /**
   * When the number of results is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of results, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to SearchListings to list the next set of results.
   */
  nextToken?: string;
  /** Total number of search results. */
  totalMatchCount?: number;
  /**
   * Contains computed counts grouped by field values based on the requested aggregation attributes
   * for the matching listings.
   */
  aggregates?: AggregationOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchListingsOutputSchema: Schema<SearchListingsOutput> = s.object<SearchListingsOutput>(
  {
    items: s.optional(s.array(s.lazy(() => searchResultItemSchema))),
    nextToken: s.optional(s.string()),
    totalMatchCount: s.optional(s.int()),
    aggregates: s.optional(s.array(s.lazy(() => aggregationOutputSchema))),
  },
  { additionalProperties: s.json() },
);
