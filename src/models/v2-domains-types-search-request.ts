import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterClauseSchema, type FilterClause } from "./filter-clause.js";
import { searchInItemSchema, type SearchInItem } from "./search-in-item.js";
import {
  searchScopeV2DomainsTypesSearchRequestSchema,
  type SearchScopeV2DomainsTypesSearchRequest,
} from "./search-scope-v2-domains-types-search-request.js";
import { searchSortSchema, type SearchSort } from "./search-sort.js";

export type V2DomainsTypesSearchRequest = {
  /**
   * The maximum number of results to return in a single call to SearchTypes. When the number of
   * results to be listed is greater than the value of MaxResults, the response contains a NextToken
   * value that you can use in a subsequent call to SearchTypes to list the next set of results.
   */
  maxResults?: number;
  /**
   * When the number of results is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of results, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to SearchTypes to list the next set of results.
   */
  nextToken?: string;
  /** Specifies the scope of the search for types. */
  searchScope: SearchScopeV2DomainsTypesSearchRequest;
  /** Specifies the text for which to search. */
  searchText?: string;
  /** The details of the search. */
  searchIn?: SearchInItem[];
  /** Exactly one member is set. */
  filters?: FilterClause;
  sort?: SearchSort;
  /** Specifies whether the search is managed. */
  managed: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsTypesSearchRequestSchema: Schema<V2DomainsTypesSearchRequest> =
  s.object<V2DomainsTypesSearchRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      searchScope: searchScopeV2DomainsTypesSearchRequestSchema,
      searchText: s.optional(s.string()),
      searchIn: s.optional(s.array(s.lazy(() => searchInItemSchema))),
      filters: s.optional(s.lazy(() => filterClauseSchema)),
      sort: s.optional(s.lazy(() => searchSortSchema)),
      managed: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
