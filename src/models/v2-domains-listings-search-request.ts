import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalAttributeSchema, type AdditionalAttribute } from "./additional-attribute.js";
import { aggregationListItemSchema, type AggregationListItem } from "./aggregation-list-item.js";
import { filterClauseSchema, type FilterClause } from "./filter-clause.js";
import { searchInItemSchema, type SearchInItem } from "./search-in-item.js";
import { searchSortSchema, type SearchSort } from "./search-sort.js";

export type V2DomainsListingsSearchRequest = {
  /** Specifies the text for which to search. */
  searchText?: string;
  /** The details of the search. */
  searchIn?: SearchInItem[];
  /**
   * The maximum number of results to return in a single call to SearchListings. When the number of
   * results to be listed is greater than the value of MaxResults, the response contains a NextToken
   * value that you can use in a subsequent call to SearchListings to list the next set of results.
   */
  maxResults?: number;
  /**
   * When the number of results is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of results, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to SearchListings to list the next set of results.
   */
  nextToken?: string;
  /** Exactly one member is set. */
  filters?: FilterClause;
  /**
   * Enables you to specify one or more attributes to compute and return counts grouped by field
   * values.
   */
  aggregations?: AggregationListItem[];
  sort?: SearchSort;
  /** Specifies additional attributes for the search. */
  additionalAttributes?: AdditionalAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsListingsSearchRequestSchema: Schema<V2DomainsListingsSearchRequest> =
  s.object<V2DomainsListingsSearchRequest>(
    {
      searchText: s.optional(s.string()),
      searchIn: s.optional(s.array(s.lazy(() => searchInItemSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.lazy(() => filterClauseSchema)),
      aggregations: s.optional(s.array(s.lazy(() => aggregationListItemSchema))),
      sort: s.optional(s.lazy(() => searchSortSchema)),
      additionalAttributes: s.optional(s.array(s.lazy(() => additionalAttributeSchema))),
    },
    { additionalProperties: s.json() },
  );
