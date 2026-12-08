import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalAttributesV2DomainsSearchRequestSchema,
  type AdditionalAttributesV2DomainsSearchRequest,
} from "./additional-attributes-v2-domains-search-request.js";
import { filterClauseSchema, type FilterClause } from "./filter-clause.js";
import { searchInItemSchema, type SearchInItem } from "./search-in-item.js";
import { searchScopeSchema, type SearchScope } from "./search-scope.js";
import { searchSortSchema, type SearchSort } from "./search-sort.js";

export type V2DomainsSearchRequest = {
  /** The identifier of the owning project specified for the search. */
  owningProjectIdentifier?: string;
  /**
   * The maximum number of results to return in a single call to Search. When the number of results
   * to be listed is greater than the value of MaxResults, the response contains a NextToken value
   * that you can use in a subsequent call to Search to list the next set of results.
   */
  maxResults?: number;
  /**
   * When the number of results is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of results, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to Search to list the next set of results.
   */
  nextToken?: string;
  /** The scope of the search. */
  searchScope: SearchScope;
  /** Specifies the text for which to search. */
  searchText?: string;
  /** The details of the search. */
  searchIn?: SearchInItem[];
  /** Exactly one member is set. */
  filters?: FilterClause;
  sort?: SearchSort;
  /** Specifies additional attributes for the Search action. */
  additionalAttributes?: AdditionalAttributesV2DomainsSearchRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsSearchRequestSchema: Schema<V2DomainsSearchRequest> = s.object<V2DomainsSearchRequest>(
  {
    owningProjectIdentifier: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    searchScope: searchScopeSchema,
    searchText: s.optional(s.string()),
    searchIn: s.optional(s.array(s.lazy(() => searchInItemSchema))),
    filters: s.optional(s.lazy(() => filterClauseSchema)),
    sort: s.optional(s.lazy(() => searchSortSchema)),
    additionalAttributes: s.optional(s.array(s.lazy(() => additionalAttributesV2DomainsSearchRequestSchema))),
  },
  { additionalProperties: s.json() },
);
