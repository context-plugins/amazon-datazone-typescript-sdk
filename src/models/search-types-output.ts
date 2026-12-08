import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchTypesResultItemSchema, type SearchTypesResultItem } from "./search-types-result-item.js";

export type SearchTypesOutput = {
  /** The results of the SearchTypes action. */
  items?: SearchTypesResultItem[];
  /**
   * When the number of results is greater than the default value for the MaxResults parameter, or
   * if you explicitly specify a value for MaxResults that is less than the number of results, the
   * response includes a pagination token named NextToken. You can specify this NextToken value in a
   * subsequent call to SearchTypes to list the next set of results.
   */
  nextToken?: string;
  /** Total number of search results. */
  totalMatchCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchTypesOutputSchema: Schema<SearchTypesOutput> = s.object<SearchTypesOutput>(
  {
    items: s.optional(s.array(s.lazy(() => searchTypesResultItemSchema))),
    nextToken: s.optional(s.string()),
    totalMatchCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
