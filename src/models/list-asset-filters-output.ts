import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetFilterSummarySchema, type AssetFilterSummary } from "./asset-filter-summary.js";

export type ListAssetFiltersOutput = {
  /** The results of the ListAssetFilters action. */
  items: AssetFilterSummary[];
  /**
   * When the number of asset filters is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * asset filters, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListAssetFilters to list the next set of asset filters.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetFiltersOutputSchema: Schema<ListAssetFiltersOutput> = s.object<ListAssetFiltersOutput>(
  {
    items: s.array(s.lazy(() => assetFilterSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
